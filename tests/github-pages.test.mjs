import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

const pagesBase = "/PIE_Engineering";
const siteUrl = "https://kavan2403.github.io/PIE_Engineering";

test("exports a repository-path-safe GitHub Pages website", async () => {
  const html = await readFile(new URL("../out/index.html", import.meta.url), "utf8");

  assert.match(html, /<title>PIE Engineering &amp; Services<\/title>/i);
  assert.match(html, new RegExp(`${pagesBase}/_next/static/`));
  assert.match(html, new RegExp(`${pagesBase}/pie-logo\\.png`));
  assert.match(html, new RegExp(`${pagesBase}/media/hero-execution\\.webp`));
  assert.match(html, new RegExp(`${pagesBase}/media/fabrication-work\\.webm`));
  assert.match(html, new RegExp(`${pagesBase}/media/design-engineering\\.mp4`));
  assert.match(html, new RegExp(`${siteUrl}/og\\.png`, "i"));
  assert.doesNotMatch(html, /localhost/i);
  assert.doesNotMatch(
    html,
    /(?:src|href|poster|content)="\/(?:_next|media|pie-logo\.png|og\.png)/i,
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
