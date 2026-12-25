// Loop verification: run with `NODE_PATH=<dir-with-jsdom> node loop.test.js`
// Calendar-aware flow on the polished tabbed UI:
// 1 success (suggested chip) 2 unavailable slot -> alternatives
// 3 duplicate prevention 4 reset clears. Receipt, owner SMS, calendar all
// read the same shared record. No browser needed.
const fs = require('fs');
const { JSDOM } = require('jsdom');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const dom = new JSDOM(html, { url: 'https://localhost/', runScripts: 'dangerously', pretendToBeVisual: true });
const { document, localStorage } = dom.window;
const t = (id) => document.getElementById(id).textContent;
const say = (txt) => { document.getElementById('in').value = txt; document.getElementById('sendBtn').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true })); };
const wait = (ms) => new Promise(r => setTimeout(r, ms));
const checks = [];
const ok = (name, cond) => { checks.push(!!cond); if (!cond) console.log('FAIL:', name); };
(async () => {
  await wait(300);
  ok('4 industry tabs', document.querySelectorAll('#tabs .tab').length === 4);
  ok('calendar grid renders 12 slots', document.querySelectorAll('#slotgrid .slotbtn').length === 12);
  // CASE 0: FAQ topic carries into the booking as the service
  say('brake price?'); await wait(600);
  // CASE 1: success via dynamic suggestion chip
  say('book it'); await wait(600);
  say('Alex Rivera'); await wait(600);
  say('555-0100'); await wait(600);
  ok('bot offers real open slots', document.querySelectorAll('#chips .chip.slot').length > 0);
  const pick = document.querySelector('#chips .chip.slot').textContent;
  say(pick); await wait(600);
  const st1 = JSON.parse(localStorage.getItem('k10demo.v1'));
  ok('record stored', st1.reqs.length === 1);
  const id1 = st1.reqs[0].id;
  await wait(1800);
  const st2 = JSON.parse(localStorage.getItem('k10demo.v1'));
  ok('confirmed in shared state', st2.reqs[0].status === 'confirmed');
  ok('calendar cell now taken', st2.cal[Object.keys(st2.cal)[0]][pick] !== null);
  ok('chat confirms', t('chat').includes('Owner confirmed!'));
  ok('receipt shows txn+slot', t('receiptSlot').includes(id1) && t('receiptSlot').includes(pick));
  ok('calendar lists booking', t('cal').includes(id1));
  ok('owner SMS has name+service+time+id', t('ownerFeed').includes('Alex Rivera') && t('ownerFeed').includes(id1) && t('ownerFeed').includes(pick) && t('ownerFeed').includes('auto service'));
  ok('topic carried as service, not general visit', st2.reqs[0].service === 'auto service');
  ok('suggestion chips restored after booking', t('chips').includes('book it') && !t('chips').includes(pick));
  // CASE 2+3: taken slot (seeded occupied) -> alternatives; then duplicate
  const k = Object.keys(st2.cal)[0];
  const taken = Object.keys(st2.cal[k]).find(s => st2.cal[k][s] && !st2.cal[k][s].startsWith('HOLD'));
  ok('seeded taken slot exists', !!taken);
  say('book it'); await wait(600);
  say('Sam Lee'); await wait(600);
  say('555-0200'); await wait(600);
  say(taken); await wait(600);
  ok('taken slot gracefully declined', t('chat').toLowerCase().includes('just taken'));
  ok('alternatives offered', document.querySelectorAll('#chips .chip.slot').length > 0);
  const st3 = JSON.parse(localStorage.getItem('k10demo.v1'));
  ok('duplicate prevented (still 1 booking)', st3.reqs.filter(r => r.status === 'confirmed').length === 1);
  // CASE 4: reset
  document.getElementById('resetBtn').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true }));
  await wait(400);
  const st4 = JSON.parse(localStorage.getItem('k10demo.v1'));
  ok('reset clears bookings + notes', st4.reqs.length === 0 && st4.notes.length === 0);
  ok('calendar empty message', t('cal').includes('No bookings yet'));
  const n = checks.filter(Boolean).length;
  console.log('\n' + n + '/' + checks.length + ' real-DOM checks passed');
  process.exit(n === checks.length ? 0 : 1);
})();
