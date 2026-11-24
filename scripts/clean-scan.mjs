// Turns a phone photo of paper (sketches, notes) into a clean "scan":
// even white paper, dark readable pencil, no shadows.
//   node scripts/clean-scan.mjs <input> <output.jpg> [crop] [white]
//     crop:  left,top,width,height             (optional, "-" to skip)
//     white: x,y,w,h;x,y,w,h…  areas to paint white after cropping, e.g. a
//            corner of carpet or desk that got into the photo
// Put raw photos in images/raw/ and write the result to images/, then run
// `npm run images` as usual.
import sharp from 'sharp';

const [input, output, crop, white] = process.argv.slice(2);
if (!input || !output) {
  console.error('usage: node scripts/clean-scan.mjs <input> <output.jpg> [left,top,width,height|-] [x,y,w,h;…]');
  process.exit(1);
}

// One grey channel everywhere: sharp otherwise hands back 3-channel raw data
// after a resize, which would be misread as grey.
const grey = (s) => s.greyscale().extractChannel(0).raw().toBuffer({ resolveWithObject: true });

let img = sharp(input).rotate(); // respect phone orientation
if (crop && crop !== '-') {
  const [left, top, width, height] = crop.split(',').map(Number);
  img = img.extract({ left, top, width, height });
}
const { data: px, info: { width, height } } = await grey(img);
const raw1 = (data, w, h) => sharp(data, { raw: { width: w, height: h, channels: 1 } });

// Paper brightness without the ink, worked out on a ~600px copy so the result
// doesn't depend on photo size: a median filter wipes out thin strokes, then a
// wide blur keeps only the slow light falloff and shadows.
const small = await grey(raw1(px, width, height).resize({ width: Math.min(width, 600) }).median(9).blur(15));
const { data: bg } = await grey(raw1(small.data, small.info.width, small.info.height).resize(width, height, { fit: 'fill' }));

// Divide out the lighting, then push paper to white and pencil darker.
const LO = 0.45, HI = 0.9, GAMMA = 1.6;
const out = Buffer.alloc(px.length);
for (let i = 0; i < px.length; i++) {
  const flat = Math.min(1, px[i] / Math.max(1, bg[i]));
  const t = Math.min(1, Math.max(0, (flat - LO) / (HI - LO)));
  out[i] = Math.round(255 * t ** GAMMA);
}

for (const r of (white || '').split(';').filter(Boolean)) {
  const [x, y, w, h] = r.split(',').map(Number);
  for (let row = Math.max(0, y); row < Math.min(height, y + h); row++) {
    out.fill(255, row * width + Math.max(0, x), row * width + Math.min(width, x + w));
  }
}

await raw1(out, width, height).sharpen({ sigma: 0.6 }).jpeg({ quality: 92 }).toFile(output);
console.log(`${output}: ${width}×${height}`);
