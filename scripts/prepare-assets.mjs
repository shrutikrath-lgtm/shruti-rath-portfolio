import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SOURCE_ROOT = "C:\\Shruti-portfolio";
const TARGET_ROOT = path.resolve(process.cwd(), "public", "portfolio");

const ASSET_MAP = [
  // Real Estate
  {
    src: path.join(SOURCE_ROOT, "real estate", "VASUDHAA POST.jpg.jpeg"),
    dest: path.join(TARGET_ROOT, "real-estate", "vasudha-homes-launch.jpg"),
    id: "re-vasudha-launch",
  },
  {
    src: path.join(SOURCE_ROOT, "real estate", "vasudhaa.png"),
    dest: path.join(TARGET_ROOT, "real-estate", "vasudha-homes-properties.png"),
    id: "re-vasudha-properties",
  },
  {
    src: path.join(SOURCE_ROOT, "real estate", "VASUDHA_ post.jpg.jpeg"),
    dest: path.join(TARGET_ROOT, "real-estate", "vasudha-homes-investment.jpg"),
    id: "re-vasudha-investment",
  },
  // Interior Design — Carousel 1 (exactly 5 slides in exact order)
  {
    src: path.join(SOURCE_ROOT, "interior design", "Carousel 1", "slide 1 (4).png"),
    dest: path.join(TARGET_ROOT, "interior-design", "carousel-1", "slide-01.png"),
    id: "id-c1-01",
  },
  {
    src: path.join(SOURCE_ROOT, "interior design", "Carousel 1", "slide 2 (3).png"),
    dest: path.join(TARGET_ROOT, "interior design", "carousel-1", "slide-02.png").replace("interior design", "interior-design"),
    id: "id-c1-02",
  },
  {
    src: path.join(SOURCE_ROOT, "interior design", "Carousel 1", "slide 3 (3).png"),
    dest: path.join(TARGET_ROOT, "interior-design", "carousel-1", "slide-03.png"),
    id: "id-c1-03",
  },
  {
    src: path.join(SOURCE_ROOT, "interior design", "Carousel 1", "slide 4 (3).png"),
    dest: path.join(TARGET_ROOT, "interior-design", "carousel-1", "slide-04.png"),
    id: "id-c1-04",
  },
  {
    src: path.join(SOURCE_ROOT, "interior design", "Carousel 1", "slide 5 (4).png"),
    dest: path.join(TARGET_ROOT, "interior-design", "carousel-1", "slide-05.png"),
    id: "id-c1-05",
  },
  // Interior Design — Carousel 2 (5 slides in exact order)
  {
    src: path.join(SOURCE_ROOT, "interior design", "Carousel 2", "slide1 (1).png"),
    dest: path.join(TARGET_ROOT, "interior-design", "carousel-2", "slide-01.png"),
    id: "id-c2-01",
  },
  {
    src: path.join(SOURCE_ROOT, "interior design", "Carousel 2", "slide2 (1).png"),
    dest: path.join(TARGET_ROOT, "interior-design", "carousel-2", "slide-02.png"),
    id: "id-c2-02",
  },
  {
    src: path.join(SOURCE_ROOT, "interior design", "Carousel 2", "slide3 (1).png"),
    dest: path.join(TARGET_ROOT, "interior-design", "carousel-2", "slide-03.png"),
    id: "id-c2-03",
  },
  {
    src: path.join(SOURCE_ROOT, "interior design", "Carousel 2", "slide4 (1).png"),
    dest: path.join(TARGET_ROOT, "interior-design", "carousel-2", "slide-04.png"),
    id: "id-c2-04",
  },
  {
    src: path.join(SOURCE_ROOT, "interior design", "Carousel 2", "slide5 (1).png"),
    dest: path.join(TARGET_ROOT, "interior-design", "carousel-2", "slide-05.png"),
    id: "id-c2-05",
  },
  // Brand Identity
  {
    src: path.join(SOURCE_ROOT, "brand identity", "gjchowk-1795956871187--13-1b322739-359-0.jpeg"),
    dest: path.join(TARGET_ROOT, "brand-identity", "gj-chowk-taste-of-gujarat.jpg"),
    id: "bi-gjchowk-1",
  },
  {
    src: path.join(SOURCE_ROOT, "brand identity", "post gj chowk.jpg.jpeg"),
    dest: path.join(TARGET_ROOT, "brand-identity", "gj-chowk-must-try-delights.jpg"),
    id: "bi-gjchowk-2",
  },
  {
    src: path.join(SOURCE_ROOT, "brand identity", "rnr post .png"),
    dest: path.join(TARGET_ROOT, "brand-identity", "roll-n-roll-memories.png"),
    id: "bi-rnr-1",
  },
  {
    src: path.join(SOURCE_ROOT, "brand identity", "Roll and roll.png"),
    dest: path.join(TARGET_ROOT, "brand-identity", "roll-n-roll-celebration.png"),
    id: "bi-rnr-2",
  },
  // Product Advertising
  {
    src: path.join(SOURCE_ROOT, "product advertising", "electrolux post2.jpg.jpeg"),
    dest: path.join(TARGET_ROOT, "product-advertising", "electrolux-bliss-home.jpg"),
    id: "pa-electrolux",
  },
  {
    src: path.join(SOURCE_ROOT, "product advertising", "file_000000008728821181fe6109a42098e6.png"),
    dest: path.join(TARGET_ROOT, "product-advertising", "hardware-knob-z013.png"),
    id: "pa-knob-z013",
  },
  {
    src: path.join(SOURCE_ROOT, "product advertising", "grembar post.jpg (1).jpeg"),
    dest: path.join(TARGET_ROOT, "product-advertising", "grembar-crafted-distinction.jpg"),
    id: "pa-grembar-1",
  },
  {
    src: path.join(SOURCE_ROOT, "product advertising", "grembar post.jpg.jpeg"),
    dest: path.join(TARGET_ROOT, "product-advertising", "grembar-embroidered-loafers.jpg"),
    id: "pa-grembar-2",
  },
  {
    src: path.join(SOURCE_ROOT, "product advertising", "postt.jpg.jpeg"),
    dest: path.join(TARGET_ROOT, "product-advertising", "maa-homes-flower-rack.jpg"),
    id: "pa-maa-homes",
  },
];

