// The smallest MP4 that plays everywhere: one silent H.264 track at a steady frame rate, its index before its pictures.
// `samples` are encoded pictures in order, [{ bytes, key }], and `avcC` is the encoder's own description of them.
const u16 = (...v) => v.flatMap(n => [n >> 8 & 255, n & 255]), u32 = (...v) => v.flatMap(n => [n >>> 24, n >> 16 & 255, n >> 8 & 255, n & 255]), ascii = s => [...s].map(c => c.charCodeAt(0));
const box = (type, ...parts) => { const body = parts.flat(); return [...u32(body.length + 8), ...ascii(type), ...body]; };
const MATRIX = u32(65536, 0, 0, 0, 65536, 0, 0, 0, 0x40000000), none = n => Array(n).fill(0);
export function mp4({ width, height, fps, samples, avcC }) {
  const count = samples.length, size = samples.reduce((n, s) => n + s.bytes.length, 0), long = Math.round(count / fps * 1000), keys = samples.flatMap((s, i) => s.key ? [i + 1] : []);
  const ftyp = box('ftyp', ascii('isom'), u32(512), ascii('isomiso2avc1mp41'));
  const moov = at => box('moov',
    box('mvhd', u32(0, 0, 0, 1000, long, 65536), u16(256, 0), none(8), MATRIX, none(24), u32(2)),
    box('trak', box('tkhd', u32(3, 0, 0, 1, 0, long), none(16), MATRIX, u32(width * 65536, height * 65536)),
      box('mdia', box('mdhd', u32(0, 0, 0, fps, count), u16(0x55c4, 0)), box('hdlr', u32(0, 0), ascii('vide'), none(12), ascii('Petal\0')),
        box('minf', box('vmhd', u32(1), none(8)), box('dinf', box('dref', u32(0, 1), box('url ', u32(1)))),
          box('stbl',
            box('stsd', u32(0, 1), box('avc1', none(6), u16(1), none(16), u16(width, height), u32(0x480000, 0x480000, 0), u16(1), none(32), u16(24, 65535), box('avcC', [...avcC]))),
            box('stts', u32(0, 1, count, 1)), box('stss', u32(0, keys.length, ...keys)), box('stsc', u32(0, 1, 1, count, 1)),
            box('stsz', u32(0, 0, count, ...samples.map(s => s.bytes.length))), box('stco', u32(0, 1, at)))))));
  return [new Uint8Array([...ftyp, ...moov(ftyp.length + moov(0).length + 8), ...u32(size + 8), ...ascii('mdat')]), ...samples.map(s => s.bytes)];
}
