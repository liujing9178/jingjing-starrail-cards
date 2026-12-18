// Rendering and interaction: title, battle table, reward draft, win/lose.
import { CARDS, COLORS, OPPONENTS } from './cards.js';
import { jingjingSVG, opponentSVG, cardBackSVG } from './characters.js';
import { sfx } from './audio.js';

export const TEXT = {
  zh: {
    brand: '鲸鲸的星轨牌局', help: '玩法', sound: '音效',
    title: '鲸鲸的星轨牌局', subtitle: 'JINGJING\'S STARRAIL CARDS',
    tagline: '陪鲸鲸打赢三场星卡对决，点亮整条星轨！',
    start: '▶ 开始牌局', howTitle: '怎么玩',
    how: [
      '每回合 3 点能量，手牌补到 5 张。点卡牌打出（或按数字键 1–8），E 结束回合。',
      '连打同色星卡触发连锁：每连一层，伤害 / 护盾 / 治疗 +2。顺序就是策略！',
      '对手头顶是它下一步的意图——先看意图，再决定进攻、叠盾还是回血。',
      '赢下一关恢复 8 点生命，并三选一新卡加入牌组。打赢三关，星轨全亮！',
    ],
    stage: '第 {n} 关', energy: '能量', chain: '连锁', chainHint: '再打一张{color}卡，连锁 +2！',
    deck: '牌库', discard: '弃牌', endTurn: '结束回合 ⏎', yourTurn: '鲸鲸的回合',
    intentAttack: '意图：攻击 {n}', intentCharge: '意图：蓄力重击 {n}！', intentShield: '意图：叠盾 {n}', intentHeal: '意图：回血 {n}',
    foeHand: '对手手牌', shield: '护盾', hp: '生命',
    winStage: '过关啦！🎉', rewardPick: '选一张新卡加入牌组（已恢复 8 点生命）',
    victory: '星轨全亮！🏆', victoryLine: '鲸鲸点亮了整条星轨，今晚的星星都为你们闪烁。',
    defeat: '星光暂熄…', defeatLine: '鲸鲸抱着牌坐下：「再来一局，我陪你。」',
    again: '↻ 再来一局', stats: '回合 {turns} · 最高连锁 ×{chain} · 总伤害 {dmg} · 打出 {cards} 张牌',
    keys: '数字键出牌 · E 结束回合 · L 语言 · M 静音',
    logPlay: '打出「{name}」', logChain: '连锁 ×{n}！', logFoeHit: '{name} 造成 {n} 点伤害',
    logBlocked: '护盾挡下了 {n} 点', logFoeShield: '{name} 叠起护盾', logFoeHeal: '{name} 恢复了生命',
    notEnough: '能量不够啦',
  },
  en: {
    brand: "Jingjing's Starrail Cards", help: 'How to play', sound: 'Sound',
    title: "Jingjing's Starrail Cards", subtitle: '鲸鲸的星轨牌局',
    tagline: 'Win three star-card duels with Jingjing and light the whole starrail!',
    start: '▶ Start the duel', howTitle: 'How to play',
    how: [
      '3 energy each turn, hand refills to 5. Click a card (or press 1–8), E ends the turn.',
      'Play same-colour cards back to back to chain: each level adds +2 damage / shield / healing. Order is strategy!',
      'The icon over your opponent is its next move — read it, then attack, shield or heal.',
      'Win a stage to heal 8 HP and draft 1 of 3 new cards into your deck. Win all three!',
    ],
    stage: 'Stage {n}', energy: 'Energy', chain: 'Chain', chainHint: 'Play another {color} card: chain +2!',
    deck: 'Deck', discard: 'Discard', endTurn: 'End turn ⏎', yourTurn: "Jingjing's turn",
    intentAttack: 'Intent: attack {n}', intentCharge: 'Intent: CHARGED hit {n}!', intentShield: 'Intent: shield {n}', intentHeal: 'Intent: heal {n}',
    foeHand: "Opponent's hand", shield: 'Shield', hp: 'HP',
    winStage: 'Stage clear! 🎉', rewardPick: 'Draft one new card into your deck (+8 HP healed)',
    victory: 'The Starrail Shines! 🏆', victoryLine: 'Jingjing lit the whole starrail — every star tonight twinkles for you.',
    defeat: 'The starlight dims…', defeatLine: 'Jingjing hugs her cards: "One more game. I\'ll stay with you."',
    again: '↻ Play again', stats: '{turns} turns · best chain ×{chain} · {dmg} damage · {cards} cards played',
    keys: 'Number keys play cards · E end turn · L language · M mute',
    logPlay: 'Played "{name}"', logChain: 'Chain ×{n}!', logFoeHit: '{name} deals {n} damage',
    logBlocked: 'Shield blocked {n}', logFoeShield: '{name} raises a shield', logFoeHeal: '{name} heals',
    notEnough: 'Not enough energy',
  },
};

