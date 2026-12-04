// Builds PDF and Word files for a note. Returns { b64, ext, mime }.
const PW = 1240, PH = 1754, M = 100; // A4 at 150 dpi

const loadImg = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
const bytes = (dataUrl) => { const b = atob(dataUrl.split(',')[1]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };

async function notePdf(note) {
  const { jsPDF } = await import('jspdf');
  const pages = []; let cv, ctx, y;
  const newPage = () => {
    cv = document.createElement('canvas'); cv.width = PW; cv.height = PH; ctx = cv.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, PW, PH); ctx.fillStyle = '#111'; ctx.textBaseline = 'top'; y = M; pages.push(cv);
  };
  const font = (px, w = 400) => { ctx.font = `${w} ${px}px Inter, "Noto Sans Tamil", "Noto Sans", system-ui, sans-serif`; };
  const wrap = (text, maxW) => {
    const lines = [];
    for (const para of text.split('\n')) {
      if (!para.trim()) { lines.push(''); continue; }
      let line = '';
      for (const word of para.split(/(\s+)/)) {
        if (!word) continue;
        if (ctx.measureText(line + word).width <= maxW) { line += word; continue; }
        if (line.trim()) { lines.push(line.trimEnd()); line = ''; }
        const w = word.trimStart();
        if (ctx.measureText(w).width <= maxW) { line = w; continue; }
        for (const ch of Array.from(w)) {
          if (ctx.measureText(line + ch).width > maxW) { lines.push(line); line = ''; }
          line += ch;
        }
      }
      lines.push(line.trimEnd());
    }
    return lines;
  };
  newPage();
  font(54, 700);
  for (const l of wrap(note.title || 'Untitled', PW - 2 * M)) { ctx.fillText(l, M, y); y += 70; }
  font(26); ctx.fillStyle = '#777'; ctx.fillText(note.ts || '', M, y); y += 56; ctx.fillStyle = '#111';
  font(32);
  for (const l of wrap(note.text || '', PW - 2 * M)) {
    if (y > PH - M - 44) { newPage(); font(32); }
    ctx.fillText(l, M, y); y += 48;
  }
  if (note.img) {
    const im = await loadImg(note.img), w = PW - 2 * M, h = Math.min(im.height * w / im.width, PH - 2 * M);
    const ww = h === PH - 2 * M ? im.width * h / im.height : w;
    if (y + h > PH - M) newPage();
    ctx.drawImage(im, M, y + 10, ww, h);
  }
  const doc = new jsPDF({ unit: 'pt', format: 'a4', compress: true });
  pages.forEach((c, i) => { if (i) doc.addPage('a4'); doc.addImage(c.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 595.28, 841.89); });
  return doc.output('datauristring').split('base64,')[1];
}

async function noteDocx(note) {
  const { Document, Packer, Paragraph, TextRun, ImageRun, HeadingLevel } = await import('docx');
  const kids = [
    new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(note.title || 'Untitled')] }),
    new Paragraph({ children: [new TextRun({ text: note.ts || '', color: '777777', size: 18 })] }),
    ...String(note.text || '').split('\n').map((l) => new Paragraph({ children: [new TextRun(l)] })),
  ];
  if (note.img) {
    const im = await loadImg(note.img), w = 520, h = Math.round(im.height * w / im.width);
    kids.push(new Paragraph({ children: [new ImageRun({ type: 'jpg', data: bytes(note.img), transformation: { width: w, height: h } })] }));
  }
  return Packer.toBase64String(new Document({ sections: [{ children: kids }] }));
}

export async function makeNoteFile(note, fmt) {
  if (fmt === 'pdf') return { b64: await notePdf(note), ext: 'pdf', mime: 'application/pdf' };
  return { b64: await noteDocx(note), ext: 'docx', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' };
}
