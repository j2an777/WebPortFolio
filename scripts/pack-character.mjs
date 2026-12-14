// Blender exports 33 poses at 24 fps. The last pose matches the first.
import sharp from "sharp";
const width = 192, height = 240, count = 33;
const frames = await Promise.all(Array.from({ length: count }, async (_, i) => ({
  input: await sharp(`output/wave-${String(i + 1).padStart(4, "0")}.png`)
    .resize(width, height).png().toBuffer(),
  left: i * width,
  top: 0,
})));
await sharp({ create: { width: width * count, height, channels: 4, background: "#00000000" } })
  .composite(frames)
  .webp({ quality: 84, effort: 5 })
  .toFile("public/j2an-wave.webp");
