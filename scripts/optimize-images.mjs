import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();

const webpManifest = [
  // Profile
  {
    in: "public/assets/images/Bayu_CV.png",
    out: "public/images/profile/bayu-sedana.webp",
    maxWidth: 1000,
  },

  // Projects
  {
    in: "public/assets/projects/dashboard_jakarta.png",
    out: "public/images/projects/dashboard-jakarta.webp",
    maxWidth: 1400,
  },
  {
    in: "public/assets/projects/colab_sentiment.png",
    out: "public/images/projects/colab-sentiment.webp",
    maxWidth: 1400,
  },
  {
    in: "public/assets/projects/colab_detect_count.png",
    out: "public/images/projects/colab-detect-count.webp",
    maxWidth: 1400,
  },
  {
    in: "public/assets/projects/colab_aerial.png",
    out: "public/images/projects/colab-aerial.webp",
    maxWidth: 1400,
  },
  {
    in: "public/assets/projects/tableau_vizzes.png",
    out: "public/images/projects/tableau-vizzes.webp",
    maxWidth: 1400,
  },
  {
    in: "public/assets/projects/house_of_pendowo.png",
    out: "public/images/projects/house-of-pendowo.webp",
    maxWidth: 1400,
  },
  {
    in: "public/assets/projects/shopeepay_june2022.png",
    out: "public/images/projects/shopeepay-june-2022.webp",
    maxWidth: 1400,
  },
  {
    in: "public/assets/projects/shopeepay_feb2022.png",
    out: "public/images/projects/shopeepay-feb-2022.webp",
    maxWidth: 1400,
  },
  {
    in: "public/assets/projects/indofun_guides.png",
    out: "public/images/projects/indofun-guides.webp",
    maxWidth: 1400,
  },
  {
    in: "public/assets/projects/ashaedu_workshop.png",
    out: "public/images/projects/ashaedu-workshop.webp",
    maxWidth: 1400,
  },

  // Gallery
  ...[
    ["IMG_4794.JPG", "4794"],
    ["IMG_6004.JPG", "6004"],
    ["IMG_7368.JPG", "7368"],
    ["IMG_8044.JPG", "8044"],
    ["IMG_8046.JPG", "8046"],
    ["IMG_8048.JPG", "8048"],
    ["IMG_8066.JPG", "8066"],
    ["IMG_8067.JPG", "8067"],
    ["IMG_8070.JPG", "8070"],
    ["IMG_8076.JPG", "8076"],
    ["IMG_8077.JPG", "8077"],
    ["IMG_8078.JPG", "8078"],
    ["IMG_8091.jpg", "8091"],
    ["IMG_8141.JPG", "8141"],
  ].map(([file, num]) => ({
    in: `public/assets/gallery/Executive Training Bank Indonesia Jatim/${file}`,
    out: `public/images/gallery/bi-jatim-${num}.webp`,
    maxWidth: 1600,
  })),
  {
    in: "public/assets/gallery/GEN BI Bank Indonesia Sulsel - Data Analyst BNSP.jpeg",
    out: "public/images/gallery/genbi-sulsel.webp",
    maxWidth: 1600,
  },
  {
    in: "public/assets/gallery/Binus Online Learning Machine Learning.jpeg",
    out: "public/images/gallery/binus-online-ml.webp",
    maxWidth: 1600,
  },
  {
    in: "public/assets/gallery/Universitas Terbuka/IMG_7673.jpg",
    out: "public/images/gallery/universitas-terbuka.webp",
    maxWidth: 1600,
  },
  {
    in: "public/assets/gallery/Asesor UNTAG Samarinda.jpeg",
    out: "public/images/gallery/untag-samarinda.webp",
    maxWidth: 1600,
  },
  {
    in: "public/assets/gallery/Kuliah Umum Cloud & AI.png",
    out: "public/images/gallery/kuliah-umum-cloud-ai.webp",
    maxWidth: 1600,
  },
  ...[1, 2, 3, 4].map((n) => ({
    in: `public/assets/gallery/dana-pensiun/dana-pensiun-0${n}.jpg`,
    out: `public/images/gallery/dana-pensiun-0${n}.webp`,
    maxWidth: 1600,
  })),

  // Certificates
  {
    in: "public/assets/certificates/Fortinet Cybersecurity Fundamentals.pdf.png",
    out: "public/images/certificates/fortinet-fundamentals.webp",
    maxWidth: 1400,
  },
  {
    in: "public/assets/certificates/FCA.pdf.png",
    out: "public/images/certificates/fortinet-fca.webp",
    maxWidth: 1400,
  },
  {
    in: "public/assets/certificates/hackerrank_sql_advanced.png",
    out: "public/images/certificates/hackerrank-sql-advanced.webp",
    maxWidth: 1400,
  },
  {
    in: "public/assets/certificates/fcc_machine_learning.png",
    out: "public/images/certificates/fcc-machine-learning.webp",
    maxWidth: 1400,
  },
  {
    in: "public/assets/certificates/fcc_data_analysis.png",
    out: "public/images/certificates/fcc-data-analysis.webp",
    maxWidth: 1400,
  },
];

