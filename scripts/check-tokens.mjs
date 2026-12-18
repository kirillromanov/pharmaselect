import fs from "node:fs";

const tokens = fs.readFileSync("src/lib/tokens.ts", "utf8");
const css = fs.readFileSync("src/app/globals.css", "utf8").toLowerCase();
const config = fs.readFileSync("tailwind.config.ts", "utf8");

if (!config.includes("./src/lib/tokens")) {
  console.error("tailwind.config.ts must import src/lib/tokens.ts");
  process.exitCode = 1;
}

const hexes = [
  ...new Set(
    [...tokens.matchAll(/#([0-9A-Fa-f]{6})/g)].map((match) => match[0].toLowerCase()),
  ),
];

for (const hex of hexes) {
  if (!css.includes(hex)) {
    console.error(`Missing ${hex} from src/app/globals.css`);
    process.exitCode = 1;
  }
}

const palette = Object.fromEntries(
  [...tokens.matchAll(/(\w+):\s*"(#[0-9A-Fa-f]{6})"/g)].map((match) => [
    match[1],
    match[2],
  ]),
);

const pairs = [
  ["white on teal", palette.white, palette.teal, 4.5],
  ["navy on cloud", palette.navy, palette.cloud, 4.5],
  ["navy on mint", palette.navy, palette.mint, 4.5],
  ["navy on white", palette.navy, palette.white, 4.5],
  ["navy on amber", palette.navy, palette.amber, 4.5],
  ["navy on safety", palette.navy, palette.safety, 4.5],
  ["aqua on navy", palette.aqua, palette.navy, 4.5],
  ["cloud on navy", palette.cloud, palette.navy, 4.5],
  ["teal on white", palette.teal, palette.white, 4.5],
  ["inkSoft on cloud", palette.inkSoft, palette.cloud, 4.5],
  ["inkSoft on white", palette.inkSoft, palette.white, 4.5],
  ["inkSoft on mint", palette.inkSoft, palette.mint, 4.5],
];

for (const [name, foreground, background, minimum] of pairs) {
  const ratio = contrast(foreground, background);

  if (ratio < minimum) {
    console.error(`${name} contrast ${ratio} is below ${minimum}`);
    process.exitCode = 1;
  }
}

if (!process.exitCode) {
  console.log(`Checked ${hexes.length} colors and ${pairs.length} contrast pairs.`);
}

function contrast(a, b) {
  const lighter = Math.max(luminance(a), luminance(b));
  const darker = Math.min(luminance(a), luminance(b));
  return (lighter + 0.05) / (darker + 0.05);
}

function luminance(hex) {
  const value = Number.parseInt(hex.slice(1), 16);
  const channels = [(value >> 16) & 255, (value >> 8) & 255, value & 255].map(
    (channel) => {
      const scaled = channel / 255;
      return scaled <= 0.04045
        ? scaled / 12.92
        : ((scaled + 0.055) / 1.055) ** 2.4;
    },
  );

  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}
