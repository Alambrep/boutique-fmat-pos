// Usage: node tools/prototype/shots-v3.js $PWD/design/prototype/v3/index.html $PWD/design/prototype/v3/screens
// Screenshots of every v3 screen at 360 x 640 in its sample state, and a check of touch targets (48 px).
const { chromium } = require('playwright');
const url = 'file://' + process.argv[2], out = process.argv[3];
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 360, height: 640 } });
  await p.goto(url);
  const ids = ['SCR-01','SCR-02','SCR-03','SCR-04','SCR-05','SCR-06','SCR-07','SCR-08','SCR-09','SCR-10','SCR-11','SCR-12','SCR-15','SCR-16','SCR-17'];
  let small = [];
  for (const id of ids) { await p.evaluate(i => window.demo(i), id); await p.waitForTimeout(450);
    small.push(...await p.evaluate(() => [...document.querySelectorAll('section.on button, section.on select, section.on input, #nav.on button')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height && r.height < 48; }).map(e => e.textContent.trim().slice(0,25) || e.outerHTML.slice(0,40))));
    await p.screenshot({ path: `${out}/${id}.png` }); }
  console.log('below 48px:', [...new Set(small)].join(' | ') || 'none');
  await b.close();
})();
