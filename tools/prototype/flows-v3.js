// Usage (from the repository root, Node.js with Playwright installed):
//   node tools/prototype/flows-v3.js $PWD/design/prototype/v3/index.html
// End-to-end checks of prototype v3: the key flows clicked as a participant would; prints PASS/FAIL per assertion.
const { chromium } = require('playwright');
const url = 'file://' + process.argv[2];
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 360, height: 640 } }); p.setDefaultTimeout(6000);
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
  const txt = async s => (await p.textContent(s)) || '';
  await p.goto(url + '?f');
  await p.click('button:visible:has-text("Entrar")'); ok(await p.isVisible('#f-user .msg'), 'empty sign-in shows message');
  await p.fill('#in-user', 'luis'); await p.fill('#in-pass', 'x'); await p.click('button:visible:has-text("Entrar")');
  ok(await p.isVisible('#SCR-02.on'), 'store attendant starts on Vender');
  ok((await p.locator('#nav button').count()) === 3, 'attendant nav: Vender, Por cobrar, Corte');
  ok((await p.locator('#grid .card').count()) === 33, '33 catalog products shown');
  ok((await txt('#SCR-02 .sub')).includes('Ciencias Sociales'), 'branch shown in top bar');
  // TA-1 like: one-item cash sale with no size
  let taps = 0; const tap = async s => { taps++; await p.click(s); };
  await tap('#SCR-02 [data-g="pin-uady"]'); await tap('#cartbar button:has-text("Cobrar")'); await tap('button:visible:has-text("Efectivo")'); await tap('button:visible:has-text("Pago exacto")'); await tap('button:visible:has-text("Confirmar venta")');
  ok(await p.isVisible('#SCR-09.on'), 'cash sale saved'); ok(taps <= 5, `one-item cash sale in ${taps} taps (NFR-03)`);
  await p.click('button:visible:has-text("Nueva venta")');
  // category filter
  await p.click('.cats button:has-text("Tenis")'); ok((await p.locator('#grid .card').count()) === 2, 'category filter: Tenis shows 2');
  await p.click('.cats button:has-text("Todo")');
  // size sheet
  await p.click('#SCR-02 [data-g="jag-azul"]'); ok(await p.isVisible('#SCR-03.on'), 'size sheet opens');
  ok((await p.locator('#SCR-03 .opt').count()) === 6, 'six sizes XS-2XL');
  await p.click('#SCR-03 .opt:has-text("M")'); ok((await txt('#cartbar')).includes('$350'), 'size M added at $350');
  // out of stock
  await p.click('#SCR-02 [data-g="short-uady"]'); await p.click('#SCR-03 .opt:has-text("XL")'); ok(await p.isVisible('#SCR-08.on'), 'out-of-stock dialog for Short UADY XL');
  await p.click('#SCR-08 button:has-text("Cancelar")');
  // Interuady
  await p.click('#cartbar button:has-text("Cobrar")'); await p.click('button:visible:has-text("Interuady")');
  ok((await txt('#iu-count')).includes('2 de 2'), 'counter: 2 of 2 data missing');
  ok(!(await p.isVisible('#in-cp')), 'no C.P. field (CR-25)');
  await p.click('#b-iu', {force: true}); ok(await p.isVisible('#f-unit .msg'), 'missing unit highlighted');
  await p.selectOption('#in-unit', 'Rectoría'); await p.fill('#in-req', 'Persona de prueba');
  ok((await txt('#iu-count')).includes('completos'), 'data complete'); await p.click('#b-iu');
  ok((await txt('#SCR-09')).includes('N-0004'), 'Interuady note N-0004 created');
  await p.click('button:visible:has-text("Nueva venta")');
  // card with rejection then approval
  await p.click('#fac > button'); await p.selectOption('[data-fac="terminal"]', 'reject-once'); await p.click('#fac > button');
  await p.click('#SCR-02 [data-g="jag-azul"]'); await p.click('#SCR-03 .opt:has-text("L")'); await p.click('#cartbar button:has-text("Cobrar")'); await p.click('button:visible:has-text("Tarjeta")');
  ok((await txt('#SCR-06')).includes('Esperando la terminal'), 'card: amount sent, waiting');
  await p.waitForSelector('#SCR-06 .warn', {timeout: 5000}); ok((await txt('#SCR-06')).includes('rechazó'), 'card: rejection shown, sale not saved');
  await p.click('button:visible:has-text("Intentar de nuevo")');
  await p.waitForSelector('#SCR-09.on', {timeout: 5000}); ok((await txt('#SCR-09')).includes('aprobado en la terminal'), 'card: approved on retry, sale saved');
  await p.click('button:visible:has-text("Nueva venta")');
  // accounts receivable as attendant
  await p.click('#nav button:has-text("Por cobrar")'); await p.click('.rowbtn:has-text("N-0004")');
  ok((await txt('#SCR-16')).includes('solo los puede ver el administrador'), 'attendant cannot see requester (FR-26)');
  await p.click('button:visible:has-text("Cuentas por cobrar")');
  // cash-up
  await p.click('#nav button:has-text("Corte")'); ok(await p.isVisible('#SCR-17.on'), 'cash-up screen');
  await p.click('button:visible:has-text("Cerrar turno")'); ok(await p.isVisible('#f-counted .msg'), 'counted cash required');
  await p.fill('#in-counted', '600'); ok((await txt('#diff')).length > 0, 'difference shown');
  await p.click('button:visible:has-text("Cerrar turno")'); await p.click('#dlg button:has-text("Cerrar turno")');
  ok(await p.isVisible('#SCR-01.on'), 'shift closed, back to sign-in');
  // admin
  await p.fill('#in-user', 'daniela'); await p.fill('#in-pass', 'x'); await p.click('button:visible:has-text("Entrar")');
  ok(await p.isVisible('#SCR-12.on'), 'administrator starts on Inventario');
  ok((await txt('#SCR-12 thead')).includes('Total'), 'general inventory with per-branch columns');
  await p.fill('#in-invq', 'pin'); ok((await p.locator('#SCR-12 tbody tr').count()) === 2, 'inventory search by product');
  await p.click('.seg button:has-text("C. Sociales")'); ok((await txt('#SCR-12')).includes('Campus de Ciencias Sociales'), 'branch view');
  await p.click('#nav button:has-text("Por cobrar")'); await p.click('.seg button:has-text("Pendientes")');
  await p.click('.rowbtn:has-text("N-0004")'); ok((await txt('#SCR-16')).includes('Persona de prueba'), 'admin sees requester');
  await p.click('button:visible:has-text("Marcar como pagada")'); ok(await p.isVisible('#f-rc .msg'), 'receipt required');
  await p.fill('#in-rc', 'R-123'); await p.click('button:visible:has-text("Marcar como pagada")'); ok((await txt('#SCR-16')).includes('Pagada'), 'note marked as paid (FR-41)');
  // touch targets
  const small = await p.evaluate(() => [...document.querySelectorAll('button,select,input')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height && (r.height < 44); }).map(e => e.outerHTML.slice(0, 60)));
  ok(small.length === 0, 'no visible control under 44 px ' + small.join(' | '));
  ok(errs.length === 0, 'no console errors ' + errs.join(' | '));
  await b.close();
})();
