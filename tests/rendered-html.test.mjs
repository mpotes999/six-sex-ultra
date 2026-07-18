import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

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

test("server-renders the ULTRA landing page shell", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>SIX SEX - ULTRA<\/title>/i);
  assert.match(html, /experimental cyber-rave landing page/i);
  assert.match(html, /og:title" content="SIX SEX - ULTRA"/i);
  assert.match(html, /\/assets\/six-sex-stage\.webp/);
  assert.match(html, /\/assets\/six-sex-ultra\.jpeg/);
  assert.match(html, /TICKET FEED \/ WORLD TOUR 2026/);
  assert.match(html, /DIRECT TICKET \/ 2026/);
  assert.match(html, /Malvinas Argentinas/);
  assert.match(html, /ultra-terrorific-fantasy\.mp3/);
  assert.match(html, /SIXSEX_BB/);
  assert.doesNotMatch(html, /linktr(?:ee|hee)|linktree/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("keeps finished site assets and removes starter preview code", async () => {
  const [page, layout, experience, css, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/UltraExperience.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /<UltraExperience \/>/);
  assert.match(layout, /title:\s*"SIX SEX - ULTRA"/);
  assert.doesNotMatch(layout, /Starter Project|codex-preview|_sites-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);

  assert.match(experience, /new Lenis/);
  assert.match(experience, /new THREE\.WebGLRenderer/);
  assert.match(experience, /gsap\.registerPlugin\(ScrollTrigger\)/);
  assert.match(experience, /Ultra Terrorific Fantasy/);
  assert.match(experience, /Chicago/);
  assert.match(experience, /Brooklyn Steel/);
  assert.match(experience, /ticketmaster\.nl\/event\/six-sex-presents/);
  assert.match(experience, /enigmatickets\.com\/event/);
  assert.match(experience, /ultraAudioSrc/);
  assert.match(experience, /audioRef/);
  assert.match(experience, /open\.spotify\.com\/intl-es\/artist\/29rvPhemBdOLYdLr2xI8dr/);
  assert.match(experience, /youtube\.com\/@SIXSEX_BB/);
  assert.doesNotMatch(experience, /linktr(?:ee|hee)|linktree/i);

  assert.match(css, /\.crt-overlay/);
  assert.match(css, /\.noise-overlay/);
  assert.match(css, /\.tear-overlay/);
  assert.match(css, /\.audio-dock/);
  assert.match(css, /--xp-cursor/);
  assert.match(css, /#39ff14/i);
  assert.match(css, /#ff008c/i);
  assert.doesNotMatch(css, /letter-spacing|tracking-/i);

  await Promise.all([
    access(new URL("../public/assets/six-sex-ultra.jpeg", import.meta.url)),
    access(new URL("../public/assets/six-sex-stage.webp", import.meta.url)),
    access(new URL("../public/assets/six-sex-editorial.webp", import.meta.url)),
    access(new URL("../public/assets/six-sex-floor.webp", import.meta.url)),
    access(new URL("../public/assets/six-sex-red.jpeg", import.meta.url)),
    access(new URL("../public/assets/ultra-terrorific-fantasy.mp3", import.meta.url)),
  ]);

  await assert.rejects(access(new URL("app/_sites-preview", root)));
});
