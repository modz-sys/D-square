import './style.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/michroma/400.css';
import { Native } from './native.js';
import { Sync } from './sync.js';
import { makeNoteFile } from './export.js';


const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const IC={
 wallet:'<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H18a2 2 0 0 1 2 2v1"/><path d="M3 7.5V17a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H5.5A2.5 2.5 0 0 1 3 7.5Z"/><circle cx="16" cy="13.5" r="1.1"/>',
 phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
 streak:'<path d="M12 3c1 3.5 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.2 1 1.8 1.7 2C11 8.5 10.8 5.5 12 3Z"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1.3 1.3L7 5M3.5 12l1.3 1.3L7 11M3.5 18l1.3 1.3L7 17"/>',
 dock:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><path d="M17 13.5v7M13.5 17h7"/>',
 notes:'<path d="M6 3h9l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"/><path d="M14.5 3v4.5H19M8.5 12h7M8.5 16h5"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
 fp:'<path d="M12 11c0 3-.5 5.5-1.5 8"/><path d="M8.5 9a4 4 0 0 1 7.5 2c0 1.6-.1 3-.4 4.5"/><path d="M5.5 10.5a6.5 6.5 0 0 1 13 0c0 2.4-.2 4.4-.7 6.4"/><path d="M8.5 12.5c0 2.6-.4 5-1.2 7"/><path d="M5 8a9 9 0 0 1 14 0"/><path d="M14 19.5c.3-1 .5-2 .6-3"/>',
 key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8M16 7l2.5 2.5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>', x:'<path d="M6 6l12 12M18 6 6 18"/>', check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 up:'<path d="m6 14 6-6 6 6"/>', down:'<path d="m6 10 6 6 6-6"/>', l:'<path d="m14 6-6 6 6 6"/>', r:'<path d="m10 6 6 6-6 6"/>',
 bell:'<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15Z"/><path d="M10 21h4"/>', edit:'<path d="M4 20h4L19 9l-4-4L4 16Z"/>',
 img:'<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4.5 4 3 3-2.5 4 3.5"/>', ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'
};
const ico=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const TABS=[['money','Vault','wallet'],['usage','ScreenPulse','phone'],['streak','Forge','streak'],['lists','Tick','list'],['dock','Hub','dock'],['notes','Notes','notes']];
const uid=()=>Math.random().toString(36).slice(2,9);
const rng=seed=>{let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const hash=s=>[...s].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
const inr=n=>'₹'+Number(n).toLocaleString('en-IN',{maximumFractionDigits:2});
const short=n=>n>=1e5?(n/1e5).toFixed(1)+'L':n>=1e3?(n/1e3).toFixed(1)+'k':String(Math.round(n));
const pad=n=>String(n).padStart(2,'0');
const ds=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const dt=s=>new Date(s+'T00:00:00');
let TODAY=ds(new Date());
const timeStr=()=>new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
const addDays=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return ds(d)};
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const nice=s=>{const d=dt(s);return d.getDate()+' '+MON[d.getMonth()].slice(0,3)+' '+d.getFullYear()};
const hm=m=>m>=60?Math.floor(m/60)+'h '+pad(m%60)+'m':m+'m';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const PAL=['#2f6bff','#2fd08c','#f4b73e','#b06bff','#19c3d6','#ff7a5c','#ec5fa0','#8b93a4'];

/* ---------- state ---------- */
const LSget=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch{return d}};
const LSset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const isObj=v=>v&&typeof v==='object'&&!Array.isArray(v);
const merge=(a,b)=>{const o={...a};for(const k in b)o[k]=isObj(a[k])&&isObj(b[k])?merge(a[k],b[k]):b[k];return o};
const DATA_KEYS=['accounts','tx','purposes','lists','apps','notes','limits','ch','cfg','theme','use'];
const DEF=()=>({
 accounts:[],tx:[],purposes:['Food','Recharge','Rent','Salary','Savings','Transportation','Mobile Recharge','Snacks','Transfer','Shopping'],
 lists:[],apps:[],notes:[],limits:{daily:0,apps:[]},use:{},
 ch:{name:'100 Day Challenge',total:100,start:ds(new Date()),items:[],log:{},sel:null},
 cfg:{autoSms:1,money:{order:['summary','spending','biggest','trend'],on:{summary:1,spending:1,biggest:1,trend:1}},
      usage:{order:['pie','limits','cal'],on:{pie:1,limits:1,cal:1}},
      streak:{pct:1,order:['grid','mix','roll','weekly','per','wd'],on:{grid:1,mix:1,roll:1,weekly:1,per:1,wd:1}}},
 theme:{name:'Obsidian',bg:'blueprint',ov:null,custom:{}}
});
const S={tab:'money',acc:null,showBal:false,period:'3m',mtab:'overview',calMonth:TODAY.slice(0,7),calSel:null,
 usage:{date:TODAY,month:TODAY.slice(0,7)},edit:{dock:false},expNote:null,...DEF(),
 smsSeen:LSget('fs_smsSeen',{}),smsLast:LSget('fs_smsLast',0),notified:LSget('fs_notified',{})};
const META=LSget('fs_meta',{}),LAST={};
DATA_KEYS.forEach(k=>{const v=LSget('fs_'+k,undefined);if(v!==undefined)S[k]=isObj(v)&&isObj(S[k])?merge(S[k],v):v;LAST[k]=JSON.stringify(S[k])});
const fixAcc=()=>{if(!S.accounts.find(a=>a.id===S.acc))S.acc=S.accounts[0]?S.accounts[0].id:null};
let pTimer;
const persist=()=>{clearTimeout(pTimer);pTimer=setTimeout(persistNow,250)};
function persistNow(){let ch=false;for(const k of DATA_KEYS){const j=JSON.stringify(S[k]);if(j!==LAST[k]){LAST[k]=j;META[k]=Date.now();LSset('fs_'+k,S[k]);Sync.push(k,S[k],META[k]);ch=true}}if(ch)LSset('fs_meta',META)}
const getLocal=()=>Object.fromEntries(DATA_KEYS.map(k=>[k,{value:S[k],ts:META[k]||0}]));
function applyRemote(key,value,ts){if(!DATA_KEYS.includes(key)||ts<=(META[key]||0)||value==null)return;
 S[key]=isObj(value)&&isObj(DEF()[key])?merge(DEF()[key],value):value;LAST[key]=JSON.stringify(S[key]);META[key]=ts;LSset('fs_'+key,S[key]);LSset('fs_meta',META);
 fixAcc();if(key==='theme')applyTheme(false);requestAnimationFrame(()=>{render();if(sheet.classList.contains('on')&&S._sp)settingsSheet(S._sp)})}

/* ---------- helpers: money ---------- */
const accOf=id=>S.accounts.find(a=>a.id===id)||{id,name:'Removed account',bal:0,mode:'manual',src:''};
function inPeriod(d,p){const diff=(dt(TODAY)-dt(d))/864e5;if(diff<0)return false;
 if(p==='today')return d===TODAY;if(p==='week')return diff<7;if(p==='month')return d.slice(0,7)===TODAY.slice(0,7);if(p==='3m')return diff<92;if(p==='6m')return diff<183;return true}
