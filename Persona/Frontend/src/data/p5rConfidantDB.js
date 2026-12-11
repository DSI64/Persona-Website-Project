/**
 * Persona 5 Royal Confidant guide data.
 *
 * All rank themes and practice-response wording in this module are original
 * summaries written for this website. They are NOT verbatim game dialogue and
 * do not claim to reproduce every in-game answer or hidden point value.
 * Each entry links to a specialist reference for exact answer-by-answer routing.
 */
const practiceChoices = (name, theme) => ([
  {
    id: "empathize",
    label: `Acknowledge ${name}'s feelings`,
    detail: `Respond with empathy about ${theme.toLowerCase()}.`,
    style: "Supportive"
  },
  {
    id: "encourage",
    label: `Encourage ${name} to take the next step`,
    detail: "Offer practical encouragement without taking control of the decision.",
    style: "Encouraging"
  },
  {
    id: "lighten",
    label: "Try to lighten the mood",
    detail: "Use a gentler or more playful response to ease the conversation.",
    style: "Lighthearted"
  }
]);

const buildRanks = (entry) => entry.themes.map((theme, index) => {
  const rank = index + 1;
  const special = entry.kind === "automatic" ||
    (entry.kind === "hangout-story" && rank >= 9) ||
    (entry.kind === "hangout" && rank === 1 && entry.id === "p5-ryuji");

  return {
    rank,
    theme,
    mode: entry.kind === "automatic" || special ? "story" :
      entry.kind === "fusion" ? "fusion" :
      entry.kind === "mementos" ? "mementos" : "conversation",
    prompt: special
      ? "This stage advances through the story rather than a selectable hangout."
      : entry.kind === "fusion"
        ? "Review the Velvet Room request and bring the required fused Persona."
        : entry.kind === "mementos"
          ? "Check whether this stage requires its related Mementos request."
          : `Conversation focus: ${theme}.`,
    choices: (entry.kind === "automatic" || special || entry.kind === "fusion")
      ? []
      : practiceChoices(entry.name, theme)
  };
});

