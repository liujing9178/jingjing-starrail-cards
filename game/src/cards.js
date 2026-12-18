// Card catalogue: four star colours, each with its own shape so colour is never
// the only signal. Every card is original to this game.
export const COLORS = {
  azure: { shape: '★', zh: '星蓝', en: 'Azure' },
  rose:  { shape: '♥', zh: '樱粉', en: 'Rose' },
  gold:  { shape: '☾', zh: '月金', en: 'Gold' },
  mint:  { shape: '✦', zh: '薄荷', en: 'Mint' },
};

// kind: attack | shield | heal | draw | energy | combo (attack + draw)
// amount is the base number; chain bonus adds +2 per chain level to attack/heal/shield.
export const CARDS = {
  star_splash:  { color: 'azure', cost: 1, kind: 'attack', amount: 6,  icon: '💧',
    zh: ['星屑水花', '造成 6 点伤害'], en: ['Star Splash', 'Deal 6 damage'] },
  whale_song:   { color: 'azure', cost: 2, kind: 'attack', amount: 11, icon: '🐋',
    zh: ['鲸歌回响', '造成 11 点伤害'], en: ['Whale Song', 'Deal 11 damage'] },
  tide_guard:   { color: 'azure', cost: 1, kind: 'shield', amount: 8,  icon: '🫧',
    zh: ['潮汐守护', '获得 8 点护盾'], en: ['Tide Guard', 'Gain 8 shield'] },
  snack_break:  { color: 'rose',  cost: 1, kind: 'heal',   amount: 7,  icon: '🍮',
    zh: ['布丁时间', '恢复 7 点生命'], en: ['Pudding Break', 'Heal 7 HP'] },
  ribbon_twirl: { color: 'rose',  cost: 1, kind: 'attack', amount: 5,  icon: '🎀', draw: 1,
    zh: ['缎带回旋', '造成 5 点伤害，抽 1 张牌'], en: ['Ribbon Twirl', 'Deal 5 damage, draw 1'] },
  warm_hug:     { color: 'rose',  cost: 2, kind: 'heal',   amount: 13, icon: '🧸',
    zh: ['暖暖抱抱', '恢复 13 点生命'], en: ['Warm Hug', 'Heal 13 HP'] },
  comet_dash:   { color: 'gold',  cost: 1, kind: 'attack', amount: 7,  icon: '☄️',
    zh: ['彗星冲刺', '造成 7 点伤害'], en: ['Comet Dash', 'Deal 7 damage'] },
  moon_ticket:  { color: 'gold',  cost: 0, kind: 'draw',   amount: 2,  icon: '🎫',
    zh: ['月台车票', '抽 2 张牌'], en: ['Moon Ticket', 'Draw 2 cards'] },
  star_lantern: { color: 'gold',  cost: 1, kind: 'energy', amount: 2,  icon: '🏮',
    zh: ['星灯续航', '获得 2 点能量'], en: ['Star Lantern', 'Gain 2 energy'] },
  mint_breeze:  { color: 'mint',  cost: 1, kind: 'shield', amount: 6,  icon: '🍃', draw: 1,
    zh: ['薄荷晚风', '获得 6 点护盾，抽 1 张牌'], en: ['Mint Breeze', 'Gain 6 shield, draw 1'] },
  sprout_guard: { color: 'mint',  cost: 2, kind: 'shield', amount: 14, icon: '🌱',
    zh: ['嫩芽结界', '获得 14 点护盾'], en: ['Sprout Ward', 'Gain 14 shield'] },
  double_star:  { color: 'mint',  cost: 2, kind: 'combo',  amount: 9,  icon: '✨', draw: 2,
    zh: ['双子星闪', '造成 9 点伤害，抽 2 张牌'], en: ['Twin Stars', 'Deal 9 damage, draw 2'] },
  // Reward-only cards, offered after each stage win (deck building).
  supernova:    { color: 'gold',  cost: 3, kind: 'attack', amount: 20, icon: '🌟', rare: true,
    zh: ['超新星绽放', '造成 20 点伤害'], en: ['Supernova Bloom', 'Deal 20 damage'] },
  deep_current: { color: 'azure', cost: 2, kind: 'combo',  amount: 12, icon: '🌊', draw: 2, rare: true,
    zh: ['深海暖流', '造成 12 点伤害，抽 2 张牌'], en: ['Deep Current', 'Deal 12 damage, draw 2'] },
  starlight_tea:{ color: 'rose',  cost: 1, kind: 'heal',   amount: 10, icon: '🍵', draw: 1, rare: true,
    zh: ['星光热茶', '恢复 10 点生命，抽 1 张牌'], en: ['Starlight Tea', 'Heal 10 HP, draw 1'] },
  aurora_veil:  { color: 'mint',  cost: 2, kind: 'shield', amount: 12, icon: '🌌', draw: 2, rare: true,
    zh: ['极光帷幕', '获得 12 点护盾，抽 2 张牌'], en: ['Aurora Veil', 'Gain 12 shield, draw 2'] },
  meteor_shower:{ color: 'gold',  cost: 2, kind: 'attack', amount: 8,  icon: '🌠', hits: 2, rare: true,
    zh: ['流星雨', '造成 8 点伤害两次'], en: ['Meteor Shower', 'Deal 8 damage twice'] },
  whale_dive:   { color: 'azure', cost: 3, kind: 'attack', amount: 17, icon: '🐳', rare: true,
    zh: ['鲸跃星海', '造成 17 点伤害'], en: ['Whale Dive', 'Deal 17 damage'] },
};

export const STARTER_DECK = [
  'star_splash', 'star_splash', 'whale_song', 'tide_guard', 'tide_guard',
  'snack_break', 'ribbon_twirl', 'comet_dash', 'comet_dash', 'moon_ticket',
  'mint_breeze', 'sprout_guard', 'double_star', 'star_lantern',
];

export const REWARD_POOL = [
  'supernova', 'deep_current', 'starlight_tea', 'aurora_veil', 'meteor_shower', 'whale_dive',
];

// Three opponents. Intent patterns are readable and telegraphed: the player
// always sees what comes next and can shield, heal or race it.
export const OPPONENTS = [
  { id: 'mochi', hp: 34, zh: '便利店小猫 · 麻薯', en: 'Mochi, the Shop Cat',
    zhLine: '喵？星星糖要先过我这关！', enLine: 'Mew? Star candy goes through me first!',
    pattern: [
      { kind: 'attack', amount: 7 }, { kind: 'attack', amount: 9 },
      { kind: 'shield', amount: 8 }, { kind: 'attack', amount: 12 },
    ] },
  { id: 'conductor', hp: 50, zh: '校园列车长 · 夜枭先生', en: 'Mr. Nightowl, Conductor',
    zhLine: '末班星轨列车，查票啦——', enLine: 'Last starrail train. Tickets, please—',
    pattern: [
      { kind: 'attack', amount: 10 }, { kind: 'charge', amount: 18 },
      { kind: 'shield', amount: 12 }, { kind: 'attack', amount: 13 },
      { kind: 'heal', amount: 10 },
    ] },
  { id: 'warden', hp: 70, zh: '星轨守望者 · 澜', en: 'Lan, Warden of the Starrail',
    zhLine: '想点亮整条星轨？让我看看你的连锁。', enLine: 'Light the whole starrail? Show me your chain.',
    pattern: [
      { kind: 'attack', amount: 13 }, { kind: 'shield', amount: 14 },
      { kind: 'charge', amount: 22 }, { kind: 'attack', amount: 15 },
      { kind: 'heal', amount: 12 }, { kind: 'attack', amount: 17 },
    ] },
];
