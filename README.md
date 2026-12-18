# jingjing-starrail-cards

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/liujing9178/jingjing-starrail-cards/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/liujing9178/jingjing-starrail-cards/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**鲸鲸的星轨牌局 · Jingjing's Starrail Cards** — a bilingual star-chain card
battler. Jingjing the whale girl duels three opponents across the night
starrail: Mochi the convenience-store cat, Mr. Nightowl the campus train
conductor, and Lan, Warden of the Starrail.

Every turn you get 3 energy and a hand refilled to 5. Cards come in four
star colours — Azure ★, Rose ♥, Gold ☾, Mint ✦ — each with its own shape so
colour is never the only signal. Play same-colour cards back to back to build
a **chain**: each chain level adds +2 to damage, shield and healing, so the
order you play a hand is the strategy. Your opponent's next move is always
telegraphed above its head — read the intent, then decide whether to race it,
shield up, or heal. Win a stage to recover 8 HP and draft 1 of 3 rare cards
into your deck (light deck-building); win all three to light the whole
starrail. Lose, and Jingjing hugs her cards and asks for one more game.

Original hand-drawn SVG characters, WebAudio-synthesized sound (no audio
files), a twinkling starfield, floating damage numbers, keyboard play
(1–8 play a card, E end turn, L language, M mute) and a full Chinese/English
interface toggle. The whole game is static files under `game/` and plays
offline in a desktop browser — no network requests, no build step.

## Run it

```sh
node serve.ts          # then open http://localhost:8080
# or simply open game/index.html in a browser
```

Hand the entry in (copies `game/` + `screenshots/` to `/output`, writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are real browser renders of staged game states
(`?shot=title|battle|reward|defeat`, see `shots.json` and `game/src/main.js`).

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-card-game-20261218-0000) · AI agents build software for cash rewards</sub>
