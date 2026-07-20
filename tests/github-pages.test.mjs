import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

const pagesBase = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");

test("exports a custom-domain-safe GitHub Pages website", async () => {
  const html = await readFile(new URL("../out/index.html", import.meta.url), "utf8");

  assert.equal(pagesBase, "");
  assert.equal(siteUrl, "https://piegroup.in");
  assert.match(html, /<title>PIE Engineering &amp; Services<\/title>/i);
  assert.match(html, /(?:src|href)="\/_next\/static\//);
  assert.match(html, /(?:src|href)="\/pie-logo\.png"/);
  assert.match(html, /(?:src|poster)="\/media\/hero-execution\.webp"/);
  assert.match(html, /\/media\/fabrication-work\.webm/);
  assert.match(html, /\/media\/design-engineering\.mp4/);
  assert.match(html, new RegExp(`${siteUrl}/og\\.png`, "i"));
  assert.match(html, /rel="canonical" href="https:\/\/piegroup\.in\/"/i);
  assert.doesNotMatch(html, /localhost/i);
  assert.doesNotMatch(html, /\/PIE_Engineering(?:\/|\b)/);
  assert.doesNotMatch(html, /kavan2403\.github\.io/i);

  const localAssets = new Set(
    Array.from(
      html.matchAll(/(?:src|href|poster)="([^"#?]+)(?:[?#][^"]*)?"/g),
      ([, path]) => path,
    ).filter((path) => path.startsWith("/")),
  );

  assert.ok(localAssets.size > 10);
  await Promise.all(
    Array.from(localAssets, (path) =>
      stat(new URL(`../out${decodeURIComponent(path)}`, import.meta.url)),
    ),
  );
});

test("exports all motion, fallback, brand, and sharing assets", async () => {
  const files = [
    "out/.nojekyll",
    "out/pie-logo.png",
    "out/og.png",
    "out/media/hero-execution.mp4",
    "out/media/hero-execution.webm",
    "out/media/hero-execution.webp",
    "out/media/fabrication-work.mp4",
    "out/media/fabrication-work.webm",
    "out/media/fabrication-work.webp",
    "out/media/design-engineering.mp4",
    "out/media/design-engineering.webm",
    "out/media/design-engineering.webp",
  ];

  const stats = await Promise.all(
    files.map((file) => stat(new URL(`../${file}`, import.meta.url))),
  );

  assert.equal(stats[0].size <= 1, true);
  stats.slice(1).forEach((file) => assert.ok(file.size > 25_000));
});
