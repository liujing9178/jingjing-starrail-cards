// Pure game rules: deck, energy, star-colour chains, telegraphed intents,
// three stages with a pick-one reward between them. No DOM in here.
import { CARDS, STARTER_DECK, REWARD_POOL, OPPONENTS } from './cards.js';

export function makeRng(seed) {
  let s = (seed >>> 0) || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

export class Game {
  constructor(seed = Date.now() % 2147483647) {
    this.rng = makeRng(seed);
    this.stage = 0;
    this.deckList = [...STARTER_DECK];
    this.playerHp = 38;
    this.playerMaxHp = 38;
    this.stats = { turns: 0, maxChain: 0, damageDealt: 0, cardsPlayed: 0 };
    this.phase = 'title'; // title | battle | reward | victory | defeat
    this.log = [];
  }

  shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(this.rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  startStage(stage = this.stage) {
    this.stage = stage;
    const foe = OPPONENTS[stage];
    this.foe = { ...foe, hp: foe.hp, maxHp: foe.hp, shield: 0, intentIndex: 0 };
    this.drawPile = this.shuffle(this.deckList);
    this.discardPile = [];
    this.hand = [];
    this.playerShield = 0;
    this.phase = 'battle';
    this.beginTurn(true);
  }

  get intent() { return this.foe.pattern[this.foe.intentIndex % this.foe.pattern.length]; }

  drawCards(n) {
    for (let i = 0; i < n && this.hand.length < 8; i++) {
      if (!this.drawPile.length) {
        if (!this.discardPile.length) break;
        this.drawPile = this.shuffle(this.discardPile);
        this.discardPile = [];
      }
      this.hand.push(this.drawPile.pop());
    }
  }

  beginTurn(first = false) {
    if (!first) this.playerShield = Math.floor(this.playerShield / 2); // shield fades
    this.energy = 3;
    this.chainColor = null;
    this.chainLevel = 0;
    this.stats.turns += first ? 0 : 1;
    if (first) this.stats.turns += 1;
    this.drawCards(Math.max(0, 5 - this.hand.length));
  }

  canPlay(index) {
    const card = CARDS[this.hand[index]];
    return this.phase === 'battle' && card && card.cost <= this.energy;
  }

  // Returns an event describing what happened, for animation and sound.
  playCard(index) {
    if (!this.canPlay(index)) return null;
    const id = this.hand.splice(index, 1)[0];
    const card = CARDS[id];
    this.energy -= card.cost;
    this.stats.cardsPlayed += 1;
    if (card.color === this.chainColor) this.chainLevel += 1;
    else { this.chainColor = card.color; this.chainLevel = 0; }
    this.stats.maxChain = Math.max(this.stats.maxChain, this.chainLevel + 1);
    const bonus = this.chainLevel * 2;
    const event = { id, card, chain: this.chainLevel, damage: 0, healed: 0, shielded: 0, drew: 0 };
    const hits = card.hits || 1;
    if (card.kind === 'attack' || card.kind === 'combo') {
      for (let h = 0; h < hits; h++) {
        const raw = card.amount + bonus;
        const blocked = Math.min(this.foe.shield, raw);
        this.foe.shield -= blocked;
        const dealt = raw - blocked;
        this.foe.hp -= dealt;
        event.damage += dealt;
        this.stats.damageDealt += dealt;
      }
    }
    if (card.kind === 'shield') {
      event.shielded = card.amount + bonus;
      this.playerShield += event.shielded;
    }
    if (card.kind === 'heal') {
      event.healed = Math.min(this.playerMaxHp - this.playerHp, card.amount + bonus);
      this.playerHp += event.healed;
    }
    if (card.kind === 'energy') this.energy += card.amount;
    const draw = (card.kind === 'draw' ? card.amount : 0) + (card.draw || 0);
    if (draw) { const before = this.hand.length; this.drawCards(draw); event.drew = this.hand.length - before; }
    this.discardPile.push(id);
    if (this.foe.hp <= 0) this.winStage();
    return event;
  }

  winStage() {
    this.foe.hp = 0;
    if (this.stage >= OPPONENTS.length - 1) { this.phase = 'victory'; return; }
    this.playerHp = Math.min(this.playerMaxHp, this.playerHp + 8);
    this.rewardChoices = this.shuffle(REWARD_POOL).slice(0, 3);
    this.phase = 'reward';
  }

  pickReward(id) {
    if (this.phase !== 'reward' || !this.rewardChoices.includes(id)) return false;
    this.deckList.push(id);
    this.startStage(this.stage + 1);
    return true;
  }

  // Opponent acts on its telegraphed intent. Returns an event.
  endTurn() {
    if (this.phase !== 'battle') return null;
    const intent = this.intent;
    this.foe.intentIndex += 1;
    const event = { intent, damage: 0, blocked: 0 };
    if (intent.kind === 'attack' || intent.kind === 'charge') {
      event.blocked = Math.min(this.playerShield, intent.amount);
      this.playerShield -= event.blocked;
      event.damage = intent.amount - event.blocked;
      this.playerHp -= event.damage;
    } else if (intent.kind === 'shield') {
      this.foe.shield += intent.amount;
    } else if (intent.kind === 'heal') {
      this.foe.hp = Math.min(this.foe.maxHp, this.foe.hp + intent.amount);
    }
    if (this.playerHp <= 0) { this.playerHp = 0; this.phase = 'defeat'; return event; }
    this.beginTurn();
    return event;
  }
}