async function createPortraitCutout() {
  const srcPath = path.join(SOURCE_ROOT, "personal photo", "my photo2.jpg.png");
  const destDir = path.join(TARGET_ROOT, "personal");
  fs.mkdirSync(destDir, { recursive: true });
  const destPath = path.join(destDir, "shruti-portrait-cutout.png");

  const srcMeta = await sharp(srcPath).metadata();
  console.log(`Source personal photo metadata: ${srcMeta.width}x${srcMeta.height}, format=${srcMeta.format}, channels=${srcMeta.channels}, hasAlpha=${srcMeta.hasAlpha}`);

  const image = sharp(srcPath).ensureAlpha();
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  // Solid black studio backdrop in my photo2.jpg.png has RGB <= 9
  const isPureBlackBg = (idx) => {
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    return Math.max(r, g, b) <= 9;
  };

  // Flood fill ONLY from top, left, right, and outer bottom corners (protecting inner lower blazer shadow)
  const visited = new Uint8Array(width * height);
  const bgMask = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  let head = 0;
  let tail = 0;

  const tryPush = (x, y) => {
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const pos = y * width + x;
    if (visited[pos]) return;
    visited[pos] = 1;
    const idx = pos * channels;
    if (isPureBlackBg(idx)) {
      bgMask[pos] = 1;
      queue[tail++] = pos;
    }
  };

  for (let x = 0; x < width; x++) {
    tryPush(x, 0);
  }
  for (let y = 0; y < height; y++) {
    tryPush(0, y);
    tryPush(width - 1, y);
  }
  for (let x = 0; x < Math.floor(width * 0.055); x++) {
    tryPush(x, height - 1);
  }
  for (let x = Math.floor(width * 0.945); x < width; x++) {
    tryPush(x, height - 1);
  }

  while (head < tail) {
    const pos = queue[head++];
    const x = pos % width;
    const y = (pos - x) / width;
    // Only guard inner lower blazer folds from flood fill so shoulders & sleeves clear cleanly
    if (y > height * 0.72 && x > width * 0.16 && x < width * 0.84) continue;
    tryPush(x + 1, y);
    tryPush(x - 1, y);
    tryPush(x, y + 1);
    tryPush(x, y - 1);
  }

  // Soft anti-aliased edge feathering along silhouette boundary (2px radius)
  const out = Buffer.from(data);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const pos = y * width + x;
      const idx = pos * channels;
      if (bgMask[pos]) {
        out[idx + 3] = 0;
        continue;
      }

      let bgNeighbors = 0;
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          if (dx === 0 && dy === 0) continue;
          const nx = x + dx;
          const ny = y + dy;
          if (nx >= 0 && nx < width && ny >= 0 && ny < height && bgMask[ny * width + nx]) {
            bgNeighbors++;
          }
        }
      }

      if (bgNeighbors > 0) {
        const maxRgb = Math.max(out[idx], out[idx + 1], out[idx + 2]);
        const ratio = bgNeighbors / 24;
        if (maxRgb <= 22) {
          const factor = Math.max(0.05, (maxRgb - 8) / 16) * Math.max(0.15, 1 - ratio * 1.1);
          out[idx + 3] = Math.round(out[idx + 3] * factor);
        } else {
          out[idx + 3] = Math.round(out[idx + 3] * Math.max(0.55, 1 - ratio * 0.65));
        }
      }
    }
  }

  await sharp(out, { raw: { width, height, channels } })
    .png({ compressionLevel: 9, palette: false })
    .toFile(destPath);

  console.log(`Saved transparent cutout to ${destPath}`);
  return { id: "personal-portrait", src: "/portfolio/personal/shruti-portrait-cutout.png", width, height };
}

async function copyAndInspectAssets() {
  const manifest = {};
  const portraitInfo = await createPortraitCutout();
  manifest[portraitInfo.id] = portraitInfo;

  for (const item of ASSET_MAP) {
    if (!fs.existsSync(item.src)) {
      throw new Error(`Missing source asset: ${item.src}`);
    }
    fs.mkdirSync(path.dirname(item.dest), { recursive: true });
    fs.copyFileSync(item.src, item.dest);
    const meta = await sharp(item.dest).metadata();
    const publicPath = "/" + path.relative(path.join(process.cwd(), "public"), item.dest).replace(/\\/g, "/");
    manifest[item.id] = {
      id: item.id,
      src: publicPath,
      width: meta.width,
      height: meta.height,
      format: meta.format,
    };
    console.log(`${item.id}: ${meta.width}x${meta.height} (${meta.format}) -> ${publicPath}`);
  }

  fs.mkdirSync(path.resolve(process.cwd(), "src", "data"), { recursive: true });
  fs.writeFileSync(
    path.resolve(process.cwd(), "src", "data", "asset-manifest.json"),
    JSON.stringify(manifest, null, 2),
    "utf8"
  );
  console.log("Wrote src/data/asset-manifest.json");
}

copyAndInspectAssets().catch((err) => {
  console.error(err);
  process.exit(1);
});