const accTx=()=>S.tx.filter(t=>t.acc===S.acc).sort((a,b)=>b.d.localeCompare(a.d));
function donut(segs,{size=130,w=40,top='',val=''}={}){const r=36,C=2*Math.PI*r,tot=segs.reduce((s,x)=>s+x.v,0)||1;let off=0;
 const arcs=segs.filter(s=>s.v>0).map(s=>{const L=s.v/tot*C;const e=`<circle cx="50" cy="50" r="${r}" fill="none" stroke="${s.c}" stroke-width="${w*.6}" stroke-dasharray="${Math.max(L-1.5,.1)} ${C}" stroke-dashoffset="${-off}" transform="rotate(-90 50 50)" ${s.k?`data-act="txl" data-v="${esc(s.k)}" style="cursor:pointer;pointer-events:stroke"`:''}/>`;off+=L;return e}).join('');
 return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" style="flex:none"><circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--track)" stroke-width="${w*.6}"/>${arcs}<text x="50" y="47" text-anchor="middle" style="font-size:7px">${top}</text><text x="50" y="58" text-anchor="middle" style="font-size:10.5px;fill:var(--text);font-weight:600">${val}</text></svg>`}
const head=(t,sub,k)=>`<header class="ph"><div><h1>${t}</h1><p>${sub}</p></div><button class="gear" data-act="settings" data-p="${k}" aria-label="Settings">${ico('gear')}</button></header>`;

function pMoney(){
 if(!S.accounts.length)return head('Vault','No accounts yet','money')+`<div class="card" style="text-align:center;padding:26px 18px"><div style="font:400 15px var(--display);margin-bottom:10px">Add your first account</div><p class="mute" style="margin:0 0 16px">Add a bank account to track balance and spending. On Android, bank SMS can fill it in for you.</p><button class="btn p" data-act="newacc">+ Add account</button><div style="margin-top:12px"><button class="btn sm g" data-act="demo">Load sample data</button></div></div>`;
 fixAcc();const a=accOf(S.acc),all=accTx(),list=all.filter(t=>inPeriod(t.d,S.period));
 const cr=list.filter(t=>t.t==='c').reduce((s,t)=>s+t.a,0),de=list.filter(t=>t.t==='d').reduce((s,t)=>s+t.a,0);
 const secs={
  summary:()=>`<div class="card"><h3>Money summary</h3><div class="row">${donut([{v:cr,c:'var(--good)',k:'c'},{v:de,c:'var(--bad)',k:'d'}],{size:124,top:'Total',val:short(cr+de)})}
   <div class="legend boxes"><button data-act="txl" data-v="c"><i style="background:var(--good)"></i><span>Credit</span><b>${inr(cr)}</b><em>›</em></button><button data-act="txl" data-v="d"><i style="background:var(--bad)"></i><span>Debit</span><b>${inr(de)}</b><em>›</em></button><button data-act="txl" data-v="a"><i style="background:var(--acc)"></i><span>Entries</span><b>${list.length}</b><em>›</em></button></div></div><div class="mute small" style="margin-top:10px">Tap a row or a slice to see its transactions.</div></div>`,
  spending:()=>{const g={};list.filter(t=>t.t==='d').forEach(t=>{const k=t.p||'Uncategorised';g[k]=(g[k]||0)+t.a});
   const e=Object.entries(g).sort((x,y)=>y[1]-x[1]).slice(0,6),tot=Object.values(g).reduce((s,v)=>s+v,0)||1;
   return `<div class="card"><h3>Spending by purpose</h3><div class="row">${donut(e.map((x,i)=>({v:x[1],c:PAL[i],k:'p:'+x[0]})),{top:'Total spent',val:short(tot)})}<div class="legend">${e.map((x,i)=>`<button data-act="txl" data-v="p:${esc(x[0])}"><i style="background:${PAL[i]}"></i><span>${esc(x[0])}</span><b>${Math.round(x[1]/tot*100)}%</b><em>›</em></button>`).join('')||'<span class="mute">No debits in this period</span>'}</div></div></div>`},
  biggest:()=>`<div class="card"><h3>Biggest expenses</h3>${list.filter(t=>t.t==='d').sort((x,y)=>y.a-x.a).slice(0,5).map(txRow).join('')||'<span class="mute small">Nothing here yet</span>'}</div>`,
  trend:()=>{const days=[...Array(14)].map((_,i)=>addDays(TODAY,i-13));const v=days.map(d=>all.filter(t=>t.d===d&&t.t==='d').reduce((s,t)=>s+t.a,0));const mx=Math.max(...v,1);
   return `<div class="card"><h3>Daily spend · last 14 days</h3><svg viewBox="0 0 280 100" width="100%">${v.map((x,i)=>{const h=Math.max(x/mx*70,x?3:1);return `<rect x="${i*20+3}" y="${80-h}" width="14" height="${h}" rx="4" fill="${x===mx?'var(--acc)':'var(--track2)'}"/>`}).join('')}<text x="3" y="96">${days[0].slice(8)} ${MON[dt(days[0]).getMonth()].slice(0,3)}</text><text x="277" y="96" text-anchor="end">Today · max ${inr(mx)}</text></svg></div>`}
 };
 const body=S.mtab==='overview'?`<div class="chips">${[['today','Today'],['week','This week'],['month','This month'],['3m','3 months'],['6m','6 months'],['all','All time']].map(([k,n])=>`<button class="chip ${S.period===k?'on':''}" data-act="period" data-v="${k}">${n}</button>`).join('')}</div>`+
   S.cfg.money.order.filter(k=>S.cfg.money.on[k]).map(k=>secs[k]()).join(''):calView();
 return head('Vault',`${S.accounts.length} accounts · ${S.tx.length} transactions`,'money')+
 `<div class="chips">${S.accounts.map(x=>`<button class="chip ${x.id===S.acc?'on':''}" data-act="acc" data-v="${x.id}">${esc(x.name)}</button>`).join('')}<button class="chip" data-act="newacc">+ Account</button></div>
 <div class="card"><h3>Balance</h3><div class="row sp"><div style="min-width:0"><b>${esc(a.name)}</b><div class="mute small">${esc(a.src||'')}</div></div><div class="big" data-count="${a.bal}">${inr(a.bal)}</div></div>
 ${S.showBal?`<div class="balctl ${S._bn?'rev':''}"><div class="row sp wrap" style="margin-top:12px"><div class="seg" style="margin:0;width:190px"><button class="${a.mode==='manual'?'on':''}" data-act="bmode" data-v="manual">Manual</button><button class="${a.mode==='message'?'on':''}" data-act="bmode" data-v="message">Message</button></div><div class="row" style="gap:8px"><button class="btn sm" data-act="editbal">Edit balance</button><button class="btn sm g" data-act="editacc">Account</button></div></div>
 <div class="mute small" style="margin-top:8px">${a.mode==='manual'?'Balance changes only when you edit it.':'Balance follows each bank message. If a message has no balance, the amount is added or subtracted.'}</div></div>`:`<div class="mute small" style="margin-top:8px">Tap the bank name above to edit the balance.</div>`}</div>
 <div class="seg"><button class="${S.mtab==='overview'?'on':''}" data-act="mtab" data-v="overview">Overview</button><button class="${S.mtab==='cal'?'on':''}" data-act="mtab" data-v="cal">Calendar</button></div>
 <div class="two"><button class="btn" data-act="import">Import old SMS</button><button class="btn" data-act="sms">Paste SMS</button></div>`+body;
}
function txRow(t){const noP=!t.p;return `<button class="tx" data-act="entry" data-id="${t.id}"><div class="ic">${noP?'+':esc(t.p[0].toUpperCase())}</div><div class="t"><b style="${noP?'color:var(--acc)':''}">${noP?'Add purpose':esc(t.p)}</b><span class="mute small">${esc(accOf(t.acc).name)} · ${nice(t.d)}${t.mand?' · mandatory':''}</span></div><b class="num ${t.t==='c'?'cr':'db'}">${t.t==='c'?'+':'−'}${inr(t.a)}</b></button>`}
function calView(){
 const [y,m]=S.calMonth.split('-').map(Number),first=new Date(y,m-1,1),off=(first.getDay()+6)%7,n=new Date(y,m,0).getDate(),all=accTx();
 let cells='';['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].forEach(d=>cells+=`<div class="h">${d}</div>`);for(let i=0;i<off;i++)cells+='<div></div>';
 for(let d=1;d<=n;d++){const k=y+'-'+pad(m)+'-'+pad(d),c=all.filter(t=>t.d===k&&t.t==='c').reduce((s,t)=>s+t.a,0),b=all.filter(t=>t.d===k&&t.t==='d').reduce((s,t)=>s+t.a,0);
  cells+=`<button class="${S.calSel===k?'sel':''} ${k===TODAY?'tod':''}" data-act="calsel" data-v="${k}">${d}${c?`<small class="cr">+${short(c)}</small>`:''}${b?`<small class="db">−${short(b)}</small>`:''}</button>`}
 const sel=S.calSel?all.filter(t=>t.d===S.calSel):[];
 return `<div class="card"><h3>Transaction calendar</h3><div class="mt"><button data-act="calnav" data-v="-1" aria-label="Previous month">${ico('l')}</button>${MON[m-1]} ${y}<button data-act="calnav" data-v="1" aria-label="Next month">${ico('r')}</button></div><div class="cal">${cells}</div></div>`+
 (S.calSel?`<div class="card"><h3>${nice(S.calSel)}</h3>${sel.map(txRow).join('')||'<span class="mute small">No entries on this day</span>'}</div>`:'')}

/* ---------- usage ---------- */
const UCOL=['#e1306c','#4f8cff','#25d366','#f4b73e','#b06bff','#19c3d6','#ff7a5c'],OTHER='#8b93a4';
const dayApps=d=>S.use[d]||[];
const sumMin=l=>l.reduce((s,a)=>s+a.m,0);
function pieRows(d){const l=[...dayApps(d)].sort((a,b)=>b.m-a.m),top=l.slice(0,6).map((a,i)=>({n:a.n,m:a.m,c:UCOL[i]})),rest=l.slice(6).reduce((s,a)=>s+a.m,0);if(rest>0)top.push({n:'Other',m:rest,c:OTHER});return top}
function usageEmpty(){
 if(Native.isNative)return S._uOk===false?`<div class="mute small" style="margin-bottom:12px">ScreenPulse reads the same app usage numbers that Digital Wellbeing uses. Android asks you to allow "Usage access" once.</div><button class="btn p" data-act="usageperm">Allow usage access</button>`:`<div class="mute small">No usage recorded for this day yet.</div>`;
 return `<div class="mute small">No usage on this day. Usage comes from your phone. Open First Step on your Android phone and sign in to sync, then it appears here.</div>`}
function limRow(n,used,lim){const over=used>lim;return `<div style="margin-bottom:12px"><div class="row sp small"><span>${n}</span><span class="num ${over?'db':'mute'}">${hm(used)} / ${hm(lim)} ${over?`· over by ${hm(used-lim)}`:''}</span></div><div class="bar ${over?'bad':''}" style="margin-top:6px"><i style="width:${Math.min(used/lim*100,100)}%"></i></div></div>`}
function pUsage(){
 const u=S.usage,rows=pieRows(u.date),sum=rows.reduce((s,r)=>s+r.m,0),todayL=dayApps(TODAY),todaySum=sumMin(todayL),L=S.limits;
 const secs={
  pie:()=>`<div class="card"><h3>${nice(u.date)}${u.date===TODAY?' · today':''}</h3>${rows.length?`<div class="row">${donut(rows.map(r=>({v:r.m,c:r.c})),{size:140,top:'Screen time',val:hm(sum)})}<div class="legend">${rows.map(r=>`<div><i style="background:${r.c}"></i><span>${esc(r.n)}</span><b>${hm(r.m)}</b></div>`).join('')}</div></div>`:usageEmpty()}</div>`,
  limits:()=>`<div class="card"><h3>Limits · today</h3>${L.daily||L.apps.length?(L.daily?limRow('All apps',todaySum,L.daily):'')+L.apps.map(a=>limRow(esc(a.n),(todayL.find(x=>x.pkg===a.pkg)||{m:0}).m,a.m)).join(''):'<div class="mute small" style="margin-bottom:10px">No limits yet. Set a daily total or limits for single apps and get a notification when you cross them.</div>'}
   <div class="row wrap"><button class="btn sm" data-act="limits">Edit limits</button><button class="btn sm g" data-act="testnotif">${ico('bell')} Test alert</button>${Native.isNative?'<button class="btn sm g" data-act="urefresh">Refresh</button>':''}</div></div>`,
  cal:()=>{const [y,m]=u.month.split('-').map(Number),off=(new Date(y,m-1,1).getDay()+6)%7,n=new Date(y,m,0).getDate();
   let c='';['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].forEach(d=>c+=`<div class="h">${d}</div>`);for(let i=0;i<off;i++)c+='<div></div>';
   for(let d=1;d<=n;d++){const k=y+'-'+pad(m)+'-'+pad(d),t=sumMin(dayApps(k)),al=Math.min(t/420,1);
    c+=`<button class="${u.date===k?'sel':''} ${k===TODAY?'tod':''}" style="${t?`background:color-mix(in srgb,var(--acc) ${Math.round(al*55)}%,transparent)`:''}" data-act="udate" data-v="${k}">${d}<small>${t?(t/60).toFixed(1)+'h':''}</small></button>`}
   return `<div class="card"><h3>Pick a day</h3><div class="mt"><button data-act="unav" data-v="-1" aria-label="Previous month">${ico('l')}</button>${MON[m-1]} ${y}<button data-act="unav" data-v="1" aria-label="Next month">${ico('r')}</button></div><div class="cal">${c}</div></div>`}
 };
 return head('ScreenPulse',Native.isNative?'Read from this phone':'Synced from your phone','usage')+S.cfg.usage.order.filter(k=>S.cfg.usage.on[k]).map(k=>secs[k]()).join('')}
async function refreshUsage(dates){
 if(!Native.isNative)return;const ok=await Native.usageGranted();S._uOk=ok;if(!ok){if(S.tab==='usage')render();return}
 for(const d of dates){try{const l=await Native.usageForDay(d);S.use[d]=l.map(a=>({pkg:a.pkg,n:a.name,m:a.minutes}))}catch{}}
 const ks=Object.keys(S.use).sort();while(ks.length>150)delete S.use[ks.shift()];
 persist();render();checkLimits(true)}
const lastDays=n=>[...Array(n)].map((_,i)=>addDays(TODAY,-i));
function checkLimits(auto){const l=dayApps(TODAY),sum=sumMin(l),over=[];
 if(S.limits.daily&&sum>=S.limits.daily)over.push(['all','All apps',sum,S.limits.daily]);
 S.limits.apps.forEach(a=>{const m=(l.find(x=>x.pkg===a.pkg)||{m:0}).m;if(a.m&&m>=a.m)over.push([a.pkg,a.n,m,a.m])});
 const say=(o,sys)=>{const t=o[0]==='all'?'Daily screen time limit reached':`${o[1]} limit reached`,m=`${hm(o[2])} used today. Limit ${hm(o[3])}.`;notify(t,m);if(sys)Native.notify(t,m)};
 if(!auto){if(over.length)say(over[0],true);else{notify('Test alert','This is how a limit alert looks.');Native.notify('First Step','Test alert. This is how a limit alert looks.')}return}
 over.forEach(o=>{const k=TODAY+'|'+o[0];if(S.notified[k])return;S.notified[k]=1;LSset('fs_notified',S.notified);say(o,false)})}
const seenApps=()=>{const m=new Map();Object.values(S.use).flat().forEach(a=>{const t=m.get(a.pkg)||{pkg:a.pkg,n:a.n,m:0};t.m+=a.m;m.set(a.pkg,t)});return [...m.values()].sort((a,b)=>b.m-a.m)};
function drawLimits(){const L=window._lim,seen=seenApps().filter(a=>!L.apps.some(x=>x.pkg===a.pkg));
 openSheet(`<h2>Usage limits</h2><div class="mute small" style="margin:6px 0">You get a notification when a limit is crossed, even when the app is closed (Android).</div>
 <label class="f" for="ld">Daily total (minutes, empty for none)</label><input class="in num" id="ld" inputmode="numeric" value="${L.daily||''}" placeholder="e.g. 240">
 <label class="f">App limits (minutes per day)</label>${L.apps.map((a,i)=>`<div class="ord"><span style="min-width:0;overflow:hidden;text-overflow:ellipsis">${esc(a.n)}</span><input class="in num" style="width:84px" id="lm-${i}" inputmode="numeric" value="${a.m}" aria-label="${esc(a.n)} minutes"><button class="xs" data-act="limdel" data-i="${i}" aria-label="Remove" style="color:var(--bad)">${ico('x')}</button></div>`).join('')||'<div class="mute small">No app limits</div>'}
 ${seen.length?`<div class="row" style="margin-top:10px"><select class="sel" id="lapp">${seen.map(a=>`<option value="${esc(a.pkg)}">${esc(a.n)}</option>`).join('')}</select><input class="in num" style="width:84px" id="lmin" inputmode="numeric" placeholder="min"><button class="btn sm" data-act="limadd">Add</button></div>`:'<div class="mute small" style="margin-top:10px">Apps appear here after ScreenPulse has recorded some usage.</div>'}
 <div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn g" data-act="close">Cancel</button><button class="btn p" data-act="savelim">Save</button></div>`)}
function keepLimits(){const L=window._lim;if(!$('#ld'))return;L.daily=parseInt(val('ld'))||0;L.apps.forEach((a,i)=>{const e=$('#lm-'+i);if(e)a.m=parseInt(e.value)||0})}

/* ---------- streak ---------- */
const SC={done:1,part:.5,regret:0,none:0},SCOL={done:'var(--good)',part:'var(--warn)',regret:'var(--bad)',none:'var(--none)'},SNAME={done:'Completed',part:'Partially completed',regret:'Regret',none:'Not marked'};
const st=(d,id)=>S.ch.log[d+':'+id]||'none';
const dayScore=d=>S.ch.items.length?S.ch.items.reduce((s,i)=>s+SC[st(d,i.id)],0)/S.ch.items.length:0;
const chToday=()=>{const c=S.ch,d=Math.floor((dt(TODAY)-dt(c.start))/864e5)+1;return Math.max(1,Math.min(c.total,d))};
function dayProg(d){const it=S.ch.items,dn=it.filter(i=>st(d,i.id)==='done').length,pc=Math.round(dayScore(d)*100);
 return `<div class="row sp small" style="margin-bottom:6px"><span class="mute">${dn} of ${it.length} completed</span>${S.cfg.streak.pct?`<b class="num">${pc}%</b>`:''}</div><div class="bar" style="height:10px;margin-bottom:10px"><i style="width:${pc}%"></i></div>`}
function pStreak(){
 const c=S.ch,T=chToday(),items=c.items;if(!c.sel||c.sel>T)c.sel=T;
 if(!items.length)return head('Forge',`${esc(c.name)} · day ${T} of ${c.total}`,'streak')+`<div class="card"><h3>Start your challenge</h3><p class="mute" style="margin:0 0 12px">Add the daily tasks you want to track. Each day you mark them Completed, Partial, Regret or Not marked, and Forge shows how consistent you are.</p><div class="row"><input class="in" id="newch" placeholder="e.g. Wake up 5 AM" maxlength="40"><button class="btn p sm" data-act="addch">Add</button></div><div class="row" style="margin-top:10px"><button class="btn sm g" data-act="editch">${ico('edit')} Name, days and start date</button></div></div>`;
 let cnt={done:0,part:0,regret:0,none:0};
 for(let d=1;d<=T;d++)items.forEach(i=>cnt[st(d,i.id)]++);const tot=Object.values(cnt).reduce((a,b)=>a+b,0)||1;
 const scores=[...Array(T)].map((_,i)=>dayScore(i+1)),avg=scores.reduce((a,b)=>a+b,0)/T;
 const roll=scores.map((_,i)=>{const s=scores.slice(Math.max(0,i-6),i+1);return s.reduce((a,b)=>a+b,0)/s.length});
 const wk=[...Array(Math.ceil(T/7))].map((_,w)=>{const s=scores.slice(w*7,w*7+7);return s.reduce((a,b)=>a+b,0)/s.length});
 const wdN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],wd=wdN.map((_,k)=>{const s=scores.filter((_,i)=>dt(addDays(c.start,i)).getDay()===k);return s.length?s.reduce((a,b)=>a+b,0)/s.length:null});
 const per=items.map(i=>{let s=0;for(let d=1;d<=T;d++)s+=SC[st(d,i.id)];return [i.n,s/T]});
 const wMin=wk.indexOf(Math.min(...wk)),wdv=wd.map(v=>v===null?9:v),wdMin=wdv.indexOf(Math.min(...wdv)),pMin=per.reduce((a,b)=>b[1]<a[1]?b:a,per[0]||['',1]);
 const cell=d=>{if(d>T)return 'f';return ''};
 const col=d=>{if(d>T)return '';const s=dayScore(d);const any=items.some(i=>st(d,i.id)!=='none');if(!any)return '';return s>=.99?'var(--good)':s>=.5?'var(--warn)':items.some(i=>st(d,i.id)==='regret')?'var(--bad)':'#b3693a'};
 const W=300,H=90,px=i=>8+i*(W-16)/Math.max(T-1,1),py=v=>H-8-v*(H-22);
 const line=roll.map((v,i)=>(i?'L':'M')+px(i).toFixed(1)+' '+py(v).toFixed(1)).join(''),mi=roll.indexOf(Math.min(...roll.slice(6)));
 const secs={
  grid:()=>`<div class="card"><h3>${esc(c.name)} · day ${T} of ${c.total}</h3><div class="days">${[...Array(c.total)].map((_,i)=>{const d=i+1,sc=d<=T?dayScore(d):0,any=d<=T&&items.some(x=>st(d,x.id)!=='none'),rg=d<=T&&!sc&&items.some(x=>st(d,x.id)==='regret'),pc=Math.round(sc*100),fc=sc>=.75?'var(--good)':sc>=.4?'var(--warn)':'#e0803a';return `<button class="${cell(d)} ${c.sel===d?'sel':''}" style="--i:${i};${any&&sc?`background:linear-gradient(to top,${fc} ${pc}%,var(--none) ${pc}%)`:''}${rg?';box-shadow:inset 0 0 0 1.5px var(--bad)':''}" data-act="dsel" data-v="${d}" ${d>T?'disabled':''}>${d}${S.cfg.streak.pct&&any?`<small>${pc}%</small>`:''}</button>`}).join('')}</div>
   <div class="small mute" style="margin-top:10px">Each box fills by the share of tasks done: 2 of 4 done fills 50%. Partial counts as half. A red outline means regret.</div></div>
   <div class="card"><h3>Day ${c.sel} · ${nice(addDays(c.start,c.sel-1))}</h3>${dayProg(c.sel)}${items.map(i=>`<div class="row sp" style="padding:7px 0;gap:10px"><span style="flex:1;min-width:0;overflow-wrap:anywhere">${esc(i.n)}</span><select class="sel" style="width:180px;font-size:13px;padding:10px 8px;border-color:${SCOL[st(c.sel,i.id)]}" data-chg="mark" data-id="${i.id}">${Object.entries(SNAME).map(([k,n])=>`<option value="${k}" ${st(c.sel,i.id)===k?'selected':''}>${n}</option>`).join('')}</select></div>`).join('')}
   <div class="row" style="margin-top:10px"><input class="in" id="newch" placeholder="Add a challenge" maxlength="40"><button class="btn p sm" data-act="addch">Add</button></div>
   <div class="row" style="margin-top:10px"><button class="btn sm g" data-act="editch">${ico('edit')} Name and days</button></div></div>`,
  mix:()=>`<div class="card"><h3>Status mix · ${T} days</h3><div class="row" style="height:16px;border-radius:8px;overflow:hidden;gap:2px">${Object.keys(cnt).map(k=>`<div style="width:${cnt[k]/tot*100}%;background:${SCOL[k]};height:100%"></div>`).join('')}</div>
   <div class="legend" style="margin-top:12px">${Object.keys(cnt).map(k=>`<div><i style="background:${SCOL[k]}"></i><span>${SNAME[k]}</span><b>${cnt[k]} · ${Math.round(cnt[k]/tot*100)}%</b></div>`).join('')}</div><div class="row sp" style="margin-top:12px"><span class="mute small">Overall consistency</span><b class="big" style="font-size:22px">${Math.round(avg*100)}%</b></div></div>`,
  roll:()=>T<7?`<div class="card"><h3>Consistency trend</h3><div class="mute small">The 7-day trend appears after day 7. Keep marking your tasks.</div></div>`:`<div class="card"><h3>Consistency trend · 7-day average</h3><svg viewBox="0 0 ${W} ${H+14}" width="100%"><defs><linearGradient id="ar" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--acc)" stop-opacity=".35"/><stop offset="1" stop-color="var(--acc)" stop-opacity="0"/></linearGradient></defs>
   ${[0,.5,1].map(v=>`<line x1="8" x2="${W-8}" y1="${py(v)}" y2="${py(v)}" stroke="var(--track)"/><text x="${W-8}" y="${py(v)-3}" text-anchor="end">${v*100}%</text>`).join('')}
   <path d="${line}L${px(T-1)} ${H-8}L8 ${H-8}Z" fill="url(#ar)"/><path d="${line}" fill="none" stroke="var(--acc)" stroke-width="2" stroke-linejoin="round"/>
   ${mi>=0?`<circle cx="${px(mi)}" cy="${py(roll[mi])}" r="4" fill="var(--bad)"/><text x="${Math.min(px(mi),W-40)}" y="${py(roll[mi])+14}" text-anchor="middle" style="fill:var(--bad)">low: day ${mi+1}</text>`:''}<text x="8" y="${H+10}">Day 1</text><text x="${W-8}" y="${H+10}" text-anchor="end">Day ${T}</text></svg>
   <div class="small" style="margin-top:6px"><b class="db">Weak spot:</b> <span class="mute">consistency fell to ${Math.round(roll[mi]*100)}% around day ${mi+1}.</span></div></div>`,
  weekly:()=>`<div class="card"><h3>Week by week</h3><svg viewBox="0 0 300 100" width="100%">${wk.map((v,i)=>{const bw=300/Math.max(wk.length,5)-8,x=i*(bw+8)+4,h=v*68;return `<rect x="${x}" y="${78-h}" width="${bw}" height="${h}" rx="6" fill="${i===wMin?'var(--bad)':'var(--acc)'}" opacity="${i===wMin?1:.8}"/><text x="${x+bw/2}" y="${72-h}" text-anchor="middle" style="fill:var(--text)">${Math.round(v*100)}</text><text x="${x+bw/2}" y="94" text-anchor="middle">W${i+1}</text>`}).join('')}</svg><div class="small mute">Lowest: week ${wMin+1} at ${Math.round(wk[wMin]*100)}%.</div></div>`,
  per:()=>`<div class="card"><h3>By challenge</h3>${per.map(([n,v])=>`<div style="margin-bottom:12px"><div class="row sp small"><span>${esc(n)}</span><b class="num">${Math.round(v*100)}%</b></div><div class="bar ${v<.55?'bad':v<.75?'warn':''}" style="margin-top:6px"><i style="width:${v*100}%"></i></div></div>`).join('')}<div class="small"><b class="db">Needs attention:</b> <span class="mute">${esc(pMin[0])}</span></div></div>`,
  wd:()=>`<div class="card"><h3>By weekday</h3><div class="row" style="gap:6px;align-items:flex-end;height:96px">${[1,2,3,4,5,6,0].map(k=>{const v=wd[k]??0;return `<div style="flex:1;text-align:center"><div class="small num" style="margin-bottom:4px">${Math.round(v*100)}</div><div style="height:${Math.max(v*64,3)}px;border-radius:6px;background:${k===wdMin?'var(--bad)':'var(--acc)'};opacity:${k===wdMin?1:.8}"></div><div class="small mute" style="margin-top:4px">${wdN[k]}</div></div>`}).join('')}</div><div class="small mute" style="margin-top:10px">${wdN[wdMin]}s are your weakest day.</div></div>`
 };
 return head('Forge',`${esc(c.name)} · ${Math.round(avg*100)}% consistent`,'streak')+S.cfg.streak.order.filter(k=>S.cfg.streak.on[k]).map(k=>secs[k]()).join('')}

