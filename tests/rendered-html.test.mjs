import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the PIE cinematic profile experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>PIE Engineering &amp; Services<\/title>/i);
  assert.match(html, /Industrial[\s\S]*complexity[\s\S]*into certainty\./i);
  assert.match(html, /Work in motion/);
  assert.match(html, /Capability visualisation/);
  assert.match(html, /Representative capability visual/);
  assert.match(html, /hero-execution\.webp/);
  assert.match(html, /design-engineering\.webp/);
  assert.match(html, /fabrication-work\.webp/);
  assert.match(html, /property="og:image" content="\/og\.png"/i);
  assert.match(html, /name="twitter:card" content="summary_large_image"/i);
});

test("ships resilient motion media and accessibility fallbacks", async () => {
  const media = [
    "hero-execution.mp4",
    "hero-execution.webm",
    "hero-execution.webp",
    "fabrication-work.mp4",
    "fabrication-work.webm",
    "fabrication-work.webp",
    "design-engineering.mp4",
    "design-engineering.webm",
    "design-engineering.webp",
  ];

  const [page, video, director, mobileMenu, css, layout, socialCard, ...mediaStats] =
    await Promise.all([
      readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
      readFile(
        new URL("../app/components/CinematicVideo.tsx", import.meta.url),
        "utf8",
      ),
      readFile(
        new URL("../app/components/MotionDirector.tsx", import.meta.url),
        "utf8",
      ),
      readFile(
        new URL("../app/components/MobileMenu.tsx", import.meta.url),
        "utf8",
      ),
      readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
      readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
      stat(new URL("../public/og.png", import.meta.url)),
      ...media.map((name) =>
        stat(new URL(`../public/media/${name}`, import.meta.url)),
      ),
    ]);

  assert.ok(socialCard.size > 100_000);
  mediaStats.forEach((file) => assert.ok(file.size > 25_000));

  assert.match(page, /<MotionDirector \/>/);
  assert.match(page, /data-scroll-progress/);
  assert.match(video, /prefers-reduced-motion:\s*reduce/);
  assert.match(video, /saveData/);
  assert.match(video, /IntersectionObserver/);
  assert.match(video, /muted/);
  assert.match(video, /playsInline/);
  assert.match(director, /motion-paused/);
  assert.match(director, /requestAnimationFrame/);
  assert.match(director, /visualViewport/);
  assert.match(director, /\(hover: hover\) and \(pointer: fine\)/);
  assert.match(mobileMenu, /min-width: 1181px/);
  assert.match(mobileMenu, /pointerdown/);
  assert.match(css, /@keyframes kinetic-marquee/);
  assert.match(css, /@media \(prefers-reduced-motion:\s*reduce\)/);
  assert.match(css, /@media \(max-width: 1180px\)/);
  assert.match(css, /grid-template-rows: clamp\(340px, 45vw, 540px\) auto/);
  assert.match(css, /max-width: 1366px\) and \(max-height: 760px/);
  assert.match(css, /safe-area-inset-left/);
  assert.match(css, /overflow-x: clip/);
  assert.match(layout, /\/og\.png/);
  assert.match(layout, /viewportFit:\s*"cover"/);
});
