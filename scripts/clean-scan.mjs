// Turns a phone photo of paper (sketches, notes) into a clean "scan":
// even white paper, dark readable pencil, no shadows.
//   node scripts/clean-scan.mjs <input> <output.jpg> [left,top,width,height]
// Put raw photos in images/raw/ and write the result to images/, then run
// `npm run images` as usual.
import sharp from 'sharp';

const [input, output, crop] = process.argv.slice(2);
if (!input || !output) {
  console.error('usage: node scripts/clean-scan.mjs <input> <output.jpg> [left,top,width,height]');
  process.exit(1);
}

let img = sharp(input).rotate(); // respect phone orientation
if (crop) {
  const [left, top, width, height] = crop.split(',').map(Number);
  img = img.extract({ left, top, width, height });
}
const gray = await img.greyscale().raw().toBuffer({ resolveWithObject: true });
const { width, height } = gray.info;
const px = gray.data;

// Paper brightness without the ink: a median filter wipes out thin strokes,
// then a wide blur keeps only the slow light falloff and shadows.
const bg = await sharp(px, { raw: { width, height, channels: 1 } })
  .median(9)
  .blur(Math.max(8, width / 40))
  .raw()
  .toBuffer();

// Divide out the lighting, then push paper to white and pencil darker.
const LO = 0.45, HI = 0.9, GAMMA = 1.6;
const out = Buffer.alloc(px.length);
for (let i = 0; i < px.length; i++) {
  const flat = Math.min(1, px[i] / Math.max(1, bg[i]));
  const t = Math.min(1, Math.max(0, (flat - LO) / (HI - LO)));
  out[i] = Math.round(255 * t ** GAMMA);
}

await sharp(out, { raw: { width, height, channels: 1 } })
  .sharpen({ sigma: 0.6 })
  .jpeg({ quality: 92 })
  .toFile(output);
console.log(`${output}: ${width}×${height}`);