/* ---------- lists ---------- */
function pLists(){
 const man=S.tx.filter(t=>t.mand),paid=man.filter(t=>t.paid).length;
 return head('Tick',`${S.lists.length+1} lists`,'lists')+
 `<div class="card"><h3>New list</h3><div class="row"><input class="in" id="newlist" placeholder="List name" maxlength="40"><button class="btn p" data-act="addlist">Add</button></div></div>
 <div class="card"><div class="row sp"><h3 style="margin:0">Mandatory payments</h3><span class="pill ${paid===man.length?'good':'warn'}">${man.length-paid} unpaid</span></div>
  <div class="mute small" style="margin:8px 0 4px">Filled from Vault entries marked mandatory.</div><div class="bar"><i style="width:${man.length?paid/man.length*100:0}%"></i></div>
  ${man.sort((a,b)=>b.d.localeCompare(a.d)).map(t=>`<div class="chk ${t.paid?'done':''}"><button class="box ${t.paid?'on':''}" data-act="paid" data-id="${t.id}" aria-label="Toggle paid">${ico('check')}</button><div class="tt">${esc(t.p||'Payment')} · ${inr(t.a)}<div class="small mute">${nice(t.d)}</div></div><span class="pill ${t.paid?'good':'bad'}">${t.paid?'Paid':'Unpaid'}</span></div>`).join('')||'<div class="mute small" style="padding:10px 0">No mandatory entries yet.</div>'}</div>`+
 S.lists.map(l=>{const dn=l.items.filter(i=>i.done).length;return `<div class="card"><div class="row sp"><button data-act="editlist" data-id="${l.id}" style="text-align:left;font-weight:600;font-size:16px;display:flex;gap:8px;align-items:center">${esc(l.name)} <span class="mute">${ico('edit')}</span></button><span class="mute small">${dn} of ${l.items.length} done</span></div>
  <div class="bar" style="margin:10px 0 2px"><i style="width:${l.items.length?dn/l.items.length*100:0}%"></i></div>
  ${l.items.map((it,i)=>`<div class="chk ${it.done?'done':''}"><button class="box ${it.done?'on':''}" data-act="tick" data-l="${l.id}" data-id="${it.id}" aria-label="Tick">${ico('check')}</button><span class="tt">${i+1}. ${esc(it.t)}</span>${it.done?'':`<button class="xs" data-act="delitem" data-l="${l.id}" data-id="${it.id}" aria-label="Remove item">${ico('x')}</button>`}</div>`).join('')}
  <div class="row" style="margin-top:10px"><input class="in" id="ni-${l.id}" placeholder="Add item" maxlength="60"><button class="btn p sm" data-act="additem" data-l="${l.id}">Add</button></div></div>`}).join('')}

/* ---------- dock & notes ---------- */
const tileIcon=a=>a.icon?`<div class="lg" style="background:#ffffff1f;padding:0"><img src="data:image/png;base64,${a.icon}" alt="" style="width:100%;height:100%;border-radius:16px"></div>`:`<div class="lg" style="background:${a.c||'#2f6bff'}">${esc((a.n||'?')[0].toUpperCase())}</div>`;
function pDock(){return head('Hub',`${S.apps.length} shortcuts`,'dock')+`<div class="grid4">${S.apps.map(a=>`<button class="app" data-act="${S.edit.dock?'noop':'launch'}" data-id="${a.id}">${tileIcon(a)}<span class="nm">${esc(a.n)}</span>${S.edit.dock?`<span class="x" data-act="deldock" data-id="${a.id}" role="button" aria-label="Remove ${esc(a.n)}">${ico('x')}</span>`:''}</button>`).join('')}
 <button class="app" data-act="adddock" style="border-style:dashed"><div class="lg" style="background:var(--surface2);color:var(--acc)">${ico('plus')}</div><span class="nm mute">Add app</span></button></div>
 <div class="row" style="margin-top:14px">${S.apps.length?`<button class="btn sm" data-act="editdock">${S.edit.dock?'Done':'Edit shortcuts'}</button>`:''}</div><p class="mute small">${Native.isNative?'Tap a shortcut to open the installed app.':'Shortcuts open apps on your phone. On the web, only shortcuts with a link open here.'}</p>`}
