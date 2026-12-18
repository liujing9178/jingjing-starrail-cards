// Bootstrap: starfield background, language/sound toggles, keyboard play,
// and deterministic screenshot staging (?shot=title|battle|reward|defeat).
import { Game } from './engine.js';
import { UI } from './ui.js';
import { setMuted, isMuted, sfx } from './audio.js';

const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed')) || undefined;
const game = new Game(seed);
const ui = new UI(game, params.get('lang') === 'en' ? 'en' : 'zh');

// Twinkling starfield on a fixed canvas behind the table.
function starfield() {
  const canvas = document.getElementById('stars');
  const ctx = canvas.getContext('2d');
  let stars = [];
  function resize() {
    canvas.width = innerWidth; canvas.height = innerHeight;
    stars = Array.from({ length: 170 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      r: Math.random() * 1.7 + 0.4, p: Math.random() * Math.PI * 2,
    }));
  }
  resize();
  addEventListener('resize', resize);
  (function frame(t) {
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, '#0b1230'); grad.addColorStop(0.55, '#16235c'); grad.addColorStop(1, '#2a1e5c');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t / 900 + s.p));
      ctx.fillStyle = '#ffe9a8';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  })(0);
}
starfield();

// Stage a real mid-game state for screenshots: same code paths a player uses.
function stageShot(shot) {
  if (shot === 'battle') {
    game.startStage(1);
    game.playerHp = 31; game.playerShield = 8;
    game.foe.hp = 27; game.foe.shield = 0;
    game.hand = ['star_splash', 'whale_song', 'tide_guard', 'ribbon_twirl', 'comet_dash'];
    game.energy = 3;
    game.chainColor = 'azure'; game.chainLevel = 1;
    game.stats = { turns: 6, maxChain: 3, damageDealt: 41, cardsPlayed: 11 };
    ui.lastEvent = ui.lang === 'zh' ? '打出「星屑水花」· 连锁 ×2！' : 'Played "Star Splash" · Chain ×2!';
    ui.mood = 'win';
  } else if (shot === 'reward') {
    game.startStage(0);
    game.stats = { turns: 5, maxChain: 3, damageDealt: 34, cardsPlayed: 9 };
    game.foe.hp = 4;
    game.hand = ['whale_song'];
    game.energy = 3;
    game.playCard(0); // real killing blow -> reward phase
  } else if (shot === 'defeat') {
    game.startStage(2);
    game.stats = { turns: 14, maxChain: 4, damageDealt: 88, cardsPlayed: 27 };
    game.playerHp = 5;
    game.foe.intentIndex = 2; // charged hit
    game.endTurn(); // real lethal intent -> defeat phase
  } else if (shot === 'victory') {
    game.startStage(2);
    game.stats = { turns: 16, maxChain: 5, damageDealt: 132, cardsPlayed: 34 };
    game.foe.hp = 6;
    game.hand = ['supernova'];
    game.energy = 3;
    game.playCard(0);
  }
}

const shot = params.get('shot');
if (shot) stageShot(shot);
ui.render();

document.getElementById('btn-lang').addEventListener('click', () => {
  ui.lang = ui.lang === 'zh' ? 'en' : 'zh';
  document.documentElement.lang = ui.lang === 'zh' ? 'zh-CN' : 'en';
  sfx.click(); ui.render();
});
document.getElementById('btn-sound').addEventListener('click', (e) => {
  setMuted(!isMuted());
  e.currentTarget.classList.toggle('off', isMuted());
  sfx.click();
});
document.getElementById('btn-help').addEventListener('click', () => {
  game.phase = 'title'; sfx.click(); ui.render();
});

addEventListener('keydown', (e) => {
  if (e.key >= '1' && e.key <= '8' && game.phase === 'battle') {
    const index = Number(e.key) - 1;
    ui.playFromHand(index, document.querySelector(`[data-hand="${index}"]`));
  } else if ((e.key === 'e' || e.key === 'E' || e.key === 'Enter') && game.phase === 'battle') {
    ui.endTurn();
  } else if (e.key === 'l' || e.key === 'L') {
    document.getElementById('btn-lang').click();
  } else if (e.key === 'm' || e.key === 'M') {
    document.getElementById('btn-sound').click();
  }
});
