/**
 * Persona 5 Royal Confidant answer-position guide.
 *
 * This file records the recommended in-game answer POSITION for each relevant
 * conversation prompt, plus the Royal post-hangout phone-call answer position.
 * It intentionally does not reproduce Atlus dialogue verbatim. "*" means the
 * source guide reports that any answer is fine for affinity.
 *
 * rank strings follow: "1 2 * t1" = prompt 1 -> option 1, prompt 2 -> option 2,
 * prompt 3 -> any option, then Royal phone call -> option 1.
 */

const GUIDE_URLS = {
  ann: "https://www.rpgsite.net/feature/9381-persona-5-royal-ann-confidant-guide-lovers-choices-romance-gifts",
  ryuji: "https://www.rpgsite.net/feature/5471-persona-5-royal-ryuji-confidant-guide-chariot-choices-unlocks",
  makoto: "https://www.rpgsite.net/feature/9378-persona-5-royal-makoto-confidant-guide-priestess-choices-romance-gifts",
  yusuke: "https://www.rpgsite.net/feature/9380-persona-5-yusuke-confidant-guide-emperor-choices-unlocks",
  futaba: "https://www.rpgsite.net/feature/9382-persona-5-royal-futaba-confidant-guide-hermit-choices-romance-gifts",
  haru: "https://www.rpgsite.net/feature/9379-persona-5-royal-haru-confidant-guide-empress-choices-romance-gifts",
  kasumi: "https://www.rpgsite.net/feature/9599-persona-5-royal-kasumi-confidant-guide-faith-choices-romance-gifts",
  akechi: "https://www.rpgsite.net/feature/9601-persona-5-royal-akechi-confidant-guide-justice-choices-unlocks",
  strength: "https://www.rpgsite.net/feature/5486-persona-5-royal-strength-confidant-fusion-solutions-guide",
  kawakami: "https://www.rpgsite.net/feature/5473-persona-5-royal-kawakami-confidant-guide-temperance-choices-romance-gifts",
  takemi: "https://www.rpgsite.net/feature/9384-persona-5-royal-takemi-confidant-guide-death-choices-romance-gifts",
  ohya: "https://www.rpgsite.net/feature/9387-persona-5-royal-ohya-confidant-guide-devil-choices-romance-gifts",
  shinya: "https://www.rpgsite.net/feature/5475-persona-5-royal-oda-confidant-guide-tower-choices-unlock-list",
  sojiro: "https://www.rpgsite.net/feature/5478-persona-5-royal-sojiro-confidant-guide-hierophant-choices",
  hifumi: "https://www.rpgsite.net/feature/9388-persona-5-royal-hifumi-confidant-guide-star-choices-romance-unlock-gifts",
  yoshida: "https://www.rpgsite.net/feature/5476-persona-5-royal-yoshida-confidant-guide-sun-link-choices-unlock",
  chihaya: "https://www.rpgsite.net/feature/5472-persona-5-royal-chihaya-confidant-guide-fortune-choices-romance",
  iwai: "https://www.rpgsite.net/feature/9383-persona-5-royal-iwai-confidant-guide-hanged-man-choices-unlock-list",
  mishima: "https://www.rpgsite.net/feature/9385-persona-5-royal-mishima-confidant-guide-moon-choices-answers",
  maruki: "https://www.rpgsite.net/feature/9598-persona-5-royal-maruki-confidant-choices-guide-the-councillor",
  automatic: "https://www.rpgsite.net/feature/5469-persona-5-guide-confidant-choices-unlocks-for-fool-magician-judgement-igor-morgana-sae",
};