function pNotes(){return head('Notes',`${S.notes.length} notes`,'notes')+`<button class="btn p full" data-act="newnote" style="margin-bottom:12px">+ New note</button>`+(S.notes.map(n=>`<div class="card note"><div class="row sp"><b>${esc(n.title)}</b><span class="mute small">${esc(n.ts)}</span></div><p>${esc(n.text)}</p>${n.img?`<img src="${n.img}" alt="">`:''}<div class="row wrap" style="margin-top:12px"><button class="btn sm" data-act="export" data-id="${n.id}">${ico('ext')} Export</button><button class="btn sm g" data-act="editnote" data-id="${n.id}">${ico('edit')} Edit</button><button class="btn sm d g" data-act="delnote" data-id="${n.id}">Delete</button></div></div>`).join('')||'<div class="card mute small">No notes yet. Add text or a picture, then export it as PDF or Word.</div>')}
const PAGES={money:pMoney,usage:pUsage,streak:pStreak,lists:pLists,dock:pDock,notes:pNotes};

/* ---------- shell ---------- */
const stack=$('#stack'),sheet=$('#sheet'),scrim=$('#scrim');
function drawNav(){$('#nav').innerHTML=TABS.map(t=>`<button class="${t[0]===S.tab?'on':''}" data-act="tab" data-v="${t[0]}" aria-label="${t[1]}" aria-current="${t[0]===S.tab}">${ico(t[2])}<span>${t[1]}</span></button>`).join('');$('#fab').hidden=S.tab!=='money'||!S.accounts.length}
function render(){const p=$('.page.cur',stack);const top=p.scrollTop;p.innerHTML=PAGES[S.tab]();p.scrollTop=top;drawNav();persist()}
function go(t){if(t===S.tab)return;const dir=TABS.findIndex(x=>x[0]===t)>TABS.findIndex(x=>x[0]===S.tab)?1:-1;const old=$('.page.cur',stack);
 S.tab=t;const nu=document.createElement('section');nu.className='page cur in';nu.innerHTML=PAGES[t]();stack.appendChild(nu);setTimeout(()=>nu.classList.remove('in'),1500);animateCounts(nu);
 old.classList.remove('cur','in');old.classList.add('out');old.dataset.dir=dir;setTimeout(()=>old.remove(),650);drawNav()}
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2400)}
function openSheet(html){const was=sheet.classList.contains('on');sheet.classList.toggle('fresh',!was);sheet.innerHTML='<div class="grab"></div>'+html;sheet.classList.add('on');scrim.classList.add('on');if(!was)sheet.scrollTop=0}
function animateCounts(root=document){$$('[data-count]',root).forEach(el=>{const to=+el.dataset.count,t0=performance.now();const step=t=>{const k=Math.min((t-t0)/800,1),e=1-Math.pow(1-k,4);el.textContent=inr(to*e);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)})}
function closeSheet(){sheet.classList.remove('on');scrim.classList.remove('on')}
function notify(t,m){$('#nT').textContent=t;$('#nM').textContent=m;$('.notif .ic').innerHTML=ico('bell');const n=$('#notif');n.classList.add('on');clearTimeout(n._h);n._h=setTimeout(()=>n.classList.remove('on'),5200)}
const DK={none:'#363b4a',good:'#2fd08c',warn:'#f4b73e',bad:'#ff5a6a',grid:'#ffffff08',track:'#ffffff10',track2:'#ffffff22',glass:'#1b1f2bf2',onacc:'#fff',h1a:'#fff',h1b:'#9aa3b4',light:false};
const LT={none:'#cdd3de',good:'#12a566',warn:'#c98a07',bad:'#e0364a',grid:'#00000009',track:'#0000001a',track2:'#00000026',glass:'#ffffffee',onacc:'#fff',h1a:'#11141a',h1b:'#5b6578',light:true};
const THEMES={
 'Obsidian':{...DK,bg:'#07080b',surface:'#0f1117',surface2:'#171a23',line:'#242836',text:'#e9ecf2',silver:'#c6ccd6',mute:'#8b93a4',acc:'#2f6bff',acc2:'#2f6bff'},
 'Silver Day':{...LT,bg:'#eef1f6',surface:'#ffffff',surface2:'#e5e9f0',line:'#d3d9e3',text:'#10141b',silver:'#3a4354',mute:'#677085',acc:'#2f6bff',acc2:'#5a8cff'},
 'Emerald':{...DK,bg:'#050f0b',surface:'#0c1a14',surface2:'#132a20',line:'#1d4030',text:'#e6f6ee',silver:'#bcd9c9',mute:'#7fa392',acc:'#17c27a',acc2:'#b6e24a',glass:'#12261cf2',onacc:'#04170e'},
 'Royal Violet':{...DK,bg:'#0a0714',surface:'#140e25',surface2:'#1d1636',line:'#322655',text:'#efe9fb',silver:'#cfc3ee',mute:'#9487b8',acc:'#8b5cff',acc2:'#ec4899',glass:'#1c1536f2'},
 'Ember':{...DK,bg:'#110907',surface:'#1c110c',surface2:'#2a1810',line:'#46291a',text:'#fbece3',silver:'#e8cdbd',mute:'#b0917f',acc:'#ff7a3d',acc2:'#ffc247',glass:'#281710f2',onacc:'#1a0c04'},
 'Ocean':{...DK,bg:'#030f1b',surface:'#09192b',surface2:'#0f2540',line:'#1a3a5e',text:'#e6f2fc',silver:'#bcd5ec',mute:'#7f9db9',acc:'#16b4e8',acc2:'#3a6bff',glass:'#0f2540f2'},
 'Rose Paper':{...LT,bg:'#fbf1ee',surface:'#ffffff',surface2:'#f6e4df',line:'#ebd2cb',text:'#2b1519',silver:'#5a3a40',mute:'#8f6e73',acc:'#e0457b',acc2:'#ff8a5c'},
 'Cyber Neon':{...DK,bg:'#08040f',surface:'#120a1f',surface2:'#1b1030',line:'#33184f',text:'#f4eaff',silver:'#d8c4ee',mute:'#9a82b8',acc:'#ff2bd6',acc2:'#18e0ff',glass:'#170d28f2',onacc:'#14041f'},
 'Crimson':{...DK,bg:'#0e0506',surface:'#1a0b0d',surface2:'#27100f',line:'#451a1c',text:'#fdeaea',silver:'#e8c3c3',mute:'#b08a8a',acc:'#ff3b4e',acc2:'#ff8a5c',glass:'#220d0ff2'},
 'Slate Aurora':{...DK,bg:'#061214',surface:'#0c1d20',surface2:'#122c30',line:'#1b4248',text:'#e4f6f6',silver:'#b7dada',mute:'#7aa3a6',acc:'#1fd1c1',acc2:'#9a6bff',glass:'#0f2a2ef2',onacc:'#04181a'},
 'Mint Fresh':{...LT,bg:'#eaf7f1',surface:'#ffffff',surface2:'#dcf0e7',line:'#c3e0d3',text:'#0e2a20',silver:'#2f5546',mute:'#628273',acc:'#0fa968',acc2:'#27c9b5'},
 'Lavender Mist':{...LT,bg:'#f2eefc',surface:'#ffffff',surface2:'#e8e1f8',line:'#d6cbee',text:'#1d1536',silver:'#43386b',mute:'#7a6fa0',acc:'#7c4dff',acc2:'#c05cf0'},
 'Sunrise':{...LT,bg:'#fff4e5',surface:'#ffffff',surface2:'#ffe9cc',line:'#f3d6aa',text:'#2d1a05',silver:'#6b4514',mute:'#9a7a4e',acc:'#ff7a18',acc2:'#ffb300',onacc:'#2a1200'},
 'Graphite Gold':{...DK,bg:'#0c0c0b',surface:'#171613',surface2:'#221f1a',line:'#38342b',text:'#f4efe3',silver:'#d9d1bd',mute:'#9b9482',acc:'#d4a73a',acc2:'#f3dc8a',glass:'#221f1af2',onacc:'#1a1405'}};
const h2r=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const r2h=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const lum=h=>{const [r,g,b]=h2r(h);return (.2126*r+.7152*g+.0722*b)/255};
const mixc=(a,b,t)=>{const x=h2r(a),y=h2r(b);return r2h(x.map((v,i)=>v*(1-t)+y[i]*t))};
function buildTok(){const t={...THEMES[S.theme.name]},c=S.theme.custom||{};
 if(S.theme.ov){t.acc=S.theme.ov.a;t.acc2=S.theme.ov.b}
 if(c.acc)t.acc=c.acc;if(c.acc2)t.acc2=c.acc2;
 if(c.bg||c.surface){const bg=c.bg||t.bg,light=lum(bg)>.5;Object.assign(t,light?LT:DK);t.bg=bg;
  t.text=light?'#10141b':'#e9ecf2';t.silver=light?'#3a4354':'#c6ccd6';t.mute=light?'#677085':'#8b93a4';
  t.surface=c.surface||mixc(bg,'#ffffff',light?.7:.05);t.surface2=mixc(t.surface,light?'#000000':'#ffffff',.05);t.line=mixc(bg,light?'#000000':'#ffffff',light?.12:.14);t.glass=t.surface+'f2';
  t.onacc=lum(mixc(t.acc,t.acc2,.5))>.55?'#111418':'#fff'}
 else if(c.acc||c.acc2)t.onacc=lum(mixc(t.acc,t.acc2,.5))>.55?'#111418':'#fff';
 return t}
function applyTheme(flash=true){const p=$('#phone'),t=buildTok(),r=p.style;
 ['bg','surface','surface2','line','text','silver','mute','acc','acc2','none','good','warn','bad','grid','track','track2','glass','onacc','h1a','h1b'].forEach(k=>r.setProperty('--'+k,t[k]));
 r.colorScheme=t.light?'light':'dark';p.dataset.bg=S.theme.bg;
 if(flash){p.classList.remove('flash');void p.offsetWidth;p.classList.add('flash')}}
function rgbUI(){const k=S._ct||'acc',t=buildTok(),hex=t[k].slice(0,7),[r,g,b]=h2r(hex);
 return `<label class="f">Custom colours · RGB</label><div class="chips w">${[['acc','Accent 1'],['acc2','Accent 2'],['bg','Background'],['surface','Cards']].map(([q,n])=>`<button class="chip ${k===q?'on':''}" data-act="ct" data-v="${q}">${n}</button>`).join('')}</div>
 <div class="card" style="margin:0"><div class="row" style="gap:12px"><div id="rgp" style="width:52px;height:52px;border-radius:14px;border:1px solid var(--line);background:${hex}"></div><div style="flex:1"><label class="f" for="rg-hex" style="margin:0 0 4px">Hex</label><input class="in num" id="rg-hex" value="${hex}" maxlength="7"></div></div>
 ${[['r',r,'#ff5a5a'],['g',g,'#2fd08c'],['b',b,'#4d8bff']].map(([c,v,col])=>`<div class="row" style="margin-top:12px"><b style="width:14px;color:${col}">${c.toUpperCase()}</b><input type="range" min="0" max="255" value="${v}" id="rg-${c}" data-rgb="${c}" aria-label="${c.toUpperCase()}" style="flex:1;accent-color:${col}"><span class="num small" id="rgv-${c}" style="width:28px;text-align:right">${v}</span></div>`).join('')}
 <div class="row" style="margin-top:14px"><button class="btn sm" data-act="rgreset">Reset custom colours</button></div></div>`}
