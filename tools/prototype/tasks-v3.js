// Usage: node tools/prototype/tasks-v3.js $PWD/design/prototype/v3/index.html
// Walks the optimal path of each delivery 3 test task (protocol §4) on the participants' link (#prueba)
// and checks its success criterion. Prints PASS/FAIL per check.
const { chromium } = require('playwright');
const url = 'file://' + process.argv[2] + '#prueba';
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 360, height: 640 } }); p.setDefaultTimeout(6000);
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
  const txt = async s => (await p.textContent(s)) || '';
  await p.goto(url);
  await p.fill('#in-user', 'luis'); await p.fill('#in-pass', '1234'); await p.click('button:visible:has-text("Entrar")');
  // TA-1: one Pin UADY, paid with a $200 bill
  let taps = 0; const tap = async s => { taps++; await p.click(s); };
  await tap('[data-g="pin-uady"]'); await tap('#cartbar button:has-text("Cobrar")'); await tap('button:visible:has-text("Efectivo")'); await tap('.quick button:has-text("$200")');
  ok((await txt('#change')) === '$100', 'TA-1 change $100 shown');
  await tap('button:visible:has-text("Confirmar venta")');
  ok((await txt('#SCR-09')).includes('$100 · Efectivo'), 'TA-1 sale saved: $100, cash'); ok(taps === 5, `TA-1 optimal path ${taps} taps`);
  await p.click('button:visible:has-text("Nueva venta")');
  // TA-2: 3 × Playera Jaguar Azul M, Interuady, Facultad de Ingeniería, Ing. Raúl Pech
  await p.click('[data-g="jag-azul"]'); await p.click('#SCR-03 .opt:has-text("M")'); await p.click('#cartbar button:has-text("Cobrar")');
  await p.click('[data-act="inc"]'); await p.click('[data-act="inc"]'); await p.click('button:visible:has-text("Interuady")');
  await p.selectOption('#in-unit', 'Facultad de Ingeniería'); await p.fill('#in-req', 'Ing. Raúl Pech'); await p.click('#b-iu');
  ok((await txt('#SCR-09')).includes('$1,050 · Interuady') && (await txt('#SCR-09')).includes('N-0004'), 'TA-2 sale saved: $1,050, Interuady, note N-0004');
  await p.click('button:visible:has-text("Nueva venta")');
  // TA-3: Short Jaguar Negro L + Mochila Jaguar; remove the backpack; card rejected once, then approved
  await p.click('[data-g="short-negro"]'); await p.click('#SCR-03 .opt:has-text("L")'); await p.click('[data-g="mochila"]');
  await p.click('#cartbar button:has-text("Cobrar")');
  await p.click('.line:has-text("Mochila") button:has-text("Quitar")'); await p.click('#dlg button:has-text("Quitar")');
  await p.click('button:visible:has-text("Tarjeta")');
  await p.waitForSelector('#SCR-06 .warn', { timeout: 5000 }); ok((await txt('#SCR-06')).includes('rechazó'), 'TA-3 first attempt rejected (test link)');
  await p.click('button:visible:has-text("Intentar de nuevo")'); await p.waitForSelector('#SCR-09.on', { timeout: 5000 });
  ok((await txt('#SCR-09')).includes('$280 · Tarjeta (aprobado en la terminal)'), 'TA-3 sale saved: only the short, $280, card approved');
  ok(errs.length === 0, 'no page errors ' + errs.join(' | '));
  await b.close();
})();