const rawConfidants = 
[
  {
    "id": "p5-igor",
    "name": "Igor",
    "arcana": "Fool",
    "kind": "automatic",
    "summary": "The Velvet Room master who oversees the protagonist's rehabilitation. His cooperation advances with the main story.",
    "availability": "Velvet Room / story progression",
    "requirements": "Begins with the story; ranks advance automatically.",
    "themes": [
      "The Velvet Room and the rehabilitation contract",
      "Early lessons in Persona fusion",
      "The first major change in the rehabilitation",
      "The Velvet Room's rules and purpose",
      "A deeper test of resolve",
      "The rehabilitation's growing stakes",
      "A major story turning point",
      "The truth behind the Velvet Room's instructions",
      "The final stages of the contract",
      "The rehabilitation reaches its conclusion"
    ],
    "source": "https://www.rpgsite.net/feature/5469-persona-5-guide-confidant-choices-unlocks-for-fool-magician-judgement-igor-morgana-sae",
    "note": "Story-driven. There are no player-selected hangout conversations for these rank increases."
  },
  {
    "id": "p5-morgana",
    "name": "Morgana",
    "arcana": "Magician",
    "kind": "automatic",
    "summary": "The Phantom Thieves' guide whose cooperation develops through story events and his search for his identity.",
    "availability": "Story progression",
    "requirements": "Advances automatically through the main story.",
    "themes": [
      "Morgana joins the team and teaches the basics",
      "Learning the Phantom Thieves' routines",
      "Morgana's confidence and place on the team",
      "His desire to prove his usefulness",
      "Tension about his identity",
      "A crisis of belonging",
      "A major turning point for Morgana",
      "The team confronts the fallout",
      "Morgana's role becomes clear",
      "Morgana's story reaches its resolution"
    ],
    "source": "https://www.rpgsite.net/feature/5469-persona-5-guide-confidant-choices-unlocks-for-fool-magician-judgement-igor-morgana-sae",
    "note": "Story-driven. No free-choice rank dialogue; the rank increases are automatic."
  },
  {
    "id": "p5-ryuji",
    "name": "Ryuji Sakamoto",
    "arcana": "Chariot",
    "kind": "hangout",
    "summary": "A fiercely loyal former track star who learns to move beyond his reputation and reconnect with what matters to him.",
    "availability": "Daytime; Shujin / arcade area (availability varies by day and story)",
    "requirements": "Begins automatically early in the story; later ranks are hangouts.",
    "themes": [
      "Ryuji's suspension from the track team",
      "His former teammates and unresolved resentment",
      "Being judged by his reputation",
      "The track team's future",
      "Learning to channel anger constructively",
      "What strength means beyond winning",
      "Repairing old friendships",
      "Ryuji's goals after school",
      "Taking responsibility for his choices",
      "A renewed sense of purpose and resolve"
    ],
    "source": "https://www.rpgsite.net/feature/5471-persona-5-royal-ryuji-confidant-guide-chariot-choices-unlocks"
  },
  {
    "id": "p5-makoto",
    "name": "Makoto Niijima",
    "arcana": "Priestess",
    "kind": "hangout",
    "romanceable": true,
    "summary": "The student council president who learns to make decisions for herself and build an identity beyond other people's expectations.",
    "availability": "After school; Shujin / Aoyama area",
    "requirements": "Knowledge 3 to begin; Charm 5 is needed for a later rank.",
    "themes": [
      "Makoto's friendship with Eiko",
      "Eiko's relationship and possible warning signs",
      "Makoto finding interests outside school",
      "Her idea of an ideal partner",
      "Learning to stand up for Eiko",
      "Makoto's future and personal goals",
      "Her changing view of adulthood",
      "Supporting her independent choices",
      "A decision about the relationship",
      "Makoto's confidence and second awakening"
    ],
    "source": "https://www.rpgsite.net/feature/9378-persona-5-royal-makoto-confidant-guide-priestess-choices-romance-gifts"
  },
  {
    "id": "p5-haru",
    "name": "Haru Okumura",
    "arcana": "Empress",
    "kind": "hangout",
    "romanceable": true,
    "summary": "A kind-hearted heiress who wants to shape her future and business on her own terms.",
    "availability": "School rooftop; daytime",
    "requirements": "Proficiency 5 to begin.",
    "themes": [
      "Haru's gardening hobby",
      "Coffee cultivation and business ideas",
      "Her plans for the company",
      "Learning about the people who work for her",
      "Her arranged-marriage concerns",
      "Taking ownership of her future",
      "Developing confidence as a leader",
      "Her hopes for the family business",
      "A personal relationship decision",
      "Haru's independent future and second awakening"
    ],
    "source": "https://www.rpgsite.net/feature/9379-persona-5-royal-haru-confidant-guide-empress-choices-romance-gifts"
  },
  {
    "id": "p5-yusuke",
    "name": "Yusuke Kitagawa",
    "arcana": "Emperor",
    "kind": "hangout",
    "summary": "An eccentric artist searching for authentic beauty after confronting exploitation by his former mentor.",
    "availability": "Underground Walkway / city locations",
    "requirements": "Proficiency 2 to begin.",
    "themes": [
      "Yusuke's struggle to find inspiration",
      "His view of beauty and artistic expression",
      "The cost of pursuing art",
      "His relationship with Madarame's legacy",
      "A new artistic challenge",
      "Learning from everyday people",
      "The role of emotion in art",
      "Yusuke's next creative direction",
      "The meaning of artistic freedom",
      "A new understanding of art and self"
    ],
    "source": "https://www.rpgsite.net/feature/9380-persona-5-yusuke-confidant-guide-emperor-choices-unlocks"
  },
  {
    "id": "p5-sojiro",
    "name": "Sojiro Sakura",
    "arcana": "Hierophant",
    "kind": "hangout",
    "summary": "The owner of Café Leblanc whose guarded exterior hides his loyalty to Futaba and the family he has chosen.",
    "availability": "Café Leblanc; evenings",
    "requirements": "Starts after the story introduces Leblanc; a later rank requires Kindness 5 and Futaba's story progress.",
    "themes": [
      "Sojiro's coffee lessons",
      "His guarded attitude toward the protagonist",
      "The café and its regular customers",
      "Futaba's place in Sojiro's life",
      "The past he shares with Wakaba",
      "The pressure surrounding Futaba",
      "Sojiro's fear of losing his family",
      "Standing up to people threatening Futaba",
      "Choosing to protect the family he built",
      "Sojiro accepting the protagonist as family"
    ],
    "source": "https://www.rpgsite.net/feature/5478-persona-5-royal-sojiro-confidant-guide-hierophant-choices"
  },
  {
    "id": "p5-ann",
    "name": "Ann Takamaki",
    "arcana": "Lovers",
    "kind": "hangout",
    "romanceable": true,
    "summary": "A compassionate model who works to build confidence, support Shiho, and define success for herself.",
    "availability": "Underground Mall, Shibuya; daytime",
    "requirements": "Kindness 2 to begin.",
    "themes": [
      "Ann's promise to improve as a model",
      "Her friendship with Shiho",
      "Building confidence after criticism",
      "Learning from other models",
      "Her own ambitions",
      "How best to support Shiho",
      "Her approach to modeling work",
      "Body confidence and self-image",
      "A relationship decision",
      "Ann's future and second awakening"
    ],
    "source": "https://www.rpgsite.net/feature/9381-persona-5-royal-ann-confidant-guide-lovers-choices-romance-gifts"
  },
  {
    "id": "p5-futaba",
    "name": "Futaba Sakura",
    "arcana": "Hermit",
    "kind": "hangout",
    "romanceable": true,
    "summary": "A gifted hacker gradually rebuilding her confidence and reconnecting with the world outside her room.",
    "availability": "Outside Café Leblanc and several city locations",
    "requirements": "Kindness 4 to begin; available after her Palace.",
    "themes": [
      "Futaba's first steps outside",
      "Her promise list",
      "Practicing ordinary social interactions",
      "A challenge involving crowds and public spaces",
      "Her memories of Wakaba",
      "The truth behind her guilt",
      "Building confidence through small victories",
      "Futaba's interests and future",
      "A relationship decision",
      "Futaba's self-acceptance and second awakening"
    ],
    "source": "https://www.rpgsite.net/feature/9382-persona-5-royal-futaba-confidant-guide-hermit-choices-romance-gifts"
  },
  {
    "id": "p5-chihaya",
    "name": "Chihaya Mifune",
    "arcana": "Fortune",
    "kind": "hangout",
    "romanceable": true,
    "summary": "A fortune teller who learns to reject fatalism and help people shape their own futures.",
    "availability": "Shinjuku; evenings",
    "requirements": "Purchase the Holy Stone for ¥100,000, then complete the related request.",
    "themes": [
      "Chihaya's claims about fate",
      "The Holy Stone and its influence",
      "A client who feels trapped by destiny",
      "Testing whether the future can change",
      "Chihaya's memories of her hometown",
      "The people exploiting her beliefs",
      "Helping her clients take action",
      "Chihaya questioning her own fortune-telling",
      "A relationship decision",
      "Chihaya choosing her own path"
    ],
    "source": "https://www.rpgsite.net/feature/5472-persona-5-royal-chihaya-confidant-guide-fortune-choices-romance"
  },
  {
    "id": "p5-twins",
    "name": "Caroline & Justine",
    "arcana": "Strength",
    "kind": "fusion",
    "summary": "The Velvet Room wardens judge the protagonist through Persona fusion tests rather than conventional hangouts.",
    "availability": "Velvet Room; any day",
    "requirements": "Available after the Velvet Room is introduced; bring Personas that satisfy each request.",
    "themes": [
      "First Persona fusion request",
      "A Persona with the requested skill",
      "A higher-level fusion requirement",
      "A specific Arcana and skill combination",
      "A stronger Persona with an inherited skill",
      "A more complex fusion recipe",
      "A Persona with a rare skill",
      "A high-level Persona request",
      "The final fusion tests",
      "The wardens' hidden story and resolution"
    ],
    "source": "https://www.rpgsite.net/feature/5486-persona-5-royal-strength-confidant-fusion-solutions-guide",
    "note": "Special case: these ranks are advanced by presenting the requested fused Persona. The page links to the fusion reference."
  },
  {
    "id": "p5-iwai",
    "name": "Munehisa Iwai",
    "arcana": "Hanged Man",
    "kind": "hangout",
    "summary": "A former yakuza member trying to protect his adopted son from the dangers of his past.",
    "availability": "Untouchable airsoft shop; evenings",
    "requirements": "Guts 4 to begin.",
    "themes": [
      "Iwai's guarded attitude",
      "Kaoru and his school life",
      "The truth behind Iwai's work",
      "A former associate returns",
      "Kaoru begins asking questions",
      "Iwai's criminal past",
      "The threat to his family",
      "How to keep Kaoru safe",
      "Iwai's decision to face his past",
      "A future built around protecting Kaoru"
    ],
    "source": "https://www.rpgsite.net/feature/9383-persona-5-royal-iwai-confidant-guide-hanged-man-choices-unlock-list"
  },
  {
    "id": "p5-takemi",
    "name": "Tae Takemi",
    "arcana": "Death",
    "kind": "hangout",
    "romanceable": true,
    "summary": "A black-market doctor seeking to clear her name and help a former patient.",
    "availability": "Takemi Medical Clinic; daytime",
    "requirements": "Guts 2 to begin; Charm 4 is required for a later rank.",
    "themes": [
      "Takemi's clinical trial",
      "The clinic's reputation",
      "The patient she is trying to help",
      "The medical establishment's accusations",
      "Takemi's former research partner",
      "A new obstacle in the case",
      "The truth behind the malpractice claim",
      "Takemi reclaiming her professional confidence",
      "A relationship decision",
      "Takemi's renewed medical purpose"
    ],
    "source": "https://www.rpgsite.net/feature/9384-persona-5-royal-takemi-confidant-guide-death-choices-romance-gifts"
  },
  {
    "id": "p5-kawakami",
    "name": "Sadayo Kawakami",
    "arcana": "Temperance",
    "kind": "hangout",
    "romanceable": true,
    "summary": "A tired teacher whose second job and guilt have pushed her away from the teaching career she once cared about.",
    "availability": "Leblanc payphone; evenings",
    "requirements": "Guts 3 and the maid-service introduction event.",
    "themes": [
      "Kawakami's double life",
      "The debt connected to a former student",
      "Her exhaustion and workload",
      "The truth about the guardians demanding money",
      "Her guilt over the student's accident",
      "Finding evidence to challenge the extortion",
      "Kawakami's confidence as a teacher",
      "Her decision about the future",
      "A relationship decision",
      "Kawakami returning to teaching with purpose"
    ],
    "source": "https://www.rpgsite.net/feature/5473-persona-5-royal-kawakami-confidant-guide-temperance-choices-romance-gifts"
  },
  {
    "id": "p5-ohya",
    "name": "Ichiko Ohya",
    "arcana": "Devil",
    "kind": "hangout",
    "romanceable": true,
    "summary": "A tabloid journalist trying to recover her credibility and uncover what happened to her former partner.",
    "availability": "Crossroads Bar, Shinjuku; evenings",
    "requirements": "Charm 3 to begin.",
    "themes": [
      "Ohya's reporting and drinking habits",
      "Her interest in the Phantom Thieves",
      "The demotion that damaged her career",
      "Her missing former partner",
      "The story that powerful people tried to bury",
      "A source who may know the truth",
      "Ohya's journalistic principles",
      "Taking a risk to publish the truth",
      "A relationship decision",
      "Ohya reclaiming her role as a reporter"
    ],
    "source": "https://www.rpgsite.net/feature/9387-persona-5-royal-ohya-confidant-guide-devil-choices-romance-gifts"
  },
  {
    "id": "p5-shinya",
    "name": "Shinya Oda",
    "arcana": "Tower",
    "kind": "hangout",
    "summary": "A talented young gamer who must learn that winning is not worth sacrificing fairness or relationships.",
    "availability": "Akihabara arcade; daytime",
    "requirements": "Complete the related Mementos request to start.",
    "themes": [
      "Shinya's reputation as the arcade champion",
      "His frustration after a loss",
      "His approach to cheating in games",
      "The pressure he feels at home",
      "His mother's influence",
      "Learning to enjoy games again",
      "The cost of treating others as rivals",
      "Standing up to unfair expectations",
      "Shinya choosing how to compete",
      "A healthier relationship with gaming and family"
    ],
    "source": "https://www.rpgsite.net/feature/5475-persona-5-royal-oda-confidant-guide-tower-choices-unlock-list"
  },
  {
    "id": "p5-mishima",
    "name": "Yuuki Mishima",
    "arcana": "Moon",
    "kind": "mementos",
    "summary": "The Phan-Site administrator whose desire to help the Phantom Thieves becomes tangled with his need for recognition.",
    "availability": "Various city locations; evenings",
    "requirements": "Begins automatically after Kamoshida's Palace; later ranks are connected to Mementos requests.",
    "themes": [
      "Mishima's work on the Phan-Site",
      "His desire to help the team",
      "The attention he receives online",
      "His need for recognition",
      "A request tied to his own reputation",
      "His growing resentment",
      "A Mementos target connected to his behaviour",
      "Mishima's self-image and insecurity",
      "His decision to act without praise",
      "Mishima finding his own kind of courage"
    ],
    "source": "https://www.rpgsite.net/feature/9385-persona-5-royal-mishima-confidant-guide-moon-choices-answers",
    "note": "Special case: some rank events require completing the associated Mementos requests."
  },
  {
    "id": "p5-yoshida",
    "name": "Toranosuke Yoshida",
    "arcana": "Sun",
    "kind": "hangout",
    "summary": "A disgraced politician who continues giving speeches and trying to persuade the public that honest leadership matters.",
    "availability": "Shibuya Station Square; evenings",
    "requirements": "Work at the beef bowl shop twice, then attend his speeches. Time-limited: finish by the mid-November cutoff.",
    "themes": [
      "Yoshida's street speeches",
      "The public's reaction to his past scandal",
      "His mentor and political ideals",
      "Learning to persuade without manipulation",
      "A campaign promise",
      "The truth about his old mistake",
      "An opponent attacks his credibility",
      "Yoshida's final speech preparations",
      "His choice to keep serving the public",
      "A renewed political purpose"
    ],
    "source": "https://www.rpgsite.net/feature/5476-persona-5-royal-yoshida-confidant-guide-sun-link-choices-unlock"
  },
  {
    "id": "p5-hifumi",
    "name": "Hifumi Togo",
    "arcana": "Star",
    "kind": "hangout",
    "romanceable": true,
    "summary": "A shogi prodigy whose mother has tried to turn her into a marketable celebrity instead of letting her enjoy the game.",
    "availability": "Kanda Church; evenings",
    "requirements": "Knowledge 3 and Yusuke's Confidant Rank 2.",
    "themes": [
      "Hifumi's shogi strategy",
      "Her growing public profile",
      "Her mother's expectations",
      "The difference between winning and playing well",
      "A match that raises questions",
      "Her mother's influence over results",
      "Hifumi's true ambition",
      "The truth behind her public image",
      "A relationship decision",
      "Hifumi choosing how she wants to play"
    ],
    "source": "https://www.rpgsite.net/feature/9388-persona-5-royal-hifumi-confidant-guide-star-choices-romance-unlock-gifts"
  },
  {
    "id": "p5-sae",
    "name": "Sae Niijima",
    "arcana": "Judgement",
    "kind": "automatic",
    "summary": "The prosecutor interrogating the protagonist. Her Confidant ranks advance through the interrogation and story progression.",
    "availability": "Interrogation / story progression",
    "requirements": "Automatic story progression.",
    "themes": [
      "The interrogation begins",
      "Sae tests the protagonist's account",
      "Evidence and testimony are examined",
      "The case against the Phantom Thieves develops",
      "Sae's confidence in the investigation is challenged",
      "The stakes of the interrogation rise",
      "Sae considers the evidence differently",
      "A turning point in the case",
      "The truth becomes harder to ignore",
      "Sae makes her final decision"
    ],
    "source": "https://www.rpgsite.net/feature/5469-persona-5-guide-confidant-choices-unlocks-for-fool-magician-judgement-igor-morgana-sae",
    "note": "Story-driven. No free-choice hangout conversations."
  },
  {
    "id": "p5-akechi",
    "name": "Goro Akechi",
    "arcana": "Justice",
    "kind": "hangout-story",
    "summary": "A celebrated detective whose rivalry with Joker develops into a complicated relationship built around competition, resentment, and mutual recognition.",
    "availability": "Kichijoji; selected evenings",
    "requirements": "Reach Rank 8 by November 17 to access the Royal third-semester developments; later ranks are story-driven.",
    "themes": [
      "Akechi's first challenge to Joker",
      "Their rivalry over food and games",
      "Akechi's views on justice",
      "His thoughts about the Phantom Thieves",
      "The competition becomes personal",
      "Akechi reveals more of his beliefs",
      "A direct confrontation about their differences",
      "Akechi's final manual rank",
      "Story-driven turning point",
      "The rivalry's final resolution"
    ],
    "source": "https://www.rpgsite.net/feature/9601-persona-5-royal-akechi-confidant-guide-justice-choices-unlocks"
  },
  {
    "id": "p5-yoshizawa",
    "name": "Sumire Yoshizawa",
    "arcana": "Faith",
    "kind": "hangout",
    "romanceable": true,
    "summary": "A gifted gymnast whose bright public persona hides grief and a struggle with her sense of identity.",
    "availability": "Kichijoji; selected daytime dates",
    "requirements": "Reach Rank 5 by December 22; Ranks 6–10 open during the third semester.",
    "themes": [
      "Kasumi's introduction and gymnastics",
      "Her goals as a competitive gymnast",
      "The pressure of living up to expectations",
      "Her relationship with her sister's memory",
      "A setback in training",
      "The truth behind her altered self-image",
      "Accepting grief and guilt",
      "Training as her own person",
      "A relationship decision",
      "Sumire's acceptance of her identity and second awakening"
    ],
    "source": "https://www.rpgsite.net/feature/9599-persona-5-royal-kasumi-confidant-guide-faith-choices-romance-gifts"
  },
  {
    "id": "p5-maruki",
    "name": "Takuto Maruki",
    "arcana": "Councillor",
    "kind": "hangout-story",
    "summary": "A school counselor whose desire to remove suffering leads to a conflict about happiness, truth, and free will.",
    "availability": "Shujin Academy practice building; selected weekdays",
    "requirements": "Reach Rank 9 by November 18 to unlock the third semester; the final rank is story-driven.",
    "themes": [
      "Maruki's counseling research",
      "His questions about happiness",
      "A student's problem and his advice",
      "Maruki's personal motivation",
      "His work on cognitive psience",
      "The memory of his fiancée",
      "The limits of his research",
      "Maruki's view of suffering",
      "The decision that shapes the third semester",
      "The final answer to Maruki's ideal world"
    ],
    "source": "https://www.rpgsite.net/feature/9598-persona-5-royal-maruki-confidant-choices-guide-the-councillor"
  }
]
;

export const P5R_CONFIDANT_GUIDES = Object.fromEntries(
  rawConfidants.map((entry) => [
    entry.id,
    {
      ...entry,
      ranks: buildRanks(entry),
      maxRank: 10,
      royalPhoneCalls: ["hangout", "mementos"].includes(entry.kind),
      romanceable: Boolean(entry.romanceable),
      romanceRank: entry.romanceable ? 9 : null
    }
  ])
);

export const P5R_CONFIDANT_LIST = Object.values(P5R_CONFIDANT_GUIDES);
