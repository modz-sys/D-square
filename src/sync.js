// Cloud sync through Supabase. One row per data key, last write wins per key.
import { createClient } from '@supabase/supabase-js';

const ENV_URL = import.meta.env.VITE_SUPABASE_URL || '';
const ENV_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
const ls = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
  del: (k) => { try { localStorage.removeItem(k); } catch { /* ignore */ } },
};
const clock = () => new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

export const Sync = {
  client: null,
  user: null,
  status: 'Not connected',
  channel: null,
  queue: new Map(),
  timer: null,
  cb: { status() {}, remote() {}, auth() {} },

  cfg() {
    const url = ls.get('fs_sb_url') || ENV_URL, key = ls.get('fs_sb_key') || ENV_KEY;
    return url && key ? { url, key, fromEnv: !ls.get('fs_sb_url') && !!ENV_URL } : null;
  },
  setCfg(url, key) { ls.set('fs_sb_url', url.trim().replace(/\/+$/, '')); ls.set('fs_sb_key', key.trim()); },
  clearCfg() { ls.del('fs_sb_url'); ls.del('fs_sb_key'); this.client = null; this.user = null; this.set('Not connected'); },
  set(s) { this.status = s; this.cb.status(s); },

  async init(getLocal) {
    const c = this.cfg();
    if (!c) { this.set('Not connected'); return; }
    this.client = createClient(c.url, c.key, { auth: { persistSession: true, autoRefreshToken: true, storage: window.localStorage } });
    const { data } = await this.client.auth.getSession();
    this.user = (data.session && data.session.user) || null;
    this.client.auth.onAuthStateChange((_e, s) => { this.user = (s && s.user) || null; this.cb.auth(this.user); });
    if (this.user) await this.start(getLocal); else this.set('Signed out');
  },
  async signIn(email, password) {
    const { data, error } = await this.client.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    this.user = data.user; return { ok: true };
  },
  async signUp(email, password) {
    const { data, error } = await this.client.auth.signUp({ email, password });
    if (error) return { error: error.message };
    if (data.session) { this.user = data.user; return { ok: true }; }
    return { confirm: true };
  },
  async signOut() {
    if (this.channel) { this.client.removeChannel(this.channel); this.channel = null; }
    await this.client.auth.signOut(); this.user = null; this.set('Signed out');
  },

  async start(getLocal) {
    this.set('Syncing…');
    try { await this.pullAll(getLocal); this.subscribe(); } catch (e) { this.set('Could not sync: ' + (e.message || e)); }
  },
  async pullAll(getLocal) {
    const { data, error } = await this.client.from('app_state').select('key,value,ts');
    if (error) throw error;
    const local = getLocal(), remote = new Map(data.map((r) => [r.key, r]));
    for (const r of data) { const l = local[r.key]; if (!l || r.ts > l.ts) this.cb.remote(r.key, r.value, r.ts); }
    for (const [k, l] of Object.entries(local)) {
      const r = remote.get(k);
      if (l.ts && (!r || l.ts > r.ts)) this.queue.set(k, { value: l.value, ts: l.ts });
    }
    await this.flush(true);
    this.set('Synced · ' + clock());
  },
  push(key, value, ts) {
    if (!this.user || !this.client) return;
    this.queue.set(key, { value, ts });
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.flush(), 1200);
  },
  async flush(quiet) {
    if (!this.user || !this.queue.size) return;
    const rows = [...this.queue].map(([key, v]) => ({ user_id: this.user.id, key, value: v.value, ts: v.ts }));
    this.queue.clear();
    const { error } = await this.client.from('app_state').upsert(rows, { onConflict: 'user_id,key' });
    if (error) {
      rows.forEach((r) => this.queue.set(r.key, { value: r.value, ts: r.ts }));
      this.set('Offline · will retry');
      clearTimeout(this.timer); this.timer = setTimeout(() => this.flush(), 15000);
    } else if (!quiet) this.set('Synced · ' + clock());
  },
  subscribe() {
    if (this.channel) this.client.removeChannel(this.channel);
    this.channel = this.client.channel('fs-' + this.user.id)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'app_state', filter: 'user_id=eq.' + this.user.id },
        (p) => { const r = p.new; if (r && r.key) { this.cb.remote(r.key, r.value, r.ts); this.set('Synced · ' + clock()); } })
      .subscribe();
  },
};
