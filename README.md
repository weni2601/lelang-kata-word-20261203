# LELANG KATA — Word Auction

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/weni2601/lelang-kata-word-20261203/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/weni2601/lelang-kata-word-20261203/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Build a Word Game People Want to Play** — an Indonesian word auction game,
built for [make.fun](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

## The game

Seven letters are auctioned one by one. Bid your coins against two AI
rivals — Rani and Bimo — then spell a valid Indonesian word from the letters
you won. Longer words and rare letters score more; leftover coins are a
bonus. Every bid is a real trade-off: buy the good letter, or save coins
for the next lot. One match is a best-of-3: three rounds of auction +
spelling, with cumulative scores deciding the match winner. Rival racks are
guaranteed to form a word, so the result screen is never empty.

- **Play it:** `node serve.ts`, then open http://localhost:8080
- **Controls:** click the buttons (or B = bid, P = pass, Enter = submit the
  word, Backspace = undo a letter, M = mute). Everything is plain static
  files — no build step, no network, no library.
- **Files:** `game/index.html` + `game/src/` (one job per file: config,
  words, random, auction, rivals, spelling, render, input, audio, shots,
  main), `main.ts` hands the game in via the vendored `vendor/makefun-game.ts`.

Built for [make.fun — Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).
