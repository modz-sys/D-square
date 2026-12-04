// Thin wrapper over Capacitor plugins. Every call has a safe fallback on the web.
import { Capacitor, registerPlugin } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { App } from '@capacitor/app';
import { BiometricAuth } from '@aparajita/capacitor-biometric-auth';

// window.__fsFake lets tests run the native code paths in a normal browser.
const fake = typeof window !== 'undefined' ? window.__fsFake : null;
const DB = fake || registerPlugin('DeviceBridge');
export const isNative = !!fake || Capacitor.isNativePlatform();
const safe = async (p, d) => { try { return await p; } catch { return d; } };

function download(name, b64, mime) {
  const bin = atob(b64), u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  const url = URL.createObjectURL(new Blob([u8], { type: mime }));
  const a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

export const Native = {
  isNative,
  // SMS
  smsGranted: async () => isNative && (await safe(DB.smsStatus(), { granted: false })).granted,
  smsRequest: async () => isNative && (await safe(DB.smsRequest(), { granted: false })).granted,
  readSms: async (since = 0, limit = 800) => (await DB.readSms({ since, limit })).messages || [],
  // Usage
  usageGranted: async () => isNative && (await safe(DB.usageStatus(), { granted: false })).granted,
  usageSettings: () => safe(DB.usageSettings(), null),
  usageForDay: async (date) => (await DB.usageForDay({ date })).apps || [],
  setLimits: (cfg) => (isNative ? safe(DB.setLimits(cfg), null) : null),
  // Apps
  listApps: async () => (await safe(DB.listApps(), { apps: [] })).apps || [],
  appIcon: async (pkg) => (await safe(DB.appIcon({ pkg }), { png: '' })).png || '',
  launchApp: (pkg) => DB.launchApp({ pkg }),
  // Notifications
  async askNotify() {
    if (fake || !isNative) return;
    try { const p = await LocalNotifications.checkPermissions(); if (p.display !== 'granted') await LocalNotifications.requestPermissions(); } catch { /* ignore */ }
  },
  async notify(title, body) {
    if (fake) return fake.notify && fake.notify(title, body);
    if (!isNative) return;
    try {
      await LocalNotifications.schedule({ notifications: [{ id: Math.floor(Math.random() * 1e6), title, body }] });
    } catch { /* ignore */ }
  },
  // Biometrics
  async bioAvailable() {
    if (fake) return fake.bio !== false;
    if (!isNative) return false;
    try { return !!(await BiometricAuth.checkBiometry()).isAvailable; } catch { return false; }
  },
  async bioAuth() {
    if (fake) return fake.bioResult !== false;
    try {
      await BiometricAuth.authenticate({ reason: 'Unlock First Step', cancelTitle: 'Use passcode', allowDeviceCredential: false, androidTitle: 'First Step', androidSubtitle: 'Confirm it is you' });
      return true;
    } catch { return false; }
  },
  // Files: returns where it was saved ('Downloads', 'Documents/FirstStep' or 'share')
  async saveFile(name, b64, mime) {
    if (fake) { if (fake.saveFile) fake.saveFile(name, b64, mime); return 'Documents/FirstStep'; }
    if (!isNative) { download(name, b64, mime); return 'your Downloads'; }
    try {
      await Filesystem.writeFile({ path: 'FirstStep/' + name, data: b64, directory: Directory.Documents, recursive: true });
      return 'Documents/FirstStep';
    } catch {
      const r = await Filesystem.writeFile({ path: name, data: b64, directory: Directory.Cache });
      await Share.share({ title: name, url: r.uri, dialogTitle: 'Save or share' });
      return 'share';
    }
  },
  // App lifecycle
  onBack(cb) { if (isNative && !fake) App.addListener('backButton', cb); },
  exit() { if (isNative && !fake) App.exitApp(); },
};