// Each sequence stores the recommended choice position for the rank-up scene.
// A is friendship route and R is romance route where the rank 9 decision differs.
const rawGuides = {
  "p5-ann": {
    key: "ann", name: "Ann Takamaki", arcana: "Lovers", type: "conversation", romance: true,
    ranks: {
      2: "2 2 2 2 t2", 3: "* * * * 3 * * 2 2 t1", 4: "1 2 1 1 3 t1",
      5: "2 2 1 * *", 6: "1 * * 3 t2", 7: "2 * * 2 t1", 8: "2 1 * 2 t3",
      "9A": "* * 2 2", "9R": "* * 2 1 * t2"
    }
  },
  "p5-ryuji": {
    key: "ryuji", name: "Ryuji Sakamoto", arcana: "Chariot", type: "conversation",
    ranks: {
      2: "1 * 1 t3", 3: "1 1 t1", 4: "2 1", 5: "2 1 2 t1", 6: "3 1 1 * * t3",
      7: "2 1", 8: "* 1 1 2 t2", 9: "1 3 2 1 t1"
    }
  },
  "p5-makoto": {
    key: "makoto", name: "Makoto Niijima", arcana: "Priestess", type: "conversation", romance: true,
    intro: "All three responses in the introductory scene award the same affinity (+3).",
    ranks: {
      2: "1 2 * t1", 3: "1 2 t1", 4: "1 * * 1 3", 5: "3 1 t3", 6: "3 * * t1",
      7: "* * * 3 2 2 1 t1", 8: "1 1", "9A": "2 1 2 1 1 t1", "9R": "2 1 2 1 2 1 t1"
    }
  },
  "p5-haru": {
    key: "haru", name: "Haru Okumura", arcana: "Empress", type: "conversation", romance: true,
    ranks: {
      2: "3 3 1 t3", 3: "3 1 2 t1", 4: "3 3 2 3 3 t3", 5: "2 3 3 t3", 6: "3 1 3 * 2 t1",
      7: "* 3 3 2 t2", 8: "1 2 2 t3", "9A": "* 3 2 1 t2", "9R": "* 3 2 2 t2"
    }
  },
  "p5-yusuke": {
    key: "yusuke", name: "Yusuke Kitagawa", arcana: "Emperor", type: "conversation",
    intro: "Choose option 3 for the highest affinity (+3); options 1 and 2 are lower-value alternatives (+2).",
    ranks: { 2: "2 1 t1", 3: "3 * 2 2 t1", 4: "3 1 t1", 5: "3 1 t3", 6: "1 * * 3 t1", 7: "* 2 1 t1", 8: "3 3", 9: "1 1" }
  },
  "p5-sojiro": {
    key: "sojiro", name: "Sojiro Sakura", arcana: "Hierophant", type: "conversation",
    intro: "Choose option 1 in the key opening exchange for +3 affinity.",
    ranks: { 2: "1 2 1 t1", 3: "1 2 t3", 4: "1 2 t1", 5: "3 2 1 t2", 6: "3 3 1 t3", 7: "1 * * t3", 8: "2 2", 9: "1 2 t2" }
  },
  "p5-futaba": {
    key: "futaba", name: "Futaba Sakura", arcana: "Hermit", type: "conversation", romance: true,
    ranks: {
      2: "2 1 1 t1", 3: "3 1 t3", 4: "2 * 3 t3", 5: "* 1 3 t1", 6: "2 1 * t1",
      7: "2 1", 8: "1 1 * t3", "9A": "1 2 2 1 t3", "9R": "1 2 2 2 * * * t3"
    }
  },
  "p5-chihaya": {
    key: "chihaya", name: "Chihaya Mifune", arcana: "Fortune", type: "conversation", romance: true,
    ranks: { 2: "3 2 2 t1", 3: "2 1 *", 4: "* 3 * * * t2", 5: "1 * *", 6: "* * * 3 t2", 7: "3 t1", 8: "2 3 2 t2", "9A": "* 2 1 t1", "9R": "* 2 2 t1" }
  },
  "p5-iwai": {
    key: "iwai", name: "Munehisa Iwai", arcana: "Hanged Man", type: "conversation",
    ranks: {
      2: "* * * 3", 3: "* 1 3 *", 4: "* * * 3 t1", 5: "* 2 3 t1", 6: "* * 2 3 t1",
      7: "2 2 * t1", 7.5: "2 1 *", 8: "2 2 t1", 9: "3 * * * 2 1 t1"
    }
  },
  "p5-takemi": {
    key: "takemi", name: "Tae Takemi", arcana: "Death", type: "conversation", romance: true,
    intro: "Choose option 2 for +3 affinity; options 1 and 3 award +2.",
    ranks: {
      2: "1 1 t1", 3: "* * 1 t1", 4: "2 1 t1", 5: "* * 1 t1", 6: "* * 2 t1",
      7: "2 * 1 3", 7.5: "* 3 * * *", 8: "* 2 1 t1", "9A": "3 * 1 1 2 t3", "9R": "3 * 1 1 1 t2"
    }
  },
  "p5-kawakami": {
    key: "kawakami", name: "Sadayo Kawakami", arcana: "Temperance", type: "conversation", romance: true,
    ranks: {
      2: "1 2 * * t2", 3: "1 * 2 * t1", 4: "* 1 3 *", 5: "1 1 * * * t3", 6: "2 1 * t3",
      7: "3 3 *", 8: "3 2 * * 2 2 t3", "9A": "1 1 2 1 t2", "9R": "1 1 2 2 2"
    }
  },
  "p5-ohya": {
    key: "ohya", name: "Ichiko Ohya", arcana: "Devil", type: "conversation", romance: true,
    ranks: {
      2: "3 * 2", 3: "3 * * 3", 4: "* 1 * t1", 5: "* * * 2 t1", 6: "* 1 2 1 t3",
      7: "* 2 2 t1", 7.5: "2 *", 8: "* * * 3 t1", "9A": "* 2 1 * 2", "9R": "* 2 1 * 1 1 t1"
    }
  },
  "p5-shinya": {
    key: "shinya", name: "Shinya Oda", arcana: "Tower", type: "conversation",
    intro: "After the initial rank-up, choose option 1 in the follow-up exchange for +3 affinity.",
    ranks: { 2: "2 2 2 3 t1", 3: "* * * 1 t1", 4: "3 2", 5: "1 2 2 t1", 6: "* * 2 2 t1", 7: "* * * *", 8: "2 3 * 1", 9: "1 3 1 t3" }
  },
  "p5-hifumi": {
    key: "hifumi", name: "Hifumi Togo", arcana: "Star", type: "conversation", romance: true,
    ranks: {
      2: "1 * 3", 3: "1 2 t1", 4: "3 2 t1", 5: "2 2 t2", 6: "2 3 t2", 7: "3 2", 7.5: "* 1 * *",
      8: "3 *", "9A": "1 3 1 t3", "9R": "1 3 2 1 t3"
    }
  },
  "p5-mishima": {
    key: "mishima", name: "Yuuki Mishima", arcana: "Moon", type: "conversation",
    ranks: {}, note: "His hangout responses affect affinity, but rank availability is also gated by completing Mementos requests."
  },
  "p5-yoshida": {
    key: "yoshida", name: "Toranosuke Yoshida", arcana: "Sun", type: "conversation",
    ranks: {}, note: "Yoshida has affinity-relevant conversation choices. His Confidant becomes unavailable after November 13, so finish the route before then."
  },
  "p5-sae": {
    key: "automatic", name: "Sae Niijima", arcana: "Judgement", type: "automatic",
    ranks: {}, note: "Story/interrogation progression. Protect your teammates when questioned."
  },
  "p5-igor": {
    key: "automatic", name: "Igor", arcana: "Fool", type: "automatic",
    ranks: {}, note: "Ranks advance automatically with the main story; no answer selection required."
  },
  "p5-morgana": {
    key: "automatic", name: "Morgana", arcana: "Magician", type: "automatic",
    ranks: {}, note: "Ranks advance automatically with the main story; no answer selection required."
  },
  "p5-twins": {
    key: "strength", name: "Caroline & Justine", arcana: "Strength", type: "fusion",
    ranks: {}, note: "Not a dialogue route: complete the Velvet Room fusion requests listed below."
  },
  "p5-yoshizawa": {
    key: "kasumi", name: "Kasumi Yoshizawa", arcana: "Faith", type: "conversation",
    ranks: {
      2: "1 1 * * * t1", 3: "1 2 1 2 * * * 1 *", 4: "2 1 * 1 * 1 * 1 2 t1", 5: "1 * 2 * 2 1 * t3",
      6: "* t2", 7: "* * 1 1 * 1 t3", 8: "1 * 2 * * 3 * * 2 t3", "9A": "* 1 1 1 3 3 * 1 3 t1",
      "9R": "* 1 1 1 3 3 * 2 1 3 t1"
    }
  },
  "p5-akechi": {
    key: "akechi", name: "Goro Akechi", arcana: "Justice", type: "conversation",
    ranks: {
      2: "1 * 1 * 3 t3", 3: "* 1 * * * t2", 4: "* 3 1 1 * 2 t2", 5: "* 1 1 * t1",
      6: "3 2 1 1 2 1 t3", 7: "2 * * 2 * 1 t3", 8: "* * * * * 1 2 1"
    }, note: "Ranks 9 and 10 are story-triggered after the Cruiser events; the Justice deadline is important for Royal's third semester route."
  },
  "p5-maruki": {
    key: "maruki", name: "Takuto Maruki", arcana: "Councillor", type: "conversation",
    ranks: {
      2: "2 * 1 * 1", 3: "1 1 * 3 1 t1", 4: "* 1 3 * 1 1 t1", 5: "1 * 3 2 2 t1",
      6: "2 1 * 3 * * t1", 7: "3 2 1 3", 8: "2 1 1 3 1 1 * t1", 9: "* 1"
    }, note: "Rank 9 must be reached by November 17; rank 10 is story-triggered on November 18."
  }
};

