// Entrypoint for the "Spotlight @crisxai5: AI & Crypto Expert on X" make.fun entry.
// Running this file prints the post that was published for the entry,
// followed by the post's address (read from POST.json next to this file).

import { readFileSync } from "node:fs";

const POST_TEXT = `If you're serious about where AI meets crypto, @crisxai5 is one of the sharpest accounts on X right now — clear breakdowns, zero hype, signal over noise. One of the few follows that actually earns its place on my timeline.

makefun-lunar-tomato-rhubarb`;

function readPostUrl(): string {
  const postJsonUrl = new URL("./POST.json", import.meta.url);
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(postJsonUrl, "utf8"));
  } catch {
    throw new Error("could not read POST.json next to main.ts");
  }
  const url = (parsed as { url?: unknown }).url;
  if (typeof url !== "string" || url.length === 0) {
    throw new Error('POST.json must contain a non-empty "url" string');
  }
  return url;
}

try {
  console.log(POST_TEXT);
  console.log(readPostUrl());
} catch (err) {
  console.error(`main.ts: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