function setCustom(k,hex,fromHex){S.theme.custom[k]=hex;persist();applyTheme(false);$('#rgp').style.background=hex;const v=h2r(hex);['r','g','b'].forEach((c,i)=>{$('#rgv-'+c).textContent=v[i];if(fromHex)$('#rg-'+c).value=v[i]});if(!fromHex)$('#rg-hex').value=hex}
document.addEventListener('input',e=>{const el=e.target,k=S._ct||'acc';if(el.dataset&&el.dataset.rgb)setCustom(k,r2h(['r','g','b'].map(c=>+$('#rg-'+c).value)));else if(el.id==='rg-hex'&&/^#[0-9a-fA-F]{6}$/.test(el.value.trim()))setCustom(k,el.value.trim().toLowerCase(),true)});

/* ---------- sheets ---------- */
const val=id=>$('#'+id).value;
function entrySheet(id){const t=S.tx.find(x=>x.id===id)||{t:'d',a:'',acc:S.acc,d:TODAY,tm:timeStr(),p:'',who:'',mand:false,msg:''};window._e={...t,isNew:!id,id};drawEntry()}
function drawEntry(){const e=window._e;openSheet(`<h2>${e.isNew?'Manual entry':'Edit transaction'}</h2>
 ${e.msg?`<div class="small mute" style="margin:8px 0">${esc(e.msg)}</div>`:''}
 <div class="two" style="margin:12px 0 0"><button class="chip ${e.t==='c'?'on':''}" data-act="etype" data-v="c">Money in (Credit)</button><button class="chip ${e.t==='d'?'on':''}" data-act="etype" data-v="d">Money out (Debit)</button></div>
 <label class="f" for="eamt">Amount (₹)</label><input class="in num" id="eamt" inputmode="decimal" value="${e.a}">
 <label class="f">Account</label><div class="chips w">${S.accounts.map(a=>`<button class="chip ${e.acc===a.id?'on':''}" data-act="eacc" data-v="${a.id}">${esc(a.name)}</button>`).join('')}</div>
 <div class="two" style="margin:0"><div><label class="f" for="edate">Date</label><input class="in" type="date" id="edate" value="${e.d}"></div><div><label class="f" for="etm">Time</label><input class="in" id="etm" value="${esc(e.tm)}"></div></div>
 <label class="f">Purpose</label><div class="chips w">${S.purposes.map(p=>`<button class="chip ${e.p===p?'on':''}" data-act="epur" data-v="${esc(p)}">${esc(p)}</button>`).join('')}<button class="chip" data-act="epnew">+ New</button></div>
 <label class="f" for="ewho">Paid to</label><input class="in" id="ewho" value="${esc(e.who)}">
 <div class="row sp" style="margin-top:14px"><div><b>Mandatory payment</b><div class="mute small">Adds it to Tick as paid or unpaid</div></div><button class="tog ${e.mand?'on':''}" data-act="emand" aria-label="Mandatory"></button></div>
 <div class="row" style="margin-top:18px;justify-content:flex-end">${e.isNew?'':'<button class="btn d g" data-act="edel">Delete</button>'}<button class="btn g" data-act="close">Later</button><button class="btn p" data-act="esave">Save</button></div>`)}
function keepEntry(){const e=window._e;if($('#eamt')){e.a=val('eamt');e.d=val('edate');e.tm=val('etm');e.who=val('ewho')}}
function parseSms(m){const g=(re)=>{const x=m.match(re);return x?parseFloat(x[1].replace(/,/g,'')):null};
 const a=g(/(?:Rs\.?|INR)\s*([\d,]+(?:\.\d+)?)/i),t=/debit/i.test(m)?'d':/credit/i.test(m)?'c':null,b=g(/(?:AcBal|Avail\.?\s*bal(?:ance)?|Avl\.?\s*Bal)[:\s]*(?:INR|Rs\.?)?\s*([\d,]+(?:\.\d+)?)/i);
 const dm=m.match(/(\d{2})[-\/](\d{2})[-\/](\d{4})/);return {a,t,bal:b,d:dm?`${dm[3]}-${dm[2]}-${dm[1]}`:TODAY,acc:(matchAcc(m)||{}).id||S.acc}}
function matchAcc(m){const t=m.toLowerCase(),has=a=>(k)=>k.length>=3&&t.includes(k);for(const a of S.accounts){if((a.kw||'').split(',').map(x=>x.trim().toLowerCase()).some(has(a)))return a}for(const a of S.accounts){if([a.name.split(' ')[0].toLowerCase()].some(has(a)))return a}return null}
const SMS={canara:'An amount of INR 1,250.00 has been DEBITED to your account XX4821 on 02/12/2026 towards UPI/Swiggy. Total Avail.bal INR 2,960.55 - Canara Bank',iob:'Your a/c no. XXXXX2436 is credited by Rs.3000.00 on 02-12-2026 from RAMESH. -IOB'};
function smsSheet(){openSheet(`<h2>Paste SMS</h2><div class="mute small" style="margin:6px 0 10px">Some banks put the new balance in the message and some send only the amount. Both work. Set the Manual or Message mode on the account.</div>
 <div class="row"><button class="btn sm" data-act="smsample" data-v="canara">Sample with balance</button><button class="btn sm" data-act="smsample" data-v="iob">Sample without balance</button></div>
 <label class="f" for="smsbox">Message</label><textarea class="in" id="smsbox" placeholder="Paste the bank message here"></textarea><div id="smsres"></div>
 <div class="row" style="margin-top:14px;justify-content:flex-end"><button class="btn g" data-act="close">Cancel</button><button class="btn p" data-act="smsread">Read message</button></div>`)}
function settingsSheet(p){S._sp=p;const T=[...TABS.map(t=>[t[0],t[1]]),['app','App'],['sync','Sync']];
 const orderUI=(key,names)=>`<label class="f">Shuffle layers and choose charts</label>`+S.cfg[key].order.map((k,i)=>`<div class="ord"><span>${names[k]}</span><button class="xs" data-act="mv" data-k="${key}" data-i="${i}" data-d="-1" aria-label="Move up">${ico('up')}</button><button class="xs" data-act="mv" data-k="${key}" data-i="${i}" data-d="1" aria-label="Move down">${ico('down')}</button><button class="tog ${S.cfg[key].on[k]?'on':''}" data-act="tgl" data-k="${key}" data-n="${k}" aria-label="Show ${names[k]}"></button></div>`).join('');
 let b='';
 if(p==='money')b=orderUI('money',{summary:'Money summary',spending:'Spending by purpose',biggest:'Biggest expenses',trend:'Daily spend'})+`<label class="f">Purposes</label><div class="chips w">${S.purposes.map((x,i)=>`<span class="chip row" style="gap:6px;display:inline-flex">${esc(x)}<button data-act="rmpur" data-i="${i}" aria-label="Remove ${esc(x)}" style="display:grid;color:var(--mute)">${ico('x')}</button></span>`).join('')}</div><div class="row"><input class="in" id="newpur" placeholder="New purpose" maxlength="24"><button class="btn p sm" data-act="addpur">Add</button></div>`;
 else if(p==='usage')b=orderUI('usage',{pie:'Daily pie chart',limits:'Limits',cal:'Calendar picker'});
 else if(p==='streak')b=orderUI('streak',{grid:'100 day grid',mix:'Status mix',roll:'Consistency trend',weekly:'Week by week',per:'By challenge',wd:'By weekday'})+`<label class="f">Percentage value</label><div class="row sp"><div><b>Show percentage</b><div class="mute small">On day boxes and the day progress bar</div></div><button class="tog ${S.cfg.streak.pct?'on':''}" data-act="pctt" aria-label="Show percentage"></button></div>`;
 else if(p==='lists')b=`<label class="f">Shuffle lists</label>`+S.lists.map((l,i)=>`<div class="ord"><span>${esc(l.name)}</span><button class="xs" data-act="mvl" data-i="${i}" data-d="-1" aria-label="Move up">${ico('up')}</button><button class="xs" data-act="mvl" data-i="${i}" data-d="1" aria-label="Move down">${ico('down')}</button></div>`).join('');
 else if(p==='dock')b=`<label class="f">Shuffle shortcuts</label>`+S.apps.map((l,i)=>`<div class="ord"><span>${esc(l.n)}</span><button class="xs" data-act="mvd" data-i="${i}" data-d="-1" aria-label="Move up">${ico('up')}</button><button class="xs" data-act="mvd" data-i="${i}" data-d="1" aria-label="Move down">${ico('down')}</button></div>`).join('');
 else if(p==='notes')b=`<label class="f">Shuffle notes</label>`+S.notes.map((l,i)=>`<div class="ord"><span>${esc(l.title)}</span><button class="xs" data-act="mvn" data-i="${i}" data-d="-1" aria-label="Move up">${ico('up')}</button><button class="xs" data-act="mvn" data-i="${i}" data-d="1" aria-label="Move down">${ico('down')}</button></div>`).join('');
 else if(p==='sync')b=syncUI();
 else{const DOUBLE=[['Blue to cyan','#2f6bff','#19d3e6'],['Sunset','#ff7a3d','#ec4899'],['Lagoon','#19c3b0','#7be05a'],['Nebula','#8b5cff','#2f6bff'],['Gold to rose','#d4a73a','#e0457b']];
  b=`<label class="f">Theme</label><div class="tcards">${Object.entries(THEMES).map(([n,t])=>`<button class="tc ${S.theme.name===n?'on':''}" data-act="theme" data-n="${n}" aria-label="${n}"><span class="tp" style="background:${t.bg};border-color:${t.line}"><i style="background:${t.surface}"></i><i style="background:linear-gradient(90deg,${t.acc},${t.acc2})"></i></span><small>${n}</small></button>`).join('')}</div>
  <label class="f">Accent mix · double colour</label><div class="themes" style="grid-template-columns:repeat(6,1fr)"><button class="${!S.theme.ov?'on':''}" style="background:var(--surface2);color:var(--text)" data-act="ovr" data-n="" aria-label="Theme default">↺</button>${DOUBLE.map(x=>`<button class="${S.theme.ov&&S.theme.ov.n===x[0]?'on':''}" style="background:linear-gradient(135deg,${x[1]},${x[2]})" data-act="ovr" data-n="${x[0]}" data-a="${x[1]}" data-b="${x[2]}" aria-label="${x[0]}"></button>`).join('')}</div>
  ${rgbUI()}<label class="f">Background design</label><div class="chips w">${['blueprint','aurora','carbon','stripes','spot','plain'].map(x=>`<button class="chip ${S.theme.bg===x?'on':''}" data-act="bg" data-v="${x}">${x[0].toUpperCase()+x.slice(1)}</button>`).join('')}</div>
  ${deviceUI()}`}
 openSheet(`<h2>Settings</h2><div class="chips" style="margin-top:10px">${T.map(t=>`<button class="chip ${p===t[0]?'on':''}" data-act="settings" data-p="${t[0]}">${t[1]}</button>`).join('')}</div>${b}<div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn p" data-act="close">Done</button></div>`);}
const mv=(arr,i,d)=>{const j=i+d;if(j<0||j>=arr.length)return;[arr[i],arr[j]]=[arr[j],arr[i]]};

/* ---------- actions ---------- */
const A={
 tab:v=>go(v.v),noop:()=>{},close:()=>closeSheet(),
 period:v=>{S.period=v.v;render()},acc:v=>{if(S.acc===v.v)S.showBal=!S.showBal;else{S.acc=v.v;S.showBal=true}S._bn=1;render();S._bn=0;animateCounts()},mtab:v=>{S.mtab=v.v;render()},
 calsel:v=>{S.calSel=v.v;render()},calnav:v=>{let [y,m]=S.calMonth.split('-').map(Number);m+=+v.v;if(m<1){m=12;y--}if(m>12){m=1;y++}S.calMonth=y+'-'+pad(m);render()},
 bmode:v=>{accOf(S.acc).mode=v.v;render()},
 editbal:()=>{const a=accOf(S.acc);openSheet(`<h2>Edit balance</h2><label class="f" for="bv">${esc(a.name)} balance (₹)</label><input class="in num" id="bv" inputmode="decimal" value="${a.bal}"><div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn g" data-act="close">Cancel</button><button class="btn p" data-act="savebal">Save</button></div>`)},
 savebal:()=>{const a=accOf(S.acc),n=parseFloat(val('bv'));if(isNaN(n))return toast('Enter a number');a.bal=n;a.src='Entered by you · '+nice(TODAY)+', '+timeStr();closeSheet();render()},
 newacc:()=>openSheet(`<h2>New account</h2><label class="f" for="an">Bank name</label><input class="in" id="an" maxlength="24" placeholder="e.g. Canara Bank"><label class="f" for="akw">Words in its SMS (optional)</label><input class="in" id="akw" maxlength="60" placeholder="e.g. canara, XX4821"><div class="mute small" style="margin-top:6px">Used to match bank messages to this account. The last 4 digits of the account number work well.</div><label class="f" for="ab">Opening balance (₹)</label><input class="in num" id="ab" inputmode="decimal" value="0"><div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn g" data-act="close">Cancel</button><button class="btn p" data-act="saveacc">Add</button></div>`),
 saveacc:()=>{const n=val('an').trim();if(!n)return toast('Enter a bank name');const id=uid();S.accounts.push({id,name:n,kw:val('akw').trim(),bal:parseFloat(val('ab'))||0,mode:'message',src:'Entered by you · '+nice(TODAY)});S.acc=id;S.showBal=true;closeSheet();render();animateCounts()},
 editacc:()=>{const a=accOf(S.acc);openSheet(`<h2>Account</h2><label class="f" for="ean">Bank name</label><input class="in" id="ean" maxlength="24" value="${esc(a.name)}"><label class="f" for="ekw">Words in its SMS</label><input class="in" id="ekw" maxlength="60" value="${esc(a.kw||'')}" placeholder="e.g. canara, XX4821"><div class="row sp" style="margin-top:18px"><button class="btn d" data-act="accdel">Delete account</button><button class="btn p" data-act="accsave">Save</button></div>`)},
 accsave:()=>{const a=accOf(S.acc),n=val('ean').trim();if(!n)return toast('Enter a bank name');a.name=n;a.kw=val('ekw').trim();closeSheet();render()},
 accdel:()=>{const a=accOf(S.acc),n=S.tx.filter(t=>t.acc===a.id).length;openSheet(`<h2>Delete ${esc(a.name)}?</h2><p class="mute">This also removes its ${n} transactions. This cannot be undone.</p><div class="row" style="justify-content:flex-end"><button class="btn g" data-act="close">Cancel</button><button class="btn d" data-act="accdel2">Delete</button></div>`)},
 accdel2:()=>{S.tx=S.tx.filter(t=>t.acc!==S.acc);S.accounts=S.accounts.filter(a=>a.id!==S.acc);S.acc=null;fixAcc();closeSheet();render()},
 sms:smsSheet,smsample:v=>{$('#smsbox').value=SMS[v.v]},
 smsread:()=>{const m=val('smsbox'),r=parseSms(m);if(!r.a||!r.t)return $('#smsres').innerHTML='<div class="pill bad" style="display:inline-block;margin-top:10px">No amount or debit/credit found</div>';
  window._sms={...r,msg:m};const a=accOf(r.acc);$('#smsres').innerHTML=`<div class="card" style="margin:12px 0 0"><h3>Detected</h3><div class="row sp small"><span>Account</span><b>${esc(a.name)}</b></div><div class="row sp small"><span>${r.t==='d'?'Debit':'Credit'}</span><b class="${r.t==='d'?'db':'cr'}">${inr(r.a)}</b></div><div class="row sp small"><span>Balance in message</span><b>${r.bal!=null?inr(r.bal):'none'}</b></div><div class="row sp small"><span>Date</span><b>${nice(r.d)}</b></div><button class="btn p full" data-act="smssave" style="margin-top:12px">Add to ${esc(a.name)}</button></div>`},
 smssave:()=>{const r=window._sms,a=accOf(r.acc);S.tx.push({id:uid(),acc:a.id,d:r.d,t:r.t,a:r.a,p:'',who:'',mand:false,paid:false,tm:timeStr(),msg:r.msg});
  if(a.mode==='message'){if(r.bal!=null){a.bal=r.bal;a.src='From message · '+nice(r.d)}else{a.bal+=r.t==='c'?r.a:-r.a;a.src='Adjusted from message · '+nice(r.d)}}S.acc=a.id;closeSheet();render();toast('Added'+(a.mode==='message'?' · balance updated':''))},
 entry:v=>entrySheet(v.id),etype:v=>{keepEntry();window._e.t=v.v;drawEntry()},eacc:v=>{keepEntry();window._e.acc=v.v;drawEntry()},epur:v=>{keepEntry();window._e.p=window._e.p===v.v?'':v.v;drawEntry()},emand:()=>{keepEntry();window._e.mand=!window._e.mand;drawEntry()},
 esave:()=>{keepEntry();const e=window._e,a=parseFloat(e.a);if(!(a>0))return toast('Enter an amount');
  if(e.isNew){S.tx.push({id:uid(),acc:e.acc,d:e.d,t:e.t,a,p:e.p,who:e.who,mand:e.mand,paid:false,tm:e.tm,msg:''});const ac=accOf(e.acc);if(ac.mode==='message'){ac.bal+=e.t==='c'?a:-a;ac.src='Adjusted by entry · '+nice(e.d)}}
  else Object.assign(S.tx.find(x=>x.id===e.id),{acc:e.acc,d:e.d,t:e.t,a,p:e.p,who:e.who,mand:e.mand,tm:e.tm});closeSheet();render();toast('Saved')},
 edel:()=>{S.tx=S.tx.filter(x=>x.id!==window._e.id);closeSheet();render()},
 udate:v=>{S.usage.date=v.v;render();ensureDay(v.v)},unav:v=>{let [y,m]=S.usage.month.split('-').map(Number);m+=+v.v;if(m<1){m=12;y--}if(m>12){m=1;y++}S.usage.month=y+'-'+pad(m);render()},
 dsel:v=>{S.ch.sel=+v.v;render()},
 addch:()=>{const n=val('newch').trim();if(!n)return;S.ch.items.push({id:uid(),n});render()},
 addlist:()=>{const n=val('newlist').trim();if(!n)return;S.lists.unshift({id:uid(),name:n,items:[]});render()},
 additem:v=>{const i=$('#ni-'+v.l),n=i.value.trim();if(!n)return;S.lists.find(l=>l.id===v.l).items.push({id:uid(),t:n,done:false});render();$('#ni-'+v.l)?.focus()},
 tick:v=>{const it=S.lists.find(l=>l.id===v.l).items.find(i=>i.id===v.id);it.done=!it.done;render()},
 delitem:v=>{const l=S.lists.find(l=>l.id===v.l);l.items=l.items.filter(i=>i.id!==v.id);render()},
 paid:v=>{const t=S.tx.find(x=>x.id===v.id);t.paid=!t.paid;render()},
 editlist:v=>{window._l=v.id;drawList()},
 lmv:v=>{keepList();const l=S.lists.find(l=>l.id===window._l);mv(l.items,+v.i,+v.d);drawList()},
 ldel:v=>{keepList();const l=S.lists.find(l=>l.id===window._l);l.items.splice(+v.i,1);drawList()},
 lsave:()=>{keepList();closeSheet();render()},
 ldrop:()=>{S.lists=S.lists.filter(l=>l.id!==window._l);closeSheet();render()},
 settings:v=>settingsSheet(v.p),
 mv:v=>{const c=S.cfg[v.k];mv(c.order,+v.i,+v.d);settingsSheet(S._sp);render()},tgl:v=>{const c=S.cfg[v.k];c.on[v.n]=c.on[v.n]?0:1;settingsSheet(S._sp);render()},
 mvl:v=>{mv(S.lists,+v.i,+v.d);settingsSheet('lists');render()},mvd:v=>{mv(S.apps,+v.i,+v.d);settingsSheet('dock');render()},mvn:v=>{mv(S.notes,+v.i,+v.d);settingsSheet('notes');render()},
 addpur:()=>{const n=val('newpur').trim();if(n&&!S.purposes.includes(n))S.purposes.push(n);settingsSheet('money')},rmpur:v=>{S.purposes.splice(+v.i,1);settingsSheet('money')},
 theme:v=>{S.theme.name=v.n;S.theme.ov=null;S.theme.custom={};applyTheme();settingsSheet('app')},ovr:v=>{delete S.theme.custom.acc;delete S.theme.custom.acc2;S.theme.ov=v.n?{a:v.a,b:v.b,n:v.n}:null;applyTheme();settingsSheet('app')},bg:v=>{S.theme.bg=v.v;applyTheme();settingsSheet('app')},
};
A.epnew=()=>{keepEntry();openSheet(`<h2>New purpose</h2><label class="f" for="np">Name</label><input class="in" id="np" maxlength="24"><div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn g" data-act="entryback">Back</button><button class="btn p" data-act="npsave">Add</button></div>`)};
A.txl=v=>{const a=accOf(S.acc);let L=accTx().filter(t=>inPeriod(t.d,S.period)),ttl,x=v.v;
 if(x==='c'){L=L.filter(t=>t.t==='c');ttl='Credit'}else if(x==='d'){L=L.filter(t=>t.t==='d');ttl='Debit'}else if(x==='a')ttl='All entries';
 else{const p=x.slice(2);L=L.filter(t=>t.t==='d'&&(t.p||'Uncategorised')===p);ttl=p}
 const net=L.reduce((s,t)=>s+(t.t==='c'?t.a:-t.a),0),per={today:'Today',week:'This week',month:'This month','3m':'3 months','6m':'6 months',all:'All time'}[S.period];
 openSheet(`<h2>${esc(ttl)}</h2><div class="mute small" style="margin:4px 0 6px">${esc(a.name)} · ${per} · ${L.length} entries</div><div class="row sp" style="margin:8px 0"><span class="mute small">${x==='a'?'Net':'Total'}</span><b class="big num ${net<0?'db':'cr'}" style="font-size:22px">${x==='a'||x==='c'?(net<0?'−':'+'):'−'}${inr(Math.abs(net))}</b></div><div>${L.map(txRow).join('')||'<div class="mute small" style="padding:14px 0">No entries in this period</div>'}</div><div class="row" style="margin-top:14px;justify-content:flex-end"><button class="btn p" data-act="close">Done</button></div>`)};
A.pctt=()=>{S.cfg.streak.pct=S.cfg.streak.pct?0:1;settingsSheet('streak');render()};
A.ct=v=>{S._ct=v.v;settingsSheet('app')};A.rgreset=()=>{S.theme.custom={};S.theme.ov=null;applyTheme();settingsSheet('app')};
A.entryback=()=>drawEntry();A.npsave=()=>{const n=val('np').trim();if(n){if(!S.purposes.includes(n))S.purposes.push(n);window._e.p=n}drawEntry()};
function drawList(){const l=S.lists.find(l=>l.id===window._l);openSheet(`<h2>Edit list</h2><label class="f" for="eln">List name</label><input class="in" id="eln" value="${esc(l.name)}" maxlength="40"><label class="f">Items · reorder or rename</label>${l.items.map((it,i)=>`<div class="ord"><input class="in" data-li="${i}" value="${esc(it.t)}" maxlength="60" aria-label="Item ${i+1}"><button class="xs" data-act="lmv" data-i="${i}" data-d="-1" aria-label="Move up">${ico('up')}</button><button class="xs" data-act="lmv" data-i="${i}" data-d="1" aria-label="Move down">${ico('down')}</button><button class="xs" data-act="ldel" data-i="${i}" aria-label="Delete item" style="color:var(--bad)">${ico('x')}</button></div>`).join('')||'<div class="mute small">No items</div>'}<div class="row sp" style="margin-top:18px"><button class="btn d" data-act="ldrop">Delete list</button><button class="btn p" data-act="lsave">Save</button></div>`)}
function keepList(){const l=S.lists.find(l=>l.id===window._l);if(!$('#eln'))return;l.name=val('eln').trim()||l.name;$$('[data-li]').forEach(i=>{l.items[+i.dataset.li].t=i.value})}
function drawExport(n,name){openSheet(`<h2>Export note</h2><div class="seg" style="margin-top:12px"><button class="${window._fmt==='pdf'?'on':''}" data-act="fmt" data-v="pdf">PDF</button><button class="${window._fmt==='doc'?'on':''}" data-act="fmt" data-v="doc">Word</button></div><label class="f" for="exn">File name</label><input class="in" id="exn" value="${esc(name??n.title)}"><div class="mute small" style="margin-top:8px">The prototype cannot download files. The app saves to your device.</div><div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn g" data-act="close">Cancel</button><button class="btn p" data-act="doexport">Save</button></div>`)}

document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.closest('.lock')&&!['scan','mode'].includes(b.dataset.act))return;if(b.tagName==='A'&&b.dataset.act==='noop'){e.preventDefault();return}
 const f=A[b.dataset.act];if(f){if(b.tagName==='A')e.preventDefault();const r=f({...b.dataset});persist();if(r&&r.then)r.then(persist,persist)}});
