# One Sentence That Makes a Stranger Smile

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D22-green.svg)](https://nodejs.org/)
[![make.fun · u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083.svg)](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)
[![rank](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/bintangjayamanukan-ui/makefun-stranger-smile/rank.svg)](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)
[![reward](https://make.fun/badge/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083/bintangjayamanukan-ui/makefun-stranger-smile/reward.svg)](https://make.fun/bounty/u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-marten-76-one-sentence-that-makes-a-stranger-f3294083)

A tiny program that writes one warm, witty sentence — meant to make a complete stranger smile — to `/output/entry.txt`.

Built as an entry for the [make.fun](https://make.fun) bounty **"One sentence that makes a stranger smile"** (max 280 characters, judged on warmth and wit).

## The sentence

> A stranger smiled at you this morning because somewhere, someone once smiled at them first — kindness is the only rumor that deserves to spread.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node.js 22 or later (TypeScript runs natively). The program validates the sentence (1–280 characters, single sentence, no links) and creates `/output` if it does not exist yet.

## License

MIT — see [LICENSE](LICENSE).
