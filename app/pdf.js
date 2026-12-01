// A minimal PDF: one JPEG (DCTDecode) image filling each page. No dependency; enough for a printable guide.
// pages: [{ jpeg: Uint8Array, width, height }] in pixels; the page is A4 portrait in points unless given.
export function jpegPdf(pages, { pageWidth = 595.28, pageHeight = 841.89 } = {}) {
  if (!pages.length) throw new Error('A PDF needs at least one page.');
  const enc = new TextEncoder(), chunks = [], offsets = [];
  let length = 0;
  const put = data => { const bytes = typeof data === 'string' ? enc.encode(data) : data; chunks.push(bytes); length += bytes.length; };
  const object = (n, body, stream) => {
    offsets[n] = length;
    put(`${n} 0 obj\n${body}\n`);
    if (stream) { put('stream\n'); put(stream); put('\nendstream\n'); }
    put('endobj\n');
  };
  put('%PDF-1.4\n'); put(new Uint8Array([37, 226, 227, 207, 211, 10]));  // "%âãÏÓ": marks the file as binary
  const W = pageWidth.toFixed(2), H = pageHeight.toFixed(2), kids = pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ');
  object(1, '<< /Type /Catalog /Pages 2 0 R >>');
  object(2, `<< /Type /Pages /Kids [${kids}] /Count ${pages.length} >>`);
  pages.forEach((p, i) => {
    const page = 3 + i * 3, image = page + 1, content = page + 2, draw = enc.encode(`q ${W} 0 0 ${H} 0 0 cm /Im0 Do Q`);
    object(page, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im0 ${image} 0 R >> >> /Contents ${content} 0 R >>`);
    object(image, `<< /Type /XObject /Subtype /Image /Width ${p.width} /Height ${p.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpeg.length} >>`, p.jpeg);
    object(content, `<< /Length ${draw.length} >>`, draw);
  });
  const size = 3 + pages.length * 3, xref = length;
  put(`xref\n0 ${size}\n0000000000 65535 f \n${offsets.slice(1).map(o => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}`);
  put(`trailer\n<< /Size ${size} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  const out = new Uint8Array(length);
  let at = 0;
  for (const c of chunks) { out.set(c, at); at += c.length; }
  return out;
}