const logoWebpManifest = [
  {
    in: "public/assets/logos/bank-indonesia-full.png",
    out: "public/images/organizations/bank-indonesia.webp",
    maxHeight: 160,
  },
  {
    in: "public/assets/logos/bank-indonesia-icon.png",
    out: "public/images/organizations/bank-indonesia-icon.webp",
    maxHeight: 160,
  },
  {
    in: "public/assets/logos/belajarlagi.png",
    out: "public/images/organizations/belajarlagi.webp",
    maxHeight: 160,
    trim: true,
  },
  {
    in: "public/assets/logos/itstep-academy.png",
    out: "public/images/organizations/itstep-academy.webp",
    maxHeight: 160,
  },
  {
    in: "public/assets/logos/unika-atma-jaya.png",
    out: "public/images/organizations/unika-atma-jaya.webp",
    maxHeight: 160,
    trim: true,
  },
  {
    in: "public/assets/logos/shopeepay.png",
    out: "public/images/organizations/shopeepay.webp",
    maxHeight: 160,
  },
  {
    in: "public/assets/logos/dana.png",
    out: "public/images/organizations/dana.webp",
    maxHeight: 160,
    trim: true,
  },
  {
    in: "public/assets/logos/asosiasi-ai.png",
    out: "public/images/organizations/asosiasi-ai.webp",
    maxHeight: 160,
  },
  {
    in: "public/assets/logos/asosiasi-ai-icon.png",
    out: "public/images/organizations/asosiasi-ai-icon.webp",
    maxHeight: 160,
  },
  {
    in: "public/assets/logos/glints.png",
    out: "public/images/organizations/glints.webp",
    maxHeight: 160,
  },
  {
    in: "public/assets/logos/indofun.png",
    out: "public/images/organizations/indofun.webp",
    maxHeight: 160,
  },
  {
    in: "public/assets/logos/ashaedu.png",
    out: "public/images/organizations/ashaedu.webp",
    maxHeight: 160,
  },
  {
    in: "public/assets/logos/untag-samarinda.png",
    out: "public/images/organizations/untag-samarinda.webp",
    maxHeight: 160,
  },
  {
    in: "public/assets/logos/umy.png",
    out: "public/images/organizations/umy.webp",
    maxHeight: 160,
  },
];

const logoSvgCopyManifest = [
  {
    in: "public/assets/logos/binus.svg",
    out: "public/images/organizations/binus.svg",
  },
  {
    in: "public/assets/logos/universitas-terbuka.svg",
    out: "public/images/organizations/universitas-terbuka.svg",
  },
  {
    in: "public/assets/logos/trisakti.svg",
    out: "public/images/organizations/trisakti.svg",
  },
  {
    in: "public/assets/logos/tni.svg",
    out: "public/images/organizations/tni.svg",
  },
  {
    in: "public/assets/logos/usm.svg",
    out: "public/images/organizations/usm.svg",
  },
];

async function ensureDir(filePath) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
}

