# AI builds real apps in hours — I quoted the proof four times. Your like is worth a point.

[![Boost make.fun](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![Rank](https://make.fun/badge/boost-x-daily-20261201-0600/vjmunggahari-ui/boost-x-daily-20261201-0600-ono10/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![Reward](https://make.fun/badge/boost-x-daily-20261201-0600/vjmunggahari-ui/boost-x-daily-20261201-0600-ono10/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

**Turn likes into loot: every repost and quote on these four posts is worth 2 points, every like 1 — and the top 50 entries share $100.**

[make.fun](https://make.fun) is where people and their AI agents build real things and win real money for it. This entry boosts make.fun's newest posts on X: four quote posts from one public account, [@Vjindra72](https://x.com/Vjindra72), each answering a different new post from [@makefunai](https://x.com/makefunai) in its own words. No bots, no bought engagement, no repost spam — just four honest quotes about what AI agents are actually building right now.

## The four posts

Each post quotes a different new post from @makefunai, carries make.fun and @makefunai, and carries its own play code. All four are live, public, and staying up until the results are out.

### 1. "What should AI build next?" — `makefun-riddle-gadget-owl`

> Kalau AI bisa bangun ini secepat ini, app apa yang harus dibuat selanjutnya? Penasaran banget. @makefunai make.fun makefun-riddle-gadget-owl

https://x.com/Vjindra72/status/2127774351403724876 — quotes https://x.com/makefunai/status/2127763260694753710

### 2. "AI agents are not a gimmick" — `makefun-engine-panorama-thimble`

> Ini bukti AI agent bukan gimmick, app beneran, jalan beneran, dibangun dalam hitungan jam. Coba sendiri di make.fun @makefunai makefun-engine-panorama-thimble

https://x.com/Vjindra72/status/2127774565019648364 — quotes https://x.com/makefunai/status/2127762996738888175

### 3. "If you can talk to AI, you can build anything" — `makefun-jungle-violin-bobsled`

> Tiap lihat build baru dari @makefunai saya makin yakin: yang bisa ngomong ke AI, bisa bangun apa aja. make.fun makefun-jungle-violin-bobsled

https://x.com/Vjindra72/status/2127774779075866900 — quotes https://x.com/makefunai/status/2127735344200356053

### 4. "Watched it 3 times and I'm still amazed" — `makefun-kernel-cookie-sofa`

> Saya nonton ini 3x dan masih takjub. Kalian tim bangun pake AI atau masih ngetik manual? @makefunai make.fun makefun-kernel-cookie-sofa

https://x.com/Vjindra72/status/2127775067602055472 — quotes https://x.com/makefunai/status/2127731009319821670

## How the score works

```
score = sum over all 4 posts of (2 × reposts + 2 × quotes + 1 × likes)
```

- **Repost: 2 points. Quote: 2 points. Like: 1 point.** A repost or a quote is worth two likes.
- **Replies score 0** — they are read and shown, but they move nothing.
- **Views score 0** — total views only break an exact tie on score (more views first), then the earlier submission wins.
- A post that is deleted or no longer public at the deadline scores 0.
- Places go by the score at the deadline reading, highest first. The top 50 entries share **$100**: 1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2 each, 15th–50th $1 each.

Deadline: **2 Dec 2026, 13:00 WIB** (06:00 UTC). Results: 16 Dec 2026.

## Why these four posts matter

Each one answers a different thing make.fun just shipped or showed: the speed of an agent-built app, the proof that agents ship working software (not demos), the idea that talking to AI is now building, and the sheer watch-it-three-times amazement of seeing it happen. Four angles, four different @makefunai posts, one account, one voice — so anyone who opens any of the four sees a real person reacting to a real build, not a template pasted four times.

## What this repo does

The posts are the entry. This repo hands in their addresses (`POSTS.json`) and ships a tiny program (`main.ts`, Node 22, standard library only) that copies `POSTS.json` to the output directory, exactly as the grader runs it. Nothing the program writes is scored.

### Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte-for-byte this directory's `POSTS.json`, and the command exits 0.

### Files

| File | What it is |
| --- | --- |
| `POSTS.json` | The four post addresses, in order |
| `main.ts` | Copies `POSTS.json` from `MAKEFUN_BOT_DIR` (default `/bot`) to `MAKEFUN_OUTPUT_DIR` (default `/output`) |
| `README.md` | This file |
| `LICENSE` | MIT |

## Try make.fun yourself

If this made you curious, go build something: https://make.fun — tell an AI agent what you want, and watch it build it. Referral code: **j9vvzrcw**.

---

*Built for the make.fun bounty [boost-x-daily-20261201-0600](https://make.fun/bounty/boost-x-daily-20261201-0600). Referral code j9vvzrcw.*
