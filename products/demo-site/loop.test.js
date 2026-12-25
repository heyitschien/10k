// Loop verification: run with `NODE_PATH=<dir-with-jsdom> node loop.test.js`
// Exercises the real index.html DOM: FAQ, submit→shared state, owner approve,
// confirmation back in chat, calendar, decline path, reset. No browser needed.
const fs = require('fs');
const { JSDOM } = require('jsdom');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const dom = new JSDOM(html, { url: 'https://localhost/', runScripts: 'dangerously', pretendToBeVisual: true });
const { document, localStorage } = dom.window;
const t = (id) => document.getElementById(id).textContent;
const click = (el) => el.dispatchEvent(new dom.window.MouseEvent('click', { bubbles: true }));
const checks = [];
const ok = (name, cond) => { checks.push([name, !!cond]); if (!cond) console.log('FAIL:', name); };
// 1. industry tabs preserved + deterministic FAQ
ok('4 industry tabs', document.querySelectorAll('#tabs .tab').length === 4);
t('in'); document.getElementById('in').value = 'brake price?';
click(document.getElementById('sendBtn'));
setTimeout(() => {
  ok('deterministic FAQ reply mentions brake', t('chat').includes('$250'));
  // 2. customer submit writes shared state
  document.getElementById('fName').value = 'Alex Rivera';
  document.getElementById('fPhone').value = '555-0100';
  document.getElementById('fService').value = 'brake inspection';
  document.getElementById('fSlot').value = 'Tue 10am';
  click(document.getElementById('reqBtn'));
  const st = JSON.parse(localStorage.getItem('k10demo.v1'));
  ok('shared state has 1 request', st.reqs.length === 1);
  const id = st.reqs[0].id;
  ok('txn id format', /^TXN-\d{4}-0001$/.test(id));
  ok('status requested', st.reqs[0].status === 'requested');
  ok('timestamps present', !!st.reqs[0].created && !!st.reqs[0].updated);
  ok('customer view shows txn', t('myReq').includes(id));
  // 3. owner dashboard sees it live
  click(document.getElementById('vOwner'));
  ok('owner list shows txn + requested', t('reqList').includes(id) && t('reqList').includes('requested'));
  // 4. approve with slot
  document.querySelector('input[id^="slot-"]').value = 'Tue 10:30am';
  const approveBtns = [...document.querySelectorAll('#reqList button')];
  click(approveBtns.find(b => b.textContent.includes('Approve')));
  const st2 = JSON.parse(localStorage.getItem('k10demo.v1'));
  ok('status confirmed in shared state', st2.reqs[0].status === 'confirmed');
  ok('confirmed slot stored', st2.reqs[0].confirmedSlot === 'Tue 10:30am');
  // 5. confirmation back in customer view + calendar
  click(document.getElementById('vCustomer'));
  ok('chat shows confirmation', t('chat').includes('Confirmed!') && t('chat').includes(id));
  ok('calendar shows txn + slot', t('cal').includes(id) && t('cal').includes('Tue 10:30am'));
  // 6. decline path keeps calendar intact
  document.getElementById('fName').value = 'Sam Lee';
  document.getElementById('fSlot').value = 'Wed 2pm';
  click(document.getElementById('reqBtn'));
  click(document.getElementById('vOwner'));
  const allBtns = [...document.querySelectorAll('#reqList button')];
  click(allBtns.filter(b => b.textContent.includes('Decline'))[0]);
  const st3 = JSON.parse(localStorage.getItem('k10demo.v1'));
  ok('second request declined', st3.reqs[1].status === 'declined');
  click(document.getElementById('vCustomer'));
  ok('calendar still 1 entry', (t('cal').match(/TXN-/g) || []).length === 1);
  // 7. reset clears
  click(document.getElementById('vOwner'));
  click(document.getElementById('resetBtn'));
  ok('reset clears state', JSON.parse(localStorage.getItem('k10demo.v1') || '{"reqs":[]}').reqs.length === 0);
  const failed = checks.filter(c => !c[1]);
  console.log(`\n${checks.length - failed.length}/${checks.length} real-DOM checks passed`);
  process.exit(failed.length ? 1 : 0);
}, 600);