export function fill(template, vars) {
  return template.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
}

export class UI {
  constructor(game, lang = 'zh') {
    this.game = game;
    this.lang = lang;
    this.screen = document.getElementById('screen');
    this.busy = false;
    this.lastEvent = '';
    this.mood = 'smile';
  }

  t(key, vars) { return fill(TEXT[this.lang][key], vars || {}); }

  cardHTML(id, index = -1, extra = '') {
    const card = CARDS[id];
    const [name, desc] = card[this.lang];
    const color = COLORS[card.color];
    const playable = index >= 0 && this.game.canPlay(index);
    const chainGlow = index >= 0 && this.game.chainColor === card.color && this.game.chainLevel >= 0 && this.game.stats.cardsPlayed > 0 && this.game.chainColor;
    return `<button type="button" class="card color-${card.color} ${playable ? 'playable' : ''} ${chainGlow ? 'chain-glow' : ''} ${extra}"
      ${index >= 0 ? `data-hand="${index}"` : ''} aria-label="${name}">
      <span class="card-cost" title="${this.t('energy')}">${card.cost}</span>
      <span class="card-shape">${color.shape}</span>
      <span class="card-icon">${card.icon}</span>
      <span class="card-name">${name}</span>
      <span class="card-desc">${desc}</span>
      <span class="card-color">${color[this.lang]} ${color.shape}</span>
      ${index >= 0 ? `<span class="card-key">${index + 1}</span>` : ''}
    </button>`;
  }

  hpBar(hp, max, shield) {
    const pct = Math.max(0, Math.round((hp / max) * 100));
    return `<div class="hpbar"><div class="hpfill" style="width:${pct}%"></div>
      <span class="hptext">❤ ${hp} / ${max}${shield ? ` · ${this.t('shield')} ${shield}` : ''}</span></div>`;
  }

  renderPips() {
    const pips = document.getElementById('stage-pips');
    pips.innerHTML = OPPONENTS.map((o, i) => {
      const state = this.game.phase === 'victory' || i < this.game.stage ? 'done'
        : i === this.game.stage && this.game.phase !== 'title' ? 'now' : '';
      return `<span class="pip ${state}" title="${o[this.lang === 'zh' ? 'zh' : 'en']}">${i < this.game.stage || this.game.phase === 'victory' ? '★' : '☆'}</span>`;
    }).join('<span class="pip-line"></span>');
  }