async function run() {
  const results = [];

  for (const item of webpManifest) {
    const src = path.join(ROOT, item.in);
    const dest = path.join(ROOT, item.out);
    await ensureDir(dest);

    const info = await sharp(src)
      .rotate()
      .resize({ width: item.maxWidth, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(dest);

    results.push({
      out: item.out.replace(/^public/, ""),
      width: info.width,
      height: info.height,
      bytes: info.size,
    });
  }

  for (const item of logoWebpManifest) {
    const src = path.join(ROOT, item.in);
    const dest = path.join(ROOT, item.out);
    await ensureDir(dest);

    let pipeline = sharp(src).rotate();
    if (item.trim) {
      pipeline = pipeline.trim();
    }
    const info = await pipeline
      .resize({ height: item.maxHeight, withoutEnlargement: true })
      .webp({ quality: 85, alphaQuality: 100 })
      .toFile(dest);

    results.push({
      out: item.out.replace(/^public/, ""),
      width: info.width,
      height: info.height,
      bytes: info.size,
    });
  }

  for (const item of logoSvgCopyManifest) {
    const src = path.join(ROOT, item.in);
    const dest = path.join(ROOT, item.out);
    await ensureDir(dest);
    await fs.copyFile(src, dest);
    const stat = await fs.stat(dest);
    const meta = await sharp(dest).metadata();

    results.push({
      out: item.out.replace(/^public/, ""),
      width: meta.width ?? 160,
      height: meta.height ?? 160,
      bytes: stat.size,
    });
  }

  // Open Graph card (1200x630): Deep Navy editorial typography + DwB brand mark on the left, portrait on the right.
  const ogDest = path.join(ROOT, "public/images/og/bayu-sedana-og.jpg");
  await ensureDir(ogDest);
  const portraitBuffer = await sharp(path.join(ROOT, "public/assets/images/Bayu_CV.png"))
    .rotate()
    .resize({ height: 630, withoutEnlargement: true })
    .toBuffer({ resolveWithObject: true });

  const dwbBadgeBuffer = await sharp(
    path.join(ROOT, "public/images/brand/dwb-symbol-light.webp")
  )
    .resize({ height: 38, withoutEnlargement: true })
    .png()
    .toBuffer({ resolveWithObject: true });

  const portraitWidth = portraitBuffer.info.width;
  const leftWidth = Math.max(0, 1200 - portraitWidth);
  const badgeW = dwbBadgeBuffer.info.width + 24;
  const badgeH = 54;

  const ogSvg = Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
      <defs>
        <pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse">
          <path d="M 44 0 L 0 0 0 44" fill="none" stroke="rgba(255,255,255,0.055)" stroke-width="1" />
        </pattern>
      </defs>
      <rect width="1200" height="630" fill="#071D49" />
      <rect width="${leftWidth}" height="630" fill="url(#grid)" />
      <rect x="${leftWidth - 4}" y="0" width="4" height="630" fill="#16A5F5" />
      <rect x="72" y="66" width="${badgeW}" height="${badgeH}" rx="10" fill="#FFFFFF" />
      <text x="${72 + badgeW + 20}" y="89" fill="#16A5F5" font-family="Helvetica Neue, Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="2.5">DEVELOP WITH BAYU</text>
      <text x="${72 + badgeW + 20}" y="112" fill="#94A3B8" font-family="Helvetica Neue, Arial, sans-serif" font-size="14" font-weight="600" letter-spacing="1.8">BAYUSEDANA26.GITHUB.IO</text>
      <text x="72" y="256" fill="#FFFFFF" font-family="Helvetica Neue, Arial, sans-serif" font-size="92" font-weight="800" letter-spacing="-2">BAYU</text>
      <text x="72" y="348" fill="#FFFFFF" font-family="Helvetica Neue, Arial, sans-serif" font-size="92" font-weight="800" letter-spacing="-2">SEDANA</text>
      <text x="72" y="410" fill="#CBD5E1" font-family="Helvetica Neue, Arial, sans-serif" font-size="24" font-weight="500">Software Engineer · Product Thinker · AI Specialist</text>
      <rect x="72" y="476" width="56" height="4" rx="2" fill="#16A5F5" />
      <text x="144" y="485" fill="#16A5F5" font-family="Helvetica Neue, Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="3">WORK SMART WITH AI.</text>
      <text x="72" y="554" fill="#94A3B8" font-family="Helvetica Neue, Arial, sans-serif" font-size="18" font-weight="400">Building digital solutions &amp; practical AI applications · Indonesia</text>
    </svg>
  `);

  const ogInfo = await sharp(ogSvg)
    .composite([
      { input: dwbBadgeBuffer.data, left: 72 + 12, top: 66 + Math.round((badgeH - dwbBadgeBuffer.info.height) / 2) },
      { input: portraitBuffer.data, left: leftWidth, top: 0 },
    ])
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(ogDest);

  results.push({
    out: "/images/og/bayu-sedana-og.jpg",
    width: ogInfo.width,
    height: ogInfo.height,
    bytes: ogInfo.size,
  });

  await fs.writeFile(
    path.join(ROOT, "scripts/image-sizes.json"),
    JSON.stringify(results, null, 2) + "\n",
    "utf8"
  );

  for (const r of results) {
    console.log(
      `${r.out.padEnd(50)} ${String(r.width).padStart(5)}x${String(r.height).padEnd(5)} ${String(r.bytes).padStart(9)} B`
    );
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
