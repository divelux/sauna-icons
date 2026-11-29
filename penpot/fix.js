const log = (...a) => console.log('[DVX]', ...a);
try {
  const page = penpot.currentPage;
  let n = 0;
  for (const name of ['Line icons', 'Filled icons']) {
    const b = page.findShapes({ name }).find(s => s.type === 'board');
    if (!b) { log('no board', name); continue; }
    for (const ch of b.children) {
      if (ch.type === 'text' && String(ch.fontSize) === '11') { ch.align = 'center'; n++; }
    }
    b.resize(b.width, 560);
  }
  log('fixed', n);
} catch (e) { log('ERROR', String(e)); }
penpot.closePlugin && penpot.closePlugin();