  render() {
    this.renderPips();
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = this.t(el.dataset.i18n); });
    document.getElementById('hintbar').textContent = this.t('keys');
    const phase = this.game.phase;
    if (phase === 'title') this.renderTitle();
    else if (phase === 'battle') this.renderBattle();
    else if (phase === 'reward') this.renderReward();
    else this.renderEnd(phase === 'victory');
  }

  renderTitle() {
    const foes = OPPONENTS.map((o, i) => `<div class="foe-preview">
      <div class="foe-art small">${opponentSVG(o.id)}</div>
      <div class="foe-name">${this.t('stage', { n: i + 1 })}<br>${o[this.lang]}</div>
      <div class="foe-hp">❤ ${o.hp}</div></div>`).join('');
    this.screen.innerHTML = `<section class="title-screen">
      <div class="title-hero">${jingjingSVG('win')}</div>
      <div class="title-main">
        <h1>${this.t('title')}</h1>
        <div class="subtitle">${this.t('subtitle')}</div>
        <p class="tagline">${this.t('tagline')}</p>
        <button id="btn-start" class="big-btn" type="button">${this.t('start')}</button>
        <div class="how-box"><h2>${this.t('howTitle')}</h2>
          <ul>${TEXT[this.lang].how.map((h) => `<li>${h}</li>`).join('')}</ul></div>
      </div>
      <div class="foe-row">${foes}</div>
    </section>`;
    document.getElementById('btn-start').addEventListener('click', () => {
      sfx.win(); this.game.startStage(0); this.lastEvent = ''; this.render();
    });
  }

  intentHTML() {
    const intent = this.game.intent;
    const map = { attack: 'intentAttack', charge: 'intentCharge', shield: 'intentShield', heal: 'intentHeal' };
    const icon = { attack: '⚔️', charge: '💥', shield: '🛡', heal: '💚' }[intent.kind];
    return `<div class="intent intent-${intent.kind}">${icon} ${this.t(map[intent.kind], { n: intent.amount })}</div>`;
  }

  renderBattle() {
    const g = this.game;
    const foe = g.foe;
    const foeBacks = Array.from({ length: 4 }, () => `<div class="card-back">${cardBackSVG()}</div>`).join('');
    const hand = g.hand.map((id, i) => this.cardHTML(id, i)).join('');
    const chain = g.chainColor
      ? `<div class="chain-meter">🔗 ${this.t('chain')} ×${g.chainLevel + 1} <span>${this.t('chainHint', { color: COLORS[g.chainColor][this.lang] })}</span></div>`
      : `<div class="chain-meter dim">🔗 ${this.t('chain')} —</div>`;
    this.screen.innerHTML = `<section class="battle">
      <div class="side foe-side">
        <div class="fighter" id="foe-fighter">
          ${this.intentHTML()}
          <div class="fighter-art">${opponentSVG(foe.id)}</div>
          <div class="fighter-name">${foe[this.lang]}</div>
          ${this.hpBar(foe.hp, foe.maxHp, foe.shield)}
          <div class="speech">「${foe[this.lang === 'zh' ? 'zhLine' : 'enLine']}」</div>
        </div>
        <div class="foe-hand"><div class="pile-label">${this.t('foeHand')}</div><div class="backs">${foeBacks}</div></div>
      </div>
      <div class="table-center">
        <div class="stage-banner">★ ${this.t('stage', { n: g.stage + 1 })} / 3 · ${this.t('yourTurn')}</div>
        ${chain}
        <div class="event-log">${this.lastEvent || '&nbsp;'}</div>
        <div class="piles">
          <div class="pile"><div class="card-back mini">${cardBackSVG()}</div><span>${this.t('deck')} ${g.drawPile.length}</span></div>
          <div class="energy-orbs" title="${this.t('energy')}">${'●'.repeat(Math.min(g.energy, 6))}${'○'.repeat(Math.max(0, 3 - g.energy))}<b>${g.energy}</b></div>
          <div class="pile"><div class="discard-pile">🗂</div><span>${this.t('discard')} ${g.discardPile.length}</span></div>
        </div>
        <button id="btn-end" class="big-btn end-btn" type="button">${this.t('endTurn')}</button>
      </div>
      <div class="side player-side">
        <div class="fighter" id="player-fighter">
          <div class="fighter-art">${jingjingSVG(this.mood)}</div>
          <div class="fighter-name">鲸鲸 Jingjing</div>
          ${this.hpBar(g.playerHp, g.playerMaxHp, g.playerShield)}
        </div>
      </div>
      <div class="hand-row">${hand}</div>
    </section>`;
    this.screen.querySelectorAll('[data-hand]').forEach((el) => {
      el.addEventListener('click', () => this.playFromHand(Number(el.dataset.hand), el));
    });
    document.getElementById('btn-end').addEventListener('click', () => this.endTurn());
  }

  floatText(text, targetId, cls = '') {
    const target = document.getElementById(targetId);
    const fx = document.getElementById('fx');
    if (!target || !fx) return;
    const r = target.getBoundingClientRect();
    const el = document.createElement('div');
    el.className = `float-text ${cls}`;
    el.textContent = text;
    el.style.left = `${r.left + r.width / 2}px`;
    el.style.top = `${r.top + 40}px`;
    fx.appendChild(el);
    setTimeout(() => el.remove(), 1300);
  }

  playFromHand(index, el) {
    if (this.busy) return;
    if (!this.game.canPlay(index)) {
      this.lastEvent = this.t('notEnough');
      el?.classList.add('shake');
      sfx.hurt();
      setTimeout(() => this.render(), 350);
      return;
    }
    const event = this.game.playCard(index);
    if (!event) return;
    sfx.play(event.chain);
    if (event.damage) { sfx.hit(); this.floatText(`-${event.damage}`, 'foe-fighter', 'dmg'); }
    if (event.healed) { sfx.heal(); this.floatText(`+${event.healed} ❤`, 'player-fighter', 'heal'); }
    if (event.shielded) { sfx.shield(); this.floatText(`+${event.shielded} 🛡`, 'player-fighter', 'shield'); }
    this.mood = event.chain >= 1 ? 'win' : 'smile';
    this.lastEvent = this.t('logPlay', { name: event.card[this.lang][0] })
      + (event.chain >= 1 ? ` · ${this.t('logChain', { n: event.chain + 1 })}` : '');
    if (this.game.phase === 'reward' || this.game.phase === 'victory') sfx.win();
    this.render();
  }

  endTurn() {
    if (this.busy || this.game.phase !== 'battle') return;
    this.busy = true;
    const event = this.game.endTurn();
    if (event) {
      const foeName = this.game.foe[this.lang];
      if (event.damage > 0) {
        sfx.hurt(); this.mood = 'hurt';
        this.lastEvent = this.t('logFoeHit', { name: foeName, n: event.damage });
      } else if (event.blocked > 0) {
        sfx.shield(); this.mood = 'smile';
        this.lastEvent = this.t('logBlocked', { n: event.blocked });
      } else if (event.intent.kind === 'shield') this.lastEvent = this.t('logFoeShield', { name: foeName });
      else if (event.intent.kind === 'heal') this.lastEvent = this.t('logFoeHeal', { name: foeName });
      else this.lastEvent = '';
    }
    if (this.game.phase === 'defeat') sfx.lose();
    else sfx.draw();
    this.render();
    if (event?.damage > 0) this.floatText(`-${event.damage}`, 'player-fighter', 'dmg');
    setTimeout(() => { this.busy = false; this.mood = 'smile'; }, 450);
  }

  renderReward() {
    const g = this.game;
    const choices = g.rewardChoices.map((id) =>
      `<div class="reward-choice" data-reward="${id}">${this.cardHTML(id, -1, 'reward-card')}</div>`).join('');
    this.screen.innerHTML = `<section class="reward-screen">
      <div class="end-hero">${jingjingSVG('win')}</div>
      <h1 class="win-title">${this.t('winStage')}</h1>
      <p class="tagline">${this.t('rewardPick')}</p>
      <div class="reward-row">${choices}</div>
      <div class="stats-line">${this.t('stats', { turns: g.stats.turns, chain: g.stats.maxChain, dmg: g.stats.damageDealt, cards: g.stats.cardsPlayed })}</div>
    </section>`;
    this.screen.querySelectorAll('[data-reward]').forEach((el) => {
      el.addEventListener('click', () => {
        sfx.win(); this.game.pickReward(el.dataset.reward); this.lastEvent = ''; this.render();
      });
    });
  }

  renderEnd(won) {
    const g = this.game;
    this.screen.innerHTML = `<section class="end-screen ${won ? 'won' : 'lost'}">
      <div class="end-hero">${jingjingSVG(won ? 'win' : 'hurt')}</div>
      <h1 class="${won ? 'win-title' : 'lose-title'}">${won ? this.t('victory') : this.t('defeat')}</h1>
      <p class="tagline">${won ? this.t('victoryLine') : this.t('defeatLine')}</p>
      <div class="stats-line">🏆 ${this.t('stats', { turns: g.stats.turns, chain: g.stats.maxChain, dmg: g.stats.damageDealt, cards: g.stats.cardsPlayed })}</div>
      <div class="end-stars">${'★'.repeat(won ? 3 : g.stage)}${'☆'.repeat(won ? 0 : 3 - g.stage)}</div>
      <button id="btn-again" class="big-btn" type="button">${this.t('again')}</button>
    </section>`;
    document.getElementById('btn-again').addEventListener('click', () => {
      sfx.click();
      const fresh = new g.constructor();
      Object.assign(g, fresh);
      this.lastEvent = '';
      this.render();
    });
  }
}