document.addEventListener('change',e=>{const s=e.target.closest('[data-chg]');if(s){S.ch.log[S.ch.sel+':'+s.dataset.id]=s.value;render();persist();return}
 if(e.target.id==='nf'){const f=e.target.files[0];if(!f)return;shrink(f).then(u=>{window._img=u;$('#nprev').innerHTML=`<img src="${u}" alt="" style="width:100%;border-radius:12px;margin-top:10px;max-height:140px;object-fit:cover">`}).catch(()=>toast('Could not read that picture'))}
 if(e.target.id==='rfile'){const f=e.target.files[0];if(f)f.text().then(restore).catch(()=>toast('That file could not be read'))}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='newlist')A.addlist();if(e.key==='Enter'&&e.target.id==='newch')A.addch();if(e.key==='Enter'&&e.target.id?.startsWith('ni-'))A.additem({l:e.target.id.slice(3)});if(e.key==='Escape')closeSheet();persist()});

/* ---------- extra helpers ---------- */
function shrink(file,max=900,q=.78){return new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',q))};im.src=r.result};r.readAsDataURL(file)})}
function ensureDay(d){if(Native.isNative&&d<=TODAY&&!S.use[d])refreshUsage([d])}

/* ---------- SMS import ---------- */
async function importSms(days,auto){
 if(!Native.isNative)return;
 if(!(await Native.smsGranted())&&!(await Native.smsRequest()))return auto?0:toast('SMS permission was not given');
 const since=days?Date.now()-days*864e5:S.smsLast;
 let msgs;try{msgs=(await Native.readSms(since,800)).sort((a,b)=>a.date-b.date)}catch{return auto?0:toast('Could not read messages')}
 let added=0,skipped=0;
 for(const m of msgs){
  const key=m.id+'|'+m.date;if(S.smsSeen[key])continue;S.smsSeen[key]=1;
  const r=parseSms(m.body||'');if(!r.a||!r.t||/otp|one time password/i.test(m.body))continue;
  const a=matchAcc(m.body||'');if(!a){skipped++;continue}
  S.tx.push({id:uid(),acc:a.id,d:ds(new Date(m.date)),t:r.t,a:r.a,p:'',who:'',mand:false,paid:false,tm:new Date(m.date).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}),msg:''});added++;
  if(a.mode==='message'){if(r.bal!=null){a.bal=r.bal;a.src='From message · '+nice(ds(new Date(m.date)))}else{a.bal+=r.t==='c'?r.a:-r.a;a.src='Adjusted from message · '+nice(ds(new Date(m.date)))}}
  S.smsLast=Math.max(S.smsLast,m.date)}
 const keys=Object.keys(S.smsSeen);if(keys.length>4000)keys.slice(0,keys.length-3000).forEach(k=>delete S.smsSeen[k]);
 S.smsLast=Math.max(S.smsLast,Date.now()-1000);LSset('fs_smsSeen',S.smsSeen);LSset('fs_smsLast',S.smsLast);
 if(added){persist();render()}
 if(!auto)toast(added?`Added ${added} transaction${added>1?'s':''}`+(skipped?` · ${skipped} did not match an account`:''):skipped?`${skipped} bank messages did not match any account. Add words from the SMS in Account settings.`:'No new bank messages found');
 else if(added)toast(`Added ${added} new transaction${added>1?'s':''} from SMS`)}
