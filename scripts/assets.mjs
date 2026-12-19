import sharp from "sharp";
import { mkdirSync, readdirSync, copyFileSync, writeFileSync } from "node:fs";
const dir = "private/panay-assets",
  out = "public/media";
mkdirSync(out, { recursive: true });
for (const file of readdirSync(dir + "/web")) {
  const stem = file.split(".")[0],
    hero = stem === "bahce-ana";
  const source = sharp(dir + "/masters/" + stem + ".png");
  const { width, height } = await source.metadata();
  const web = await sharp(dir + "/web/" + file).metadata();
  console.log(stem, width, height, web.width, web.height);
  if (width !== web.width || height !== web.height) throw Error(file);
  copyFileSync(dir + "/web/" + file, out + "/" + file);
  for (const w of hero ? [768, 1280] : [480, 768]) {
    await source
      .clone()
      .resize(w)
      .webp({ quality: 76, effort: 5 })
      .toFile(out + "/" + stem + "-" + w + ".webp");
  }
  if (hero) {
    await source
      .clone()
      .resize(768, 680, { position: "right" })
      .webp({ quality: 76 })
      .toFile(out + "/mobile.webp");
    const logo = await sharp(dir + "/panay-logo.jpeg")
      .trim({ threshold: 32 })
      .resize({ height: 354 })
      .extend({ top: 68, bottom: 88, left: 70, right: 70, background: "#fff" })
      .png()
      .toBuffer();
    const mask = Buffer.from(
      '<svg width="510" height="510"><circle cx="255" cy="255" r="255" fill="white"/></svg>',
    );
    const badge = await sharp(logo)
      .resize(510, 510, { fit: "contain", background: "#fff" })
      .composite([{ input: mask, blend: "dest-in" }])
      .png()
      .toBuffer();
    await source
      .clone()
      .resize(1200, 630)
      .composite([{ input: badge }])
      .jpeg({ quality: 78, mozjpeg: true })
      .toFile(out + "/panay-peyzaj.jpg");
  }
}
const mark = sharp(dir + "/panay-amblem.png");
const alpha = await mark.clone().extractChannel("alpha").png().toBuffer();
for (const [name, background] of [
  ["mark", "#073829"],
  ["light", "#faf6ec"],
]) {
  const rgb = sharp({
    create: { width: 1254, height: 1254, channels: 3, background },
  });
  const logo = await rgb.joinChannel(alpha).png().toBuffer();
  await sharp(logo)
    .trim()
    .resize({ height: 156 })
    .png({ palette: true })
    .toFile(out + "/" + name + ".png");
}
const frames = [];
let offset = 54;
const header = Buffer.alloc(offset);
header[2] = 1;
header[4] = 3;
for (const size of [16, 32, 48, 180, 192, 512]) {
  const icon = mark
    .clone()
    .extract({ left: 185, top: 45, width: 880, height: 880 })
    .flatten({ background: "#faf6ec" })
    .resize(size)
    .sharpen()
    .ensureAlpha()
    .png();
  if (size > 48)
    await icon.toFile(
      "app/" + (size === 180 ? "apple-icon" : "icon" + size) + ".png",
    );
  else {
    const data = await icon.toBuffer(),
      i = 6 + frames.length * 16;
    header[i] = header[i + 1] = size;
    header[i + 4] = 1;
    header[i + 6] = 32;
    header.writeUInt32LE(data.length, i + 8);
    header.writeUInt32LE(offset, i + 12);
    offset += data.length;
    frames.push(data);
  }
}
writeFileSync("app/favicon.ico", Buffer.concat([header, ...frames]));
