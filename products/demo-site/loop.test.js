// Loop verification: run with `NODE_PATH=<dir-with-jsdom> node loop.test.js`
// Conversational booking on the polished tabbed UI: FAQ -> book it -> name ->
// phone -> slot -> shared record -> simulated owner confirm -> receipt + calendar.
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
  ok('book-it chip present', t('chips').includes('book it'));
  say('brake price?'); await wait(600);
  ok('deterministic FAQ reply', t('chat').includes('$250'));
  say('book it'); await wait(600);
  ok('bot asks name', t('chat').toLowerCase().includes("what's your name"));
  say('Alex Rivera'); await wait(600);
  ok('bot asks phone', t('chat').toLowerCase().includes('phone number'));
  say('555-0100'); await wait(600);
  ok('bot asks slot', t('chat').toLowerCase().includes('day/time'));
  say('Tue 10am'); await wait(600);
  const st = JSON.parse(localStorage.getItem('k10demo.v1'));
  ok('shared record written', st && st.reqs.length === 1);
  const id = st.reqs[0].id;
  ok('txn format', /^TXN-\d{4}-0001$/.test(id));
  ok('receipt shows pending first', t('receiptSlot').includes(id));
  await wait(2000); // simulated owner confirm
  const st2 = JSON.parse(localStorage.getItem('k10demo.v1'));
  ok('record confirmed in shared state', st2.reqs[0].status === 'confirmed');
  ok('chat shows owner confirmation', t('chat').includes('Owner confirmed!'));
  ok('receipt shows confirmed slot', t('receiptSlot').includes('Tue 10:30am') || t('receiptSlot').includes('Tue 10am'));
  ok('calendar lists booking', t('cal').includes(id) && t('cal').includes('Tue 10am'));
  document.getElementById('resetBtn').dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true }));
  await wait(300);
  ok('reset clears + calendar empty', t('cal').includes('No bookings yet'));
  const n = checks.filter(Boolean).length;
  console.log('\n' + n + '/' + checks.length + ' real-DOM checks passed');
  process.exit(n === checks.length ? 0 : 1);
})();