async function autoSms(){if(!Native.isNative||!S.cfg.autoSms||!S.accounts.length)return;if(!(await Native.smsGranted()))return;if(!S.smsLast){S.smsLast=Date.now();LSset('fs_smsLast',S.smsLast);return}await importSms(0,true)}
A.import=()=>{if(!Native.isNative)return openSheet(`<h2>Import bank SMS</h2><p class="mute">Reading SMS works in the Android app. Transactions it imports show up here after sync.</p><div class="row" style="justify-content:flex-end"><button class="btn p" data-act="close">OK</button></div>`);
 openSheet(`<h2>Import old SMS</h2><div class="mute small" style="margin:6px 0 10px">Reads bank messages from your inbox and adds the ones that match an account. The message text is not saved or uploaded, only the amount, type, date and account.</div><div class="chips w">${[30,90,180,365].map(d=>`<button class="chip" data-act="doimport" data-v="${d}">Last ${d} days</button>`).join('')}</div>`)};
A.doimport=async v=>{closeSheet();await importSms(+v.v)};
A.autosms=async()=>{S.cfg.autoSms=S.cfg.autoSms?0:1;if(S.cfg.autoSms&&Native.isNative){if(!(await Native.smsRequest())){S.cfg.autoSms=0;toast('SMS permission was not given')}else if(!S.smsLast){S.smsLast=Date.now();LSset('fs_smsLast',S.smsLast)}}settingsSheet('app')};
A.biotog=()=>{LSset('fs_bio',LSget('fs_bio',1)?0:1);settingsSheet('app')};

/* ---------- usage + limits actions ---------- */
A.limits=()=>{window._lim={daily:S.limits.daily||0,apps:S.limits.apps.map(a=>({...a}))};drawLimits()};
A.limdel=v=>{keepLimits();window._lim.apps.splice(+v.i,1);drawLimits()};
A.limadd=()=>{keepLimits();const p=val('lapp'),m=parseInt(val('lmin'));if(!(m>0))return toast('Enter minutes');const a=seenApps().find(x=>x.pkg===p);window._lim.apps.push({pkg:p,n:a?a.n:p,m});drawLimits()};
A.savelim=()=>{keepLimits();const L=window._lim;S.limits={daily:L.daily,apps:L.apps.filter(a=>a.m>0)};Native.setLimits(S.limits);closeSheet();render();checkLimits(true)};
A.testnotif=()=>checkLimits(false);
A.usageperm=async()=>{await Native.usageSettings();toast('Turn on First Step, then come back')};
A.urefresh=async()=>{toast('Refreshing…');await refreshUsage([TODAY])};

/* ---------- challenge actions ---------- */
A.editch=()=>{window._ct=S.ch.items.map(i=>({...i}));drawCh()};
function drawCh(){openSheet(`<h2>Challenge</h2><label class="f" for="chn">Name</label><input class="in" id="chn" value="${esc(S.ch.name)}" maxlength="40"><div class="two" style="margin:0"><div><label class="f" for="cht">Total days</label><input class="in num" id="cht" inputmode="numeric" value="${S.ch.total}"></div><div><label class="f" for="chd">Start date</label><input class="in" type="date" id="chd" value="${S.ch.start}"></div></div>
 <label class="f">Daily tasks</label>${window._ct.map((t,i)=>`<div class="ord"><input class="in" id="ctn-${i}" value="${esc(t.n)}" maxlength="40" aria-label="Task ${i+1}"><button class="xs" data-act="chtdel" data-i="${i}" aria-label="Delete task" style="color:var(--bad)">${ico('x')}</button></div>`).join('')||'<div class="mute small">No tasks</div>'}
 <div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn g" data-act="close">Cancel</button><button class="btn p" data-act="savech">Save</button></div>`)}
function keepCh(){window._ct.forEach((t,i)=>{const e=$('#ctn-'+i);if(e)t.n=e.value.trim()||t.n})}
A.chtdel=v=>{keepCh();window._ct.splice(+v.i,1);drawCh()};
A.savech=()=>{keepCh();const c=S.ch,t=Math.max(7,Math.min(365,parseInt(val('cht'))||100));c.name=val('chn').trim()||c.name;c.total=t;c.start=val('chd')||c.start;
 const keep=new Set(window._ct.map(x=>x.id));c.items=window._ct;Object.keys(c.log).forEach(k=>{if(!keep.has(k.split(':')[1]))delete c.log[k]});c.sel=null;closeSheet();render()};

/* ---------- Hub (dock) actions ---------- */
A.launch=v=>{const a=S.apps.find(x=>x.id===v.id);if(!a)return;if(a.pkg&&Native.isNative)Native.launchApp(a.pkg).catch(()=>toast('Could not open '+a.n));else if(a.u)window.open(a.u,'_blank','noopener');else toast('This one opens on your phone')};
A.editdock=()=>{S.edit.dock=!S.edit.dock;render()};A.deldock=v=>{S.apps=S.apps.filter(a=>a.id!==v.id);render()};
A.adddock=()=>openSheet(`<h2>Add shortcut</h2>${Native.isNative?`<button class="btn p full" data-act="pickapp" style="margin-top:10px">Choose from installed apps</button><div class="mute small" style="margin:14px 0 0">Or add a web link</div>`:''}<label class="f" for="dn">Name</label><input class="in" id="dn" maxlength="20"><label class="f" for="du">Link</label><input class="in" id="du" placeholder="https://" inputmode="url"><label class="f">Colour</label><div class="themes" id="dcol">${PAL.slice(0,4).map((c,i)=>`<button class="${i?'':'on'}" style="background:${c}" data-act="dcol" data-v="${c}" aria-label="Colour ${i+1}"></button>`).join('')}</div><div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn g" data-act="close">Cancel</button><button class="btn p" data-act="savedock">Add</button></div>`);
A.dcol=v=>{$$('#dcol button').forEach(b=>b.classList.toggle('on',b.dataset.v===v.v))};
A.savedock=()=>{const n=val('dn').trim();if(!n)return toast('Enter a name');let u=val('du').trim();if(!u)return toast('Enter a link');if(!/^https?:/.test(u))u='https://'+u;S.apps.push({id:uid(),n,u,c:$('#dcol .on').dataset.v});closeSheet();render()};
function drawApps(){const q=($('#appq')?.value||'').toLowerCase();const l=(window._apps||[]).filter(a=>a.name.toLowerCase().includes(q));$('#applist').innerHTML=l.map(a=>`<button class="tx" data-act="pickpkg" data-pkg="${esc(a.pkg)}" data-n="${esc(a.name)}"><div class="ic">${esc(a.name[0]||'?')}</div><div class="t"><b>${esc(a.name)}</b></div></button>`).join('')||'<div class="mute small" style="padding:12px 0">No apps found</div>'}
A.pickapp=async()=>{openSheet(`<h2>Installed apps</h2><input class="in" id="appq" placeholder="Search" style="margin:10px 0"><div id="applist"><div class="mute small">Loading…</div></div>`);window._apps=await Native.listApps();drawApps()};
A.pickpkg=async v=>{const id=uid();S.apps.push({id,n:v.n,pkg:v.pkg,c:PAL[S.apps.length%4],icon:''});closeSheet();render();const png=await Native.appIcon(v.pkg);if(png){const a=S.apps.find(x=>x.id===id);if(a){a.icon=png;render();persist()}}};