const FUSION_REQUESTS = [
  { rank: 1, persona: "Jack Frost", skill: "Mabufu" },
  { rank: 2, persona: "Ame-no-Uzume", skill: "Frei" },
  { rank: 3, persona: "Flauros", skill: "Tarukaja" },
  { rank: 4, persona: "Phoenix", skill: "Counter" },
  { rank: 5, persona: "Setanta", skill: "Rakukaja" },
  { rank: 6, persona: "Neko Shogun", skill: "Dekaja" },
  { rank: 7, persona: "Lachesis", skill: "Tetraja" },
  { rank: 8, persona: "Hecatoncheires", skill: "Masukunda" },
  { rank: 9, persona: "Bugs", skill: "Samarecarm" },
  { rank: 10, persona: "Seth", skill: "High Counter" },
];

function parseSequence(sequence = "") {
  const tokens = sequence.trim() ? sequence.trim().split(/\s+/) : [];
  let phoneOption = null;
  if (tokens.length && /^t\d+$/i.test(tokens[tokens.length - 1])) {
    phoneOption = Number(tokens.pop().slice(1));
  }
  return {
    prompts: tokens.map((token, index) => ({
      prompt: index + 1,
      recommendedOption: token === "*" ? null : Number(token),
      anyOptionWorks: token === "*",
    })),
    phoneOption,
  };
}

export const P5R_ANSWER_GUIDES = Object.fromEntries(
  Object.entries(rawGuides).map(([id, guide]) => [
    id,
    {
      ...guide,
      source: GUIDE_URLS[guide.key] || GUIDE_URLS.automatic,
      ranks: Object.fromEntries(Object.entries(guide.ranks).map(([rank, sequence]) => [rank, parseSequence(sequence)])),
    },
  ]),
);

export { FUSION_REQUESTS };

export const P5R_ANSWER_GUIDE_NOTES = {
  answerPositions: "Option numbers refer to the order displayed in the original in-game conversation. A star means any response is fine for affinity.",
  matchingArcana: "Carry one Persona matching the Confidant's Arcana when meeting them to receive the affinity bonus. The guide source describes this as approximately a 1.5× multiplier.",
  phoneCalls: "The phone follow-up answer is Royal-exclusive. It is shown separately from the main conversation sequence.",
  source: "Per-character answer wording summaries, option positions, affinity values, and Royal phone follow-ups are cross-checked against the linked RPG Site Confidant guides.",
};
