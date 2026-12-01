// Boost-X entry runner (Node 22, standard library only).
//
// The entry itself is the four quote posts listed in POSTS.json. This
// program has one job: hand that list to the grader by copying it from
// the bot directory into the output directory. Nothing it writes is
// scored, so it stays deliberately boring: read the inputs from the
// environment, make the destination folder, copy one file, and report
// success or failure through the exit code.
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const SOURCE_NAME = "POSTS.json";

function directories(): { from: string; to: string } {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return { from: botDir, to: outDir };
}

function handOver(): number {
  const { from, to } = directories();
  const source = resolve(from, SOURCE_NAME);
  const destination = resolve(to, SOURCE_NAME);

  mkdirSync(to, { recursive: true });

  try {
    copyFileSync(source, destination);
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    console.error(`could not hand over ${SOURCE_NAME} from ${from}: ${detail}`);
    return 1;
  }

  // Read the copied file back and verify it is intact: valid JSON with a
  // posts array of exactly four entries, matching the four quote posts.
  try {
    const parsed: unknown = JSON.parse(readFileSync(destination, "utf8"));
    const posts = (parsed as { posts?: unknown }).posts;
    if (!Array.isArray(posts) || posts.length !== 4) {
      const got = Array.isArray(posts) ? posts.length : "no posts array";
      console.error(`POSTS.json verification failed: expected 4 posts, got ${got}`);
      return 1;
    }
    console.log(`POSTS.json verified: ${posts.length} posts`);
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    console.error(`POSTS.json verification failed: ${detail}`);
    return 1;
  }

  return 0;
}

process.exit(handOver());