/* ---------- Notes actions ---------- */
function drawNote(n){window._img=n?n.img:null;openSheet(`<h2>${n?'Edit note':'New note'}</h2><label class="f" for="nt">Title</label><input class="in" id="nt" maxlength="60" value="${esc(n?n.title:'')}"><label class="f" for="nb">Text</label><textarea class="in" id="nb" style="min-height:140px">${esc(n?n.text:'')}</textarea><label class="btn full" style="display:flex;justify-content:center;gap:8px;margin-top:12px;cursor:pointer">${ico('img')} ${n&&n.img?'Change image':'Add image'}<input type="file" id="nf" accept="image/*" hidden></label><div id="nprev">${n&&n.img?`<img src="${n.img}" alt="" style="width:100%;border-radius:12px;margin-top:10px;max-height:140px;object-fit:cover">`:''}</div><div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn g" data-act="close">Cancel</button><button class="btn p" data-act="savenote">Save</button></div>`)}
A.newnote=()=>{window._nid=null;drawNote(null)};
A.editnote=v=>{window._nid=v.id;drawNote(S.notes.find(n=>n.id===v.id))};
A.savenote=()=>{const t=val('nt').trim()||'Untitled';if(window._nid){const n=S.notes.find(x=>x.id===window._nid);Object.assign(n,{title:t,text:val('nb'),img:window._img})}else S.notes.unshift({id:uid(),title:t,text:val('nb'),img:window._img,ts:nice(TODAY)});closeSheet();render()};
A.delnote=v=>{S.notes=S.notes.filter(n=>n.id!==v.id);render()};
A.export=v=>{const n=S.notes.find(x=>x.id===v.id);S.expNote=n.id;window._fmt='pdf';drawExport(n)};
A.fmt=v=>{window._fmt=v.v;drawExport(S.notes.find(n=>n.id===S.expNote),val('exn'))};
A.doexport=async()=>{const n=S.notes.find(x=>x.id===S.expNote),nm=(val('exn').trim()||'note').replace(/[\\/:*?"<>|]/g,'_');closeSheet();toast('Creating file…');
 try{const f=await makeNoteFile(n,window._fmt==='pdf'?'pdf':'docx');const where=await Native.saveFile(`${nm}.${f.ext}`,f.b64,f.mime);toast(where==='share'?'Choose where to save it':`Saved ${nm}.${f.ext} · ${where}`)}catch(e){console.error(e);toast('Could not create the file')}};

/* ---------- backup, data, passcode ---------- */
A.backup=async()=>{const data={app:'first-step',v:1,at:new Date().toISOString()};DATA_KEYS.forEach(k=>data[k]=S[k]);const b64=btoa(unescape(encodeURIComponent(JSON.stringify(data)))),nm=`FirstStep-backup-${TODAY}.json`;
 try{const where=await Native.saveFile(nm,b64,'application/json');LSset('fs_lastBackup',nice(TODAY)+', '+timeStr());settingsSheet('app');toast(where==='share'?'Choose where to save it':`Saved ${nm}`)}catch{toast('Could not save the backup')}};
function restore(text){try{const d=JSON.parse(text);if(d.app!=='first-step')throw 0;DATA_KEYS.forEach(k=>{if(d[k]!==undefined)S[k]=isObj(d[k])&&isObj(DEF()[k])?merge(DEF()[k],d[k]):d[k]});fixAcc();applyTheme(false);persist();closeSheet();render();toast('Backup restored')}catch{toast('That is not a First Step backup')}}
A.wipe=()=>{$('#wipemsg').innerHTML='<b class="db">This erases everything on this device and in your cloud copy.</b><div class="row" style="margin-top:10px"><button class="btn sm d" data-act="wipe2">Yes, erase</button><button class="btn sm g" data-act="settings" data-p="app">Cancel</button></div>'};
A.wipe2=()=>{const d=DEF();DATA_KEYS.forEach(k=>{S[k]=d[k]});S.acc=null;applyTheme(false);persist();closeSheet();render();toast('All data erased')};
A.setpin=async()=>{const a=$('#pin0').value,b=$('#pin1').value;if(!/^\d{4}$/.test(b))return toast('New passcode needs exactly 4 digits');if(await hashPin(a)!==pinHash())return toast('Current passcode is wrong');localStorage.setItem('fs_pin',await hashPin(b));$('#pin0').value='';$('#pin1').value='';toast('Passcode changed')};
function loadDemo(){
 const a1=uid(),a2=uid(),o=n=>addDays(TODAY,n);
 S.accounts=[{id:a1,name:'IOB Bank',kw:'iob',bal:17.77,mode:'manual',src:'Sample data'},{id:a2,name:'Canara Bank',kw:'canara',bal:4210.55,mode:'message',src:'Sample data'}];
 const T=[[-27,'c',23300,'Salary','Employer'],[-27,'d',1800,'Food'],[-26,'c',1500,'Transfer'],[-26,'d',1800,'Recharge'],[-25,'d',1800,'Shopping'],[-24,'d',6500,'PG Rent','PG owner',1,1],[-24,'d',10500,'Transfer'],[-20,'d',72,'Snacks'],[-18,'d',210,'Transportation'],[-13,'d',50,''],[-7,'d',399,'Mobile Recharge','Airtel',1,0],[-2,'d',6500,'PG Rent','PG owner',1,0],[-1,'c',3000,'Transfer'],[-1,'d',140,'Food'],[-45,'d',29000,''],[-38,'d',24000,'']];
 S.tx=T.map(r=>({id:uid(),acc:a1,d:o(r[0]),t:r[1],a:r[2],p:r[3],who:r[4]||'',mand:!!r[5],paid:!!r[6],tm:'10:44 am',msg:''}));
 [[-5,'d',850,'Shopping'],[-2,'c',5000,'Savings'],[0,'d',260,'Food']].forEach(r=>S.tx.push({id:uid(),acc:a2,d:o(r[0]),t:r[1],a:r[2],p:r[3],who:'',mand:false,paid:false,tm:'09:12 am',msg:''}));
 S.lists=[{id:uid(),name:'Accessories',items:[{id:uid(),t:'Doc file',done:false},{id:uid(),t:'Shampoo',done:true},{id:uid(),t:'Hair brush',done:false}]}];
 S.notes=[{id:uid(),title:'Interview prep',text:'Revise OS scheduling, DBMS joins.\nPractice 3 aptitude sets.',img:null,ts:nice(o(-1))}];
 const items=['Wake up 5 AM','Workout','Read 20 pages','No sugar'].map(n=>({id:uid(),n})),r=rng(11),log={};
 for(let d=1;d<=33;d++){const wd=dt(addDays(o(-33),d-1)).getDay();items.forEach((it,i)=>{const p=.86-(d>14&&d<22?.4:0)-(wd===0||wd===6?.22:0)-i*.04-(d>28?.12:0),x=r();log[d+':'+it.id]=x<p?'done':x<p+.17?'part':x<p+.27?'regret':'none'})}
 S.ch={name:'100 Day Challenge',total:100,start:o(-33),items,log,sel:null};
 const APPS=[['Instagram','com.instagram.android',70],['YouTube','com.google.android.youtube',52],['WhatsApp','com.whatsapp',44],['Chrome','com.android.chrome',32],['Maps','com.google.android.apps.maps',12]];
 S.use={};for(let i=0;i<30;i++){const d=o(-i),q=rng(hash(d));S.use[d]=APPS.map(a=>({pkg:a[1],n:a[0],m:Math.round(a[2]*(.45+q()*1.1))}))}
 S.use[TODAY][0].m=83;S.limits={daily:240,apps:[{pkg:'com.instagram.android',n:'Instagram',m:60}]};
 S.apps=[{id:uid(),n:'WhatsApp',u:'https://web.whatsapp.com',c:'#25a860'},{id:uid(),n:'YouTube',u:'https://www.youtube.com',c:'#e23a3a'},{id:uid(),n:'Maps',u:'https://maps.google.com',c:'#3d7bff'}];
 S.acc=a1}
A.demo=()=>{loadDemo();closeSheet();persist();render();animateCounts();toast('Sample data loaded')};

/* ---------- Sync UI ---------- */
function syncUI(){const c=Sync.cfg(),ok=Sync.user;
 if(!c)return `<div class="card" style="margin:12px 0 0"><h3>Connect your cloud</h3><p class="mute small" style="margin:0 0 10px">Sync keeps this app and the web app in step. Create a free Supabase project (the README has the steps) and paste its URL and anon key.</p><label class="f" for="sburl">Project URL</label><input class="in" id="sburl" placeholder="https://xxxx.supabase.co" inputmode="url" autocapitalize="off"><label class="f" for="sbkey">Anon public key</label><input class="in" id="sbkey" placeholder="eyJ..." autocapitalize="off"><div class="row" style="margin-top:12px"><button class="btn p" data-act="sbsave">Save</button></div></div>`;
 if(!ok)return `<div class="card" style="margin:12px 0 0"><h3>Sign in</h3><label class="f" for="sbemail">Email</label><input class="in" id="sbemail" type="email" autocomplete="email" autocapitalize="off"><label class="f" for="sbpass">Password</label><input class="in" id="sbpass" type="password" autocomplete="current-password"><div class="row" style="margin-top:12px"><button class="btn p" data-act="sbin">Sign in</button><button class="btn" data-act="sbup">Create account</button></div><div id="sbmsg" class="small" style="margin-top:10px;min-height:18px"></div>${c.fromEnv?'':'<button class="btn sm g" data-act="sbclear">Change project</button>'}</div>`;
 return `<div class="card" style="margin:12px 0 0"><h3>Cloud sync</h3><div class="row sp"><span class="mute small">Signed in as</span><b class="small" style="overflow-wrap:anywhere">${esc(Sync.user.email)}</b></div><div class="row sp" style="margin-top:8px"><span class="mute small">Status</span><b class="small" id="sbst">${esc(Sync.status)}</b></div><div class="row" style="margin-top:12px"><button class="btn p sm" data-act="sbnow">Sync now</button><button class="btn sm d" data-act="sbout">Sign out</button></div></div><p class="mute small">Your passcode stays on each device. Notes with pictures are compressed before upload.</p>`}
const sbMsg=t=>{const e=$('#sbmsg');if(e)e.innerHTML=t};
A.sbsave=async()=>{const u=val('sburl').trim(),k=val('sbkey').trim();if(!/^https:\/\/.+/.test(u)||k.length<20)return toast('Enter the project URL and the anon key');Sync.setCfg(u,k);await Sync.init(getLocal);settingsSheet('sync')};
A.sbclear=()=>{Sync.clearCfg();settingsSheet('sync')};
async function afterAuth(){await Sync.start(getLocal);fixAcc();settingsSheet('sync');render()}
A.sbin=async()=>{sbMsg('Signing in…');const r=await Sync.signIn(val('sbemail').trim(),val('sbpass'));if(r.error)return sbMsg(`<span class="db">${esc(r.error)}</span>`);await afterAuth()};
A.sbup=async()=>{if(val('sbpass').length<6)return sbMsg('<span class="db">Use a password of at least 6 characters</span>');sbMsg('Creating account…');const r=await Sync.signUp(val('sbemail').trim(),val('sbpass'));if(r.error)return sbMsg(`<span class="db">${esc(r.error)}</span>`);if(r.confirm)return sbMsg('Check your email to confirm the account, then sign in.');await afterAuth()};
A.sbnow=async()=>{await Sync.start(getLocal);toast('Synced')};
A.sbout=async()=>{await Sync.signOut();settingsSheet('sync')};
function deviceUI(){const lb=LSget('fs_lastBackup','Never');
 return `<label class="f">Backup</label><div class="card" style="margin:0"><div class="row sp"><span class="mute small">Last backup file</span><b class="small">${esc(lb)}</b></div><div class="row wrap" style="margin-top:12px"><button class="btn p sm" data-act="backup">Back up now</button><label class="btn sm" style="cursor:pointer">Restore<input type="file" id="rfile" accept=".json,application/json" hidden></label></div><div class="mute small" style="margin-top:8px">One JSON file with all your data. Cloud sync keeps an online copy too.</div></div>
 ${Native.isNative?`<label class="f">On this phone</label><div class="card" style="margin:0"><div class="row sp"><div><b>Read bank SMS</b><div class="mute small">Adds new credits and debits when the app opens</div></div><button class="tog ${S.cfg.autoSms?'on':''}" data-act="autosms" aria-label="Read bank SMS"></button></div>${S._bio?`<div class="row sp" style="margin-top:14px"><b>Unlock with fingerprint</b><button class="tog ${LSget('fs_bio',1)?'on':''}" data-act="biotog" aria-label="Fingerprint unlock"></button></div>`:''}</div>`:''}
 <label class="f">Passcode</label><div class="card" style="margin:0"><label class="f" for="pin0" style="margin-top:0">Current</label><input class="in num" id="pin0" type="password" inputmode="numeric" maxlength="4" autocomplete="off"><label class="f" for="pin1">New (4 digits)</label><input class="in num" id="pin1" type="password" inputmode="numeric" maxlength="4" autocomplete="off"><div class="row" style="margin-top:12px"><button class="btn sm" data-act="setpin">Change passcode</button></div></div>
 <label class="f">Data</label><div class="card" style="margin:0"><div class="row wrap">${S.accounts.length?'':'<button class="btn sm" data-act="demo">Load sample data</button>'}<button class="btn sm d" data-act="wipe">Erase all data</button></div><div id="wipemsg" class="mute small" style="margin-top:8px">Erasing also clears your cloud copy when you are signed in.</div></div>`}

/* ---------- lock ---------- */
const lock=$('#lock');let buf='',phase='enter',first='',fails=0,lockedUntil=0;
const pinHash=()=>{try{return localStorage.getItem('fs_pin')}catch{return null}};
async function hashPin(p){const data=new TextEncoder().encode('first-step:'+p);if(window.crypto&&crypto.subtle){const d=await crypto.subtle.digest('SHA-256',data);return [...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,'0')).join('')}return 'x:'+p}
const setLabel=t=>{$('#dSm').textContent=t};
$('#fpBtn').innerHTML=ico('fp');$('#hk').innerHTML=ico('key');
$('#keys').innerHTML=['7','8','9','4','5','6','1','2','3','C','0','='].map(k=>`<button data-k="${k}" class="${k==='='?'eq':k==='C'?'cl':''}" aria-label="${k==='='?'Enter':k==='C'?'Clear':k}">${k}</button>`).join('');
function setMode(m){lock.dataset.mode=m;$('#hk').innerHTML=ico(m==='bio'?'key':'fp');$('#hl').textContent=m==='bio'?'SWIPE UP FOR PASSCODE':'USE FINGERPRINT';buf='';$('#dv').textContent=''}
function startLock(){phase=pinHash()?'enter':'create';first='';buf='';$('#dv').textContent='';
 setLabel(phase==='create'?'CREATE A PASSCODE':'PASSCODE');$('#lhint').textContent=phase==='create'?'Choose 4 digits. You use them each time you open the app.':'';
 const bio=Native.isNative&&phase==='enter'&&S._bio&&LSget('fs_bio',1);setMode(bio?'bio':'pin');$('#handle').style.display=bio?'':'none';$('#fpBtn').classList.remove('scan');if(bio)setTimeout(()=>A.scan(),700)}
function unlock(){lock.classList.add('gone');const pg=$('.page.cur',stack);pg.classList.add('in');setTimeout(()=>pg.classList.remove('in'),1500);$('#nav').classList.add('enter');animateCounts();setTimeout(()=>{lock.style.display='none'},800);afterUnlock()}
function afterUnlock(){fixAcc();render();
 if(!Native.isNative&&!Sync.user)setTimeout(()=>{if(!Sync.user)settingsSheet('sync')},1000);
 nativeBoot()}
async function nativeBoot(){if(!Native.isNative)return;await Native.askNotify();Native.setLimits(S.limits);
 refreshUsage(lastDays(30).filter(d=>d===TODAY||!S.use[d]));autoSms()}
function relock(){lock.style.display='';lock.classList.remove('gone');startLock()}
A.scan=async()=>{if(lock.dataset.mode!=='bio')return;const f=$('#fpBtn');if(await Native.bioAuth()){f.classList.add('scan');setTimeout(unlock,500)}else{setLabel('NOT RECOGNISED');setTimeout(()=>setLabel('PASSCODE'),1400)}};
A.mode=()=>{if($('#handle').style.display==='none')return;setMode(lock.dataset.mode==='bio'?'pin':'bio')};
function shake(msg,after){const d=$('.disp');d.classList.remove('shake');void d.offsetWidth;d.classList.add('shake');setLabel(msg);setTimeout(()=>setLabel(after||(phase==='create'?'CREATE A PASSCODE':phase==='confirm'?'CONFIRM PASSCODE':'PASSCODE')),1500);buf='';$('#dv').textContent=''}
async function submitPin(){
 if(Date.now()<lockedUntil)return shake('TRY AGAIN IN '+Math.ceil((lockedUntil-Date.now())/1000)+'s');
 if(buf.length<4)return shake('ENTER 4 DIGITS');
 if(phase==='create'){first=buf;buf='';phase='confirm';setLabel('CONFIRM PASSCODE');$('#dv').textContent='';return}
 if(phase==='confirm'){if(buf===first){try{localStorage.setItem('fs_pin',await hashPin(buf))}catch{}phase='enter';return unlock()}first='';phase='create';return shake('DID NOT MATCH','CREATE A PASSCODE')}
 if(await hashPin(buf)===pinHash()){fails=0;return unlock()}
 fails++;if(fails>=5){lockedUntil=Date.now()+30000;fails=0}shake('WRONG PASSCODE')}
$('#keys').addEventListener('click',e=>{const k=e.target.closest('button')?.dataset.k;if(!k)return;
 if(k==='C'){buf='';$('#dv').textContent=''}else if(k==='=')submitPin();else if(buf.length<4){buf+=k;$('#dv').textContent=buf}});
let y0=null;const hd=$('#handle');
hd.addEventListener('pointerdown',e=>{y0=e.clientY});
hd.addEventListener('pointerup',e=>{if(y0!==null)A.mode();y0=null;e.preventDefault()});
document.addEventListener('keydown',e=>{if(lock.classList.contains('gone')||lock.style.display==='none')return;if(lock.dataset.mode==='pin'){if(/^\d$/.test(e.key)&&buf.length<4){buf+=e.key;$('#dv').textContent=buf}else if(e.key==='Backspace'){buf=buf.slice(0,-1);$('#dv').textContent=buf}else if(e.key==='Enter')submitPin()}});
setTimeout(()=>{$('#splash').style.opacity=0;setTimeout(()=>$('#splash')?.remove(),800)},1500);

/* lock again after the app was away for a minute; refresh data when it comes back */
let hiddenAt=0;
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){hiddenAt=Date.now();persistNow();return}
 TODAY=ds(new Date());const unlocked=lock.style.display==='none';
 if(unlocked&&hiddenAt&&Date.now()-hiddenAt>60000)relock();
 if(unlocked){nativeBoot();if(Sync.user)Sync.pullAll(getLocal).catch(()=>{})}});
Native.onBack(()=>{if(sheet.classList.contains('on'))closeSheet();else if(lock.style.display!=='none'&&!lock.classList.contains('gone'))Native.exit();else if(S.tab!=='money')go('money');else Native.exit()});

/* ---------- boot ---------- */
stack.innerHTML='<section class="page cur"></section>';fixAcc();render();applyTheme(false);
Sync.cb.remote=applyRemote;
Sync.cb.status=t=>{const e=$('#sbst');if(e)e.textContent=t};
Sync.init(getLocal).catch(()=>Sync.set('Offline'));
(async()=>{S._bio=await Native.bioAvailable();startLock()})();
