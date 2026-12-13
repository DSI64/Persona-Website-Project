/**
 * Persona 4 Golden Social Link guide data.
 *
 * The supplied RPG Site walkthroughs report affinity values with the matching
 * Arcana Persona bonus. Their guide does not consistently supply numbered
 * in-game option positions, so this dataset intentionally omits option numbers.
 * Answer summaries below are paraphrased; use each source link for full context.
 */
const URLS = {
  chie: "https://www.rpgsite.net/feature/9841-persona-4-golden-chie-chariot-social-link-choices-unlock-guide",
  yosuke: "https://www.rpgsite.net/feature/9842-persona-4-golden-yosuke-magician-social-link-choices-unlock-guide",
  yukiko: "https://www.rpgsite.net/feature/9843-persona-4-golden-yukiko-priestess-social-link-choices-unlock-guide",
  kanji: "https://www.rpgsite.net/feature/9844-persona-4-golden-kanji-emperor-social-link-choices-unlock-guide",
  rise: "https://www.rpgsite.net/feature/9845-persona-4-golden-rise-lovers-social-link-choices-unlock-guide",
  naoto: "https://www.rpgsite.net/feature/9846-persona-4-golden-naoto-fortune-social-link-choices-unlock-guide",
  ai: "https://www.rpgsite.net/feature/9834-persona-4-golden-ai-ebihara-moon-social-link-choices-unlock-guide",
  sun: "https://www.rpgsite.net/feature/9826-persona-4-golden-yumi-ayane-sun-social-link-choices-unlock-guide",
  margaret: "https://www.rpgsite.net/feature/9837-persona-4-golden-fusion-solutions-for-the-empress-social-link-margaret",
  fox: "https://www.rpgsite.net/feature/9832-persona-4-golden-fox-hermit-social-link-quest-guide",
  strength: "https://www.rpgsite.net/feature/9831-persona-4-golden-athletes-strength-social-link-choices-unlock-guide",
  naoki: "https://www.rpgsite.net/feature/9829-persona-4-golden-naoki-konishi-hanged-man-social-link-choices-unlock-guide",
  nanako: "https://www.rpgsite.net/feature/9838-persona-4-golden-nanako-justice-social-link-choices-unlock-guide",
  dojima: "https://www.rpgsite.net/feature/9839-persona-4-golden-dojima-hierophant-social-link-choices-unlock-guide",
  adachi: "https://www.rpgsite.net/feature/9830-persona-4-golden-adachi-social-link-choices-unlock-guide",
  sayoko: "https://www.rpgsite.net/feature/9828-persona-4-golden-sayoko-uehara-devil-social-link-choices-unlock-guide",
  hisano: "https://www.rpgsite.net/feature/9835-persona-4-golden-hisano-kuroda-death-social-link-choices-unlock-guide",
  eri: "https://www.rpgsite.net/feature/9827-persona-4-golden-eri-minami-temperance-social-link-choices-unlock-guide",
  shu: "https://www.rpgsite.net/feature/9836-persona-4-golden-shu-nakajima-tower-social-link-choices-unlock-guide",
  marie: "https://www.rpgsite.net/feature/9849-persona-4-golden-marie-aeon-social-link-choices-unlock-guide",
  automatic: "https://www.rpgsite.net/feature/9840-persona-4-golden-social-link-unlocks-for-fool-star-and-judgement-investigation-team-teddie-igor",
  overview: "https://www.rpgsite.net/feature/9850-persona-4-golden-social-link-guide-dialogue-options-love-interests-and-full-s-link-walkthroughs",
};

const RANKS = Array.from({ length: 10 }, (_, i) => i + 1);

function makeConversationGuide({
  id,
  name,
  arcana,
  source,
  availability,
  unlock,
  romance,
  notes = {},
  answers = {},
  generalNote,
}) {
  const ranks = Object.fromEntries(
    RANKS.map((rank) => {
      const detail = answers[rank] || {};
      return [
        rank,
        {
          note:
            detail.note ||
            notes[rank] ||
            generalNote ||
            "This rank's full conversation walkthrough is available from the source link.",
          groups: detail.groups || [],
          routeNote: detail.routeNote || "",
        },
      ];
    })
  );
  return { id, name, arcana, type: "conversation", source, availability, unlock, romance, ranks };
}

const group = (prompt, choices) => ({ prompt, choices });
const answer = (text, points = null, route = null, requirement = null) => ({
  text,
  points,
  route,
  requirement,
});

export const P4G_SOCIAL_LINK_GUIDES = {
  "P4G-yosuke": makeConversationGuide({
    id: "P4G-yosuke",
    name: "Yosuke Hanamura",
    arcana: "Magician",
    source: URLS.yosuke,
    availability: "Monday, Thursday, Friday, Saturday and Sunday; not on rainy days. School weekdays, Junes on Sundays and holidays.",
    unlock: "Begins automatically on April 16.",
    notes: {
      1: "Story progression begins the link.",
      7: "The source walkthrough marks the dialogue in this rank as neutral.",
      8: "The source walkthrough marks the dialogue in this rank as neutral.",
      10: "The final rank has no affinity-critical answers listed.",
    },
    answers: {
      2: {
        groups: [
          group("Yosuke apologizes for his reputation", [
            answer("Acknowledge that things are difficult for him", 3),
          ]),
        ],
      },
      3: {
        groups: [
          group("Yosuke compares himself to Teddie", [
            answer("Tease him about looking hairier", 3),
            answer("Say Teddie is cute", 2),
          ]),
        ],
      },
      4: {
        groups: [
          group("Yosuke is exhausted by his responsibilities", [
            answer("Tell him he is doing an incredible job", 3),
            answer("Encourage him not to overwork", 2),
            answer("Recognize that it must be difficult", 1),
          ]),
          group("Yosuke says he has to do what he can", [
            answer("Encourage his determination", 3),
          ]),
        ],
      },
      5: {
        groups: [
          group("Yosuke asks about his room", [
            answer("Say the hidden items are there", 3),
            answer("Act confused", 3),
          ]),
          group("Yosuke asks whether you have invited a girl over", [
            answer("Say you will soon", 3),
          ]),
        ],
      },
      6: {
        groups: [
          group("Yosuke thanks you for being there", [
            answer("No problem", 3),
            answer("Ask him to tell you next time", 3),
            answer("Say it was fun", 3),
          ]),
          group("Yosuke says outsiders are unnecessary", [
            answer("Agree with him", 3),
            answer("Say he has become mature", 3),
          ]),
        ],
      },
      9: {
        groups: [
          group("Yosuke smiles sadly", [
            answer("Encourage him to cheer up", 2),
          ]),
          group("Yosuke reflects on becoming important to others", [
            answer("Agree with him", 3),
            answer("Reassure him that he is wrong to doubt it", 3),
            answer("Admit you do not understand", 3),
          ]),
        ],
      },
    },
    generalNote: "The source lists the rank-specific high-affinity responses. Other dialogue at this rank may be neutral; open the walkthrough for the full scene context.",
  }),

  "P4G-yukiko": makeConversationGuide({
    id: "P4G-yukiko",
    name: "Yukiko Amagi",
    arcana: "Priestess",
    source: URLS.yukiko,
    availability: "Monday-Thursday and some Sundays; not on rainy days. School weekdays, South Shopping District on weekends and holidays.",
    unlock: "Begins through story progression; available from May 17.",
    romance: "Romance decision at Rank 8 -> 9.",
    answers: {
      2: {
        groups: [
          group("Yukiko discusses job-license books", [
            answer("Ask whether she plans to apply", 3),
            answer("Ask about her teacher", 2),
          ]),
          group("Yukiko considers interior decorating", [
            answer("Encourage the idea", 3),
            answer("Ask what it is", 2),
          ]),
        ],
      },
      3: {
        groups: [
          group("Yukiko talks about buying eggs", [
            answer("Ask whether she is cooking for the inn", 3),
            answer("Ask if she is running an errand", 2),
          ]),
          group("Yukiko wants to practice", [
            answer("Wish her luck", 3),
          ]),
          group("Yukiko asks for your help", [
            answer("Agree to help", 3, null, "Courage Level 4"),
            answer("Say you do not mind", 2),
          ]),
        ],
      },
      4: {
        groups: [
          group("An unusually strong smell fills the air", [
            answer("Suggest eating anyway", 3, null, "Courage Level 3"),
            answer("Say your stomach needs a moment", 2),
            answer("Ask whether she tried it", 2),
          ]),
          group("Yukiko looks sad", [
            answer("Reassure her there will be another chance", 3),
          ]),
          group("Yukiko apologizes for taking you along", [
            answer("Say you are having fun", 3),
            answer("Say it is okay", 2),
            answer("Joke about the food", 2),
          ]),
        ],
      },
      5: {
        groups: [
          group("Yukiko looks at furniture for a desk", [
            answer("Ask what it is for", 3),
          ]),
        ],
      },
      6: {
        groups: [
          group("Yukiko follows a recipe", [
            answer("Ask if she has improved", 2),
          ]),
          group("Her cooking is not matching the recipe", [
            answer("Encourage her to keep practicing", 3),
          ]),
          group("Yukiko wonders whether others worry about her cooking", [
            answer("Tell her they care about her", 3),
          ]),
        ],
      },
      7: {
        groups: [
          group("Yukiko worries about leaving Inaba", [
            answer("Reassure her that it is okay", 3),
            answer("Say the others are not mistaken", 3),
          ]),
        ],
      },
      8: {
        groups: [
          group("Yukiko asks whether she seemed frightening", [
            answer("Tell her she was cool", 3),
            answer("Say she should have spoken up more", 3),
          ]),
        ],
      },
      9: {
        groups: [
          group("Yukiko asks what you would wish for", [
            answer("Wish for everyone", 3),
            answer("Wish for Yukiko", 3),
            answer("Wish for yourself", 2),
          ]),
          group("Yukiko asks how you feel", [
            answer("Tell her you really like her", null, "Romance route"),
            answer("Choose a friendship response", null, "Friendship route"),
          ]),
        ],
      },
    },
    notes: { 10: "Rank 10 follows the friendship or romance branch selected at Rank 9." },
    generalNote: "The source guide includes rank-specific responses and a friendship/romance branch. Bring a Priestess Persona for the listed affinity values.",
  }),

  "P4G-chie": makeConversationGuide({
    id: "P4G-chie",
    name: "Chie Satonaka",
    arcana: "Chariot",
    source: URLS.chie,
    availability: "Monday, Tuesday, Thursday and Saturday; not on rainy days. School rooftop on weekdays, South Shopping District on Sundays and holidays.",
    unlock: "Begins automatically on April 18.",
    romance: "Romance decision at Rank 8 -> 9.",
    answers: {
      2: {
        groups: [
          group("Chie suggests it is time to train", [answer("Agree", 3)]),
          group("Chie asks whether you mind", [
            answer("Say you are cool with it", 3),
            answer("Say you guess so", 2),
          ]),
        ],
      },
      3: {
        groups: [
          group("Chie laughs about losing her temper", [
            answer("Say it is cute", 3, null, "Courage Level 3"),
            answer("Call it feminine", 3),
            answer("Say it is hilarious", 2),
          ]),
        ],
      },
      4: {
        groups: [
          group("Someone brags about Yukiko", [
            answer("Tell them to stop bragging", 3, null, "Courage Level 3"),
            answer("Say it is none of their business", 2),
          ]),
          group("Chie considers what to do", [
            answer("Hold Chie's hand", 3, null, "Courage Level 3"),
            answer("Make a joke", 3),
            answer("Speak badly about Takeshi", 2),
          ]),
        ],
      },
      5: {
        groups: [
          group("Chie enjoys her meal", [
            answer("Comment on how happy she looks", 3),
            answer("Say the food looks delicious", 3),
            answer("Tease her about eating quickly", 3),
          ]),
          group("Chie worries about Yukiko", [
            answer("Offer to look out for her", 3),
            answer("Say you worry more about Chie", 3),
            answer("Reassure her Yukiko is not weak", 3),
          ]),
        ],
      },
      6: {
        groups: [
          group("Chie objects to people targeting the weak", [answer("Agree", 3)]),
          group("Chie wants the bullies to apologize", [answer("Agree to help", 3)]),
        ],
      },
      7: {
        groups: [
          group("Chie feels she missed the point", [
            answer("Say this is the first step", 3),
            answer("Say there is still time", 3),
            answer("Say facing yourself is difficult", 3),
          ]),
        ],
      },
      8: {
        groups: [
          group("Chie asks whether she acted foolishly", [
            answer("Remind her she protected the child", 3),
            answer("Say everything turned out okay", 3),
          ]),
          group("Chie asks what you will do", [
            answer("Ask her to be your girlfriend", null, "Romance route"),
            answer("Say you are counting on her", null, "Friendship route"),
          ]),
        ],
      },
      9: {
        groups: [
          group("Romance branch - Chie asks about your old room", [
            answer("Say it was messier", 3, "Romance route"),
            answer("Say it was about the same", 3, "Romance route"),
          ]),
          group("Romance branch - Chie imagines living together", [
            answer("Agree that it sounds good", 3, "Romance route"),
          ]),
          group("Friendship branch", [
            answer("Choose either supportive response", null, "Friendship route"),
          ]),
        ],
      },
    },
    notes: { 10: "Rank 10 continues the friendship or romance branch. The source lists no affinity-critical choices for the final stage." },
    generalNote: "Bring a Chariot Persona for the listed affinity values. Some responses require Courage.",
  }),

  "P4G-kanji": makeConversationGuide({
    id: "P4G-kanji",
    name: "Kanji Tatsumi",
    arcana: "Emperor",
    source: URLS.kanji,
    availability: "Wednesday, Thursday, Saturday and Sunday; not on rainy days. Practice Building 1F, then North Shopping District on holidays.",
    unlock: "After June 9, speak to the female student on the Yasogami 2F hallway, then find Kanji at Practice Building 1F and agree to start.",
    answers: {
      2: {
        groups: [
          group("Kanji worries about his mother's complaints", [
            answer("Tell him to apologize", 3),
            answer("Tell him he needs to change", 3),
            answer("Say it is what kids do", 2),
          ]),
        ],
      },
      4: {
        groups: [
          group("Kanji reacts to a compliment", [
            answer("Say it was impressive", 3),
            answer("Tell him not to get cocky", 2),
          ]),
        ],
      },
      7: {
        groups: [
          group("Kanji asks whether you mind being called big bro", [
            answer("Say you want to learn too", 3),
            answer("Tell him to go ahead", 3),
            answer("Ask him not to call you bro", 3),
          ]),
        ],
      },
      8: {
        groups: [
          group("Kanji is confronted by an accusation", [
            answer("Ask whether there is a warrant", 3),
            answer("Defend Kanji", 3),
          ]),
          group("Kanji faces the truth", [
            answer("Tell him to speak up", 3),
            answer("Tell him to believe it", 3),
            answer("Say the truth is the truth", 2),
          ]),
        ],
      },
      10: { note: "The final rank has no affinity-critical choices listed by the source." },
    },
    generalNote: "Kanji's Rank 2 initiation is story-unlocked but must be triggered manually. Bring an Emperor Persona for affinity bonuses.",
  }),

  "P4G-rise": makeConversationGuide({
    id: "P4G-rise",
    name: "Rise Kujikawa",
    arcana: "Lovers",
    source: URLS.rise,
    availability: "Friday, Saturday and Sunday; not on rainy days. School 1F on weekdays, South Shopping District on weekends and holidays.",
    unlock: "Begins automatically on July 23.",
    romance: "Romance decision at Rank 7 -> 8.",
    answers: {
      2: {
        groups: [
          group("Rise feels awkward eating alone", [
            answer("Suggest takeout", 3),
            answer("Ask whether she avoids eating out", 3),
            answer("Ask why", 2),
          ]),
        ],
      },
      3: {
        groups: [
          group("Rise suggests walking around", [
            answer("Ask if she comes here often", 3),
            answer("Ask why she cannot shop in Inaba", 3),
            answer("Ask what she is looking for", 3),
          ]),
        ],
      },
      4: {
        groups: [
          group("Rise is worried", [
            answer("Take her hand and run", 3),
            answer("Call the police", 3),
          ]),
          group("Rise looks desperate", [answer("Go along with her", 3)]),
          group("Rise apologizes about a pretend marriage", [
            answer("Say you do not mind", 3),
            answer("Act surprised it was a lie", 3),
          ]),
        ],
      },
      5: {
        groups: [
          group("Rise asks whether you have ever felt like you were acting", [
            answer("All the time", 3),
            answer("Sometimes", 3),
            answer("Not really", 2),
          ]),
          group("Rise wonders whether you are with her because of her idol persona", [
            answer("Say no", 3),
            answer("Say you do not know", 3),
          ]),
        ],
      },
      6: {
        groups: [
          group("Rise doubts whether she can meet expectations", [
            answer("Say she will be understood", 3, null, "Understanding Level 5"),
            answer("Ask whether she is having second thoughts", 3),
          ]),
          group("Rise suggests doing something together", [
            answer("Ask if she is serious", 3),
            answer("Say it sounds great", 3),
          ]),
        ],
      },
      7: {
        groups: [
          group("Rise asks whether her idol status matters", [
            answer("Say that part does not matter", 3),
            answer("Say you are happy", 2),
          ]),
          group("Rise looks helpless", [
            answer("Laugh it off", 3, null, "Courage Level 5"),
            answer("Move closer to her", 3),
            answer("Cheer her up", 3),
          ]),
        ],
      },
      8: {
        groups: [
          group("Important relationship choice", [
            answer("Hold her", null, "Romance route"),
            answer("Stand there", null, "Friendship route"),
          ]),
        ],
      },
      9: {
        groups: [
          group("Rise reflects on her idol identity", [
            answer("Say Risette is also Rise", 3),
            answer("Say she regrets leaving", 3),
            answer("Say she is being selfish", 3),
          ]),
        ],
      },
      10: { note: "Rank 10 differs for the girlfriend and friendship branches. The source lists a neutral romance scene and no separate friendship choice." },
    },
    generalNote: "Bring a Lovers Persona for affinity bonuses. The romance branch begins at Rank 7 -> 8.",
  }),

  "P4G-naoto": makeConversationGuide({
    id: "P4G-naoto",
    name: "Naoto Shirogane",
    arcana: "Fortune",
    source: URLS.naoto,
    availability: "Monday, Tuesday, Wednesday, Saturday and Sunday; not on rainy days. School 1F on weekdays, Samegawa Flood Plain on holidays.",
    unlock: "Available from October 21. Requires Knowledge Level 5 to obtain the lead and Courage Level 5 to complete the initiation.",
    romance: "Romance flags occur at Rank 5 -> 6 and Rank 7 -> 8; both are required for the romance decision.",
    answers: {
      2: {
        groups: [
          group("Naoto dismisses the possibility of a prank", [
            answer("Say you are still worried about her", 3),
          ]),
          group("Naoto discusses her belongings", [
            answer("Refer to the card", 3),
            answer("Tell her to be careful", 3),
          ]),
        ],
      },
      3: {
        groups: [
          group("Naoto holds a sealed letter", [
            answer("Ask whether it is a duel challenge", 3),
            answer("Mention the earlier card incident", 3),
          ]),
        ],
      },
      4: {
        groups: [
          group("Naoto holds another card", [
            answer("Ask about the recurring card", 3),
          ]),
          group("Naoto wants to respond", [
            answer("Offer to catch the person together", 3),
            answer("Wish her luck", 3),
          ]),
        ],
      },
      5: {
        groups: [
          group("Naoto asks what to do with the letter", [answer("Burn it", 3)]),
          group("Naoto describes the mailbox clue", [answer("Identify a mailbox", 3)]),
          group("Naoto recovers an item", [answer("Say it is good she got it back", 3)]),
          group("Naoto asks for help", [
            answer("Agree to help", 3),
            answer("Say you guess you can help", 2),
            answer("Refuse", null, "Rank-down risk"),
          ]),
        ],
      },
      6: {
        groups: [
          group("Naoto asks why you approached her", [
            answer("Say you seemed reliable", 3),
            answer("Say you looked close", 3),
            answer("Say you looked useless", 3),
          ]),
          group("Naoto deciphers a number clue", [answer("Say the numbers matter", 3)]),
          group("Important relationship flag", [
            answer("Say you are glad she is a girl", null, "Romance flag 1"),
            answer("Say gender does not matter", 3, "Friendship route"),
          ]),
        ],
      },
      7: {
        groups: [
          group("Naoto asks about a change", [answer("Tell her not to be afraid", 3)]),
          group("Naoto asks how you feel", [
            answer("Say you feel sad", 3),
            answer("Say she seems happy", 3),
            answer("Tell her not to take risks", 2),
          ]),
          group("Naoto is threatened", [
            answer("Protect Naoto", null, "Romance flag 2"),
            answer("Run with Naoto", null, "Friendship route"),
            answer("Fight back", null, "Friendship route"),
          ]),
          group("Naoto asks why you acted that way", [
            answer("Say you love her", null, "Romance route - requires both flags"),
            answer("Say you are friends", null, "Friendship route"),
          ]),
        ],
      },
      8: {
        groups: [
          group("Naoto asks for a place she would like", [
            answer("Suggest somewhere high", 3),
          ]),
          group("Naoto asks what you cannot stand doing", [
            answer("Suggest throwing things away", 3),
          ]),
        ],
      },
      9: { note: "Rank 10 has a boyfriend and friendship branch. The girlfriend branch includes an optional Christmas-event detail; see the source walkthrough." },
    },
    generalNote: "Naoto is time-limited. Bring a Fortune Persona and secure both romance flags before choosing the romantic response.",
  }),

  "P4G-ai": makeConversationGuide({
    id: "P4G-ai",
    name: "Ai Ebihara",
    arcana: "Moon",
    source: URLS.ai,
    availability: "Wednesday, Thursday and Friday; school 1F and Shopping District.",
    unlock: "Reach Rank 4 with either Strength club route, then meet Ai at school. Courage Level 3 is required to accept skipping class.",
    romance: "A special early choice divides the temporary-lovers route from the normal route. Only the normal route allows a later stable romance; careless choices can reverse or break the link.",
    answers: {
      2: {
        groups: [
          group("Ai wants an iced latte", [
            answer("Tell her to buy it herself", 3),
            answer("Suggest splitting one", 2),
          ]),
          group("Ai complains about shopping", [
            answer("Suggest returning another time", 3),
          ]),
        ],
      },
      3: {
        groups: [
          group("Ai asks what to do instead", [
            answer("Suggest relaxing together", 3),
            answer("Suggest shopping", 2),
          ]),
          group("Ai rejects a boy", [
            answer("Ask her to be kinder", null, "Link advances"),
            answer("Say she could have spoken to him", null, "Link advances"),
            answer("Criticize her harshly", null, "Reverses link by one rank"),
          ]),
        ],
      },
      4: {
        groups: [
          group("People make vulgar comments", [
            answer("Tell them to stop", 3),
            answer("Ignore them", 2),
          ]),
          group("Ai is uncomfortable", [
            answer("Suggest leaving together", 3),
            answer("Ask whether she heard them", 3),
          ]),
        ],
      },
      5: {
        groups: [
          group("Ai wonders whether she is attractive to someone", [
            answer("Encourage her confidence", 3),
            answer("Stay quiet", 2),
          ]),
          group("Ai asks you to talk to someone for her", [
            answer("Agree to help", null, "Link advances"),
            answer("Refuse", null, "Reverses link by one rank"),
          ]),
        ],
      },
      6: {
        note: "This is the key route-splitting rank. The choices below determine whether Ai follows the Temporary Lovers / Doomed Relationship Path or the Normal Path.",
        routeNote: "For the Normal Path, choose \"......\" when Ai jokes that she could go out with you. The following invitation question only appears after that response. Choosing \"I'll be your boyfriend\" puts you on the Temporary Lovers / Doomed Relationship Path.",
        groups: [
          group("\"But if I can't be loved, then what's the point?!\"", [
            answer("Any answer", null),
          ]),
          group("\"It's not like I have any other redeeming qualities...\"", [
            answer("Any answer", null),
          ]),
          group("\"Haha, just kidding...\"", [
            answer("\"I'll be your boyfriend.\"", null, "Temporary Lovers / Doomed Relationship Path"),
            answer("\"......\"", null, "Normal Path"),
          ]),
          group("\"Hey... why don't you and I just go out?\" (Only appears if you chose \"......\" in the previous question.)", [
            answer("\"Sounds good.\"", null, "Temporary Lovers / Doomed Relationship Path"),
            answer("\"Are you sure about that?\"", null, "Normal Path"),
          ]),
        ],
      },
      7: {
        groups: [
          group("Normal route - Ai apologizes for making you spend time with her", [
            answer("Say you do not mind", 3, "Normal route"),
          ]),
          group("Normal route - Ai asks why you are kind", [
            answer("Say you are friends", 3, "Normal route"),
            answer("Say she has a crush on you", 3, "Normal route"),
            answer("Say you are special to her", 2, "Normal route"),
          ]),
          group("Temporary lovers route", [
            answer("Compliment the clothes she chooses", 3, "Temporary lovers route"),
            answer("Reassure her she is pretty", 3, "Temporary lovers route"),
          ]),
        ],
      },
      8: {
        groups: [
          group("Normal route", [
            answer("Say fleeting feelings happen", 3, "Normal route"),
          ]),
          group("Temporary lovers route", [
            answer("Tell her you love her", 3, "Temporary lovers route"),
            answer("Say she naturally needs you", 3, "Temporary lovers route"),
          ]),
        ],
      },
      9: {
        note: "This is a major relationship decision. Choosing \"We need time apart.\" breaks Ai's Social Link permanently, and it cannot be advanced any further.",
        groups: [
          group("\"I think we need to... break up.\"", [
            answer("Any answer", null),
          ]),
          group("\"I'm so worthless...\"", [
            answer("\"That's not true.\"", 3),
            answer("\"You decide your own worth.\"", 3),
            answer("\"Then let's find your value.\"", 2),
          ]),
          group("\"I'm sure you'll eventually hate me... and then you'll leave me.\"", [
            answer("Any answer", null),
          ]),
          group("\"Is there any way... that we could just be friends?\"", [
            answer("\"Sure.\"", 3),
            answer("\"I knew the whole time.\"", 3),
            answer("\"We need time apart.\"", null, "Social Link breaks and cannot be advanced further"),
          ]),
        ],
      },
      10: { note: "On the normal route, Rank 10 offers the stable romance choice. The temporary-lovers route does not progress to the same ending." },
    },
    generalNote: "Ai's route has rank-down and broken-link risks. Read the route note before selecting answers, and bring a Moon Persona for affinity bonuses.",
  }),

  "P4G-kou": makeConversationGuide({
    id: "P4G-kou",
    name: "Kou Ichijo",
    arcana: "Strength",
    source: URLS.strength,
    availability: "Tuesday, Thursday and Saturday; not on rainy days. Basketball Club route.",
    unlock: "On or after April 19, speak to the teacher to unlock clubs and join Basketball to choose Kou.",
    generalNote: "Kou and Daisuke are mutually exclusive Strength-route choices. Their story and answers differ; bring a Strength Persona.",
  }),

  "P4G-daisuke": makeConversationGuide({
    id: "P4G-daisuke",
    name: "Daisuke Nagase",
    arcana: "Strength",
    source: URLS.strength,
    availability: "Tuesday, Thursday and Saturday; not on rainy days. Soccer Club route.",
    unlock: "On or after April 19, speak to the teacher to unlock clubs and join Soccer to choose Daisuke.",
    answers: {
      2: {
        groups: [
          group("Daisuke asks you to clean up after practice", [
            answer("Agree to help", null, "Raises Understanding"),
          ]),
          group("Daisuke thanks the group", [answer("Thank him for the help", 2)]),
        ],
      },
      4: {
        groups: [
          group("Daisuke complains about girls", [answer("Agree with him", 2)]),
        ],
      },
      5: {
        groups: [
          group("Kou gives you credit", [
            answer("Say you are just getting warmed up", 3),
            answer("Thank the group", 2),
          ]),
        ],
      },
    },
    generalNote: "Kou and Daisuke are mutually exclusive Strength-route choices. Their story and answers differ; bring a Strength Persona.",
  }),

  "P4G-yumi": makeConversationGuide({
    id: "P4G-yumi",
    name: "Yumi Ozawa",
    arcana: "Sun",
    source: URLS.sun,
    availability: "Monday, Tuesday and Thursday; Drama Club route.",
    unlock: "On or after April 25, join the Drama Club to start Yumi's route.",
    romance: "Romance route is available in the Sun link; the source walkthrough identifies the branch.",
    answers: {
      2: {
        groups: [
          group("Drama rehearsal line", [answer("Choose the supportive response", null)]),
          group("Yumi asks you to take the club seriously", [
            answer("Promise to give it your all", 3),
          ]),
        ],
      },
      4: {
        groups: [
          group("Yumi asks whether she was wrong", [
            answer("Say no", 3),
            answer("Say the problem was how she said it", 2),
          ]),
          group("Yumi says she wants to be elsewhere", [
            answer("Ask whether something is wrong", 3),
            answer("Offer to help", 2),
          ]),
          group("Yumi asks you to forget the incident", [
            answer("Say you cannot forget", 3),
            answer("Agree", 3),
          ]),
        ],
      },
      5: {
        groups: [
          group("Yumi asks why you came by", [
            answer("Say you were just passing by", 3),
            answer("Say you were worried", 2),
            answer("Say you got hurt", 2),
          ]),
        ],
      },
    },
    generalNote: "Yumi and Ayane are alternative Sun Social Links selected by choosing Drama or Music Club. Their rank conversations differ.",
  }),

  "P4G-ayane": makeConversationGuide({
    id: "P4G-ayane",
    name: "Ayane Matsunaga",
    arcana: "Sun",
    source: URLS.sun,
    availability: "Monday, Tuesday and Thursday; Music Club route.",
    unlock: "On or after April 25, join the Music Club to start Ayane's route.",
    romance: "Romance route is available in the Sun link; see the source walkthrough for the branch.",
    generalNote: "Yumi and Ayane are alternative Sun Social Links selected by choosing Drama or Music Club. Their rank conversations differ.",
  }),

  "P4G-naoki": makeConversationGuide({
    id: "P4G-naoki",
    name: "Naoki Konishi",
    arcana: "Hanged Man",
    source: URLS.naoki,
    availability: "Monday-Thursday; not on rainy days. School 1F, North Shopping District on holidays.",
    unlock: "From June 8, speak to Naoki repeatedly on consecutive days to initiate the link.",
    answers: {
      2: {
        groups: [
          group("Naoki explains why he has not eaten at the usual shop", [
            answer("Ask whether he is tired of the food", 3),
            answer("Ask whether he is too busy", 3),
            answer("Ask whether it is because of the murder", 2),
          ]),
          group("Naoki wonders what an admirable life means", [
            answer("Say you do not know", 3),
            answer("Suggest making his parents happy", 3),
            answer("Suggest contributing to society", 2),
          ]),
        ],
      },
    },
    generalNote: "Bring a Hanged Man Persona for the listed affinity values. Naoki's link requires repeated approaches before it begins.",
  }),

  "P4G-nanako": makeConversationGuide({
    id: "P4G-nanako",
    name: "Nanako Dojima",
    arcana: "Justice",
    source: URLS.nanako,
    availability: "At home on nights when Dojima is not present; availability is affected by story/dungeon progress.",
    unlock: "Begins automatically through the story. Rank 10 must be reached by October 31.",
    answers: {
      2: {
        groups: [
          group("Nanako hesitates to ask something", [
            answer("Tell her to go ahead and ask", 3),
            answer("Ask what is wrong", 2),
          ]),
          group("Nanako asks if you have siblings", [
            answer("Say you have a little sister", 3),
          ]),
        ],
      },
      3: {
        groups: [
          group("Nanako worries Dad will be disappointed", [
            answer("Offer to buy the item", 3),
            answer("Suggest buying it together", 3),
          ]),
          group("Nanako looks sad", [
            answer("Reassure her it is not her fault", 3, null, "Expression Level 3"),
            answer("Listen to her", null, null, "Expression Level 3"),
          ]),
        ],
      },
      4: {
        groups: [
          group("Nanako asks about death", [
            answer("Say people go to heaven", 3),
            answer("Say you do not know", 2),
          ]),
          group("Nanako asks why people do bad things", [
            answer("Say you do not know", 2),
          ]),
          group("Nanako wonders whether Dad values bad people more", [
            answer("Tell her he is protecting her", 2),
          ]),
        ],
      },
    },
    generalNote: "Nanako has a strict October 31 deadline. Bring a Justice Persona; gardening can also contribute affinity.",
  }),

  "P4G-dojima": makeConversationGuide({
    id: "P4G-dojima",
    name: "Ryotaro Dojima",
    arcana: "Hierophant",
    source: URLS.dojima,
    availability: "At home at night when available; availability depends on story and dungeon progress.",
    unlock: "Begins automatically on May 6. Expression Level 2 is needed for the first rank-up.",
    answers: {
      2: {
        groups: [
          group("Dojima asks what you do after school", [
            answer("Say you work", 3),
            answer("Say you spend time with friends", 2),
          ]),
          group("Dojima says you have little in common", [
            answer("Ask him to talk about himself", 3),
            answer("Ask whether he is bad at talking", 2),
          ]),
          group("Dojima compares you to a younger brother", [
            answer("Say that is a stretch", 3),
            answer("Joke about calling him big bro", 3),
          ]),
        ],
      },
    },
    generalNote: "Dojima's and Nanako's evening availability compete with each other. Bring a Hierophant Persona for affinity bonuses.",
  }),

  "P4G-sayoko": makeConversationGuide({
    id: "P4G-sayoko",
    name: "Sayoko Uehara",
    arcana: "Devil",
    source: URLS.sayoko,
    availability: "Wednesday, Thursday and Friday through the Hospital Janitor/Cleaning job at night.",
    unlock: "Take the hospital cleaning job (available from May 25) and attend twice.",
    answers: {
      2: {
        groups: [
          group("Sayoko makes an inappropriate offer", [
            answer("Ask what she means", 2),
            answer("Say you are not interested", 2),
          ]),
        ],
      },
      3: {
        groups: [
          group("Sayoko asks why you work there", [
            answer("Say it is for the money", 3),
            answer("Say you want to be near her", 2),
            answer("Say you need something to do", 2),
          ]),
          group("Sayoko asks whether you have a girlfriend", [
            answer("Say yes", 2),
            answer("Suggest she is right in front of you", 2),
          ]),
          group("Sayoko presses the point", [
            answer("Tell her to stop", 3),
            answer("Say no", 2),
          ]),
        ],
      },
    },
    generalNote: "Sayoko's link begins through the hospital job, not a normal daytime meeting. Bring a Devil Persona for affinity bonuses.",
  }),

  "P4G-hisano": makeConversationGuide({
    id: "P4G-hisano",
    name: "Hisano Kuroda",
    arcana: "Death",
    source: URLS.hisano,
    availability: "Sundays and holidays at the Samegawa Riverbank.",
    unlock: "Requires Sayoko's Devil link to reach Rank 4; then speak with Hisano at the riverbank.",
    generalNote: "The source explicitly says Hisano's dialogue choices do not alter affinity; the rank-up pace is fixed, and a matching Death Persona does not add a bonus.",
  }),

  "P4G-eri": makeConversationGuide({
    id: "P4G-eri",
    name: "Eri Minami",
    arcana: "Temperance",
    source: URLS.eri,
    availability: "Monday, Friday and Saturday through the Assistant Daycare Worker job at the South Shopping District bus stop.",
    unlock: "Take the Assistant Daycare Worker job (available from May 2) and attend twice.",
    generalNote: "The daycare job starts the link. Bring a Temperance Persona for the listed affinity values; consult the source for each rank's complete answer list.",
  }),

  "P4G-shu": makeConversationGuide({
    id: "P4G-shu",
    name: "Shu Nakajima",
    arcana: "Tower",
    source: URLS.shu,
    availability: "Tuesday, Thursday and Saturday through the Tutor job; not on rainy days.",
    unlock: "Requires Understanding Level 5 and the Tutor job, available from May 25.",
    answers: {
      1: {
        groups: [
          group("Shu asks which subject you will teach", [
            answer("Choose Math", null, "Raises Expression and Knowledge"),
            answer("Choose English", null, "Raises Expression and Knowledge"),
            answer("Choose PE", null, "Raises Diligence, Expression and Knowledge"),
          ]),
        ],
      },
      2: {
        groups: [
          group("Shu asks what success really guarantees", [
            answer("Choose the reassuring response", 2),
          ]),
          group("Shu asks whether you understand", [
            answer("Say you understand", 2),
          ]),
          group("The tutoring session is ending", [
            answer("Offer to stay and help", 2, null, "Diligence Level 5"),
          ]),
        ],
      },
    },
    generalNote: "The Tutor job requires Understanding Level 5. Bring a Tower Persona for the listed affinity bonuses.",
  }),

  "P4G-marie": makeConversationGuide({
    id: "P4G-marie",
    name: "Marie",
    arcana: "Aeon",
    source: URLS.marie,
    availability: "Wednesday, Saturday, Sunday and holidays; meet her at the Velvet Room.",
    unlock: "Available from April 18 by entering the Velvet Room. Rank 10 is required for the bonus dungeon.",
    romance: "Marie is romanceable; use the source walkthrough for the relationship branch.",
    answers: {
      3: {
        groups: [
          group("Marie asks what you do in the city", [
            answer("Play around", 3),
            answer("People-watch", 3),
            answer("Say there is nothing to do", 3),
          ]),
        ],
      },
    },
    generalNote: "Bring an Aeon Persona for affinity bonuses. Maxing Marie is required to unlock the Golden bonus dungeon.",
  }),

  "P4G-adachi": makeConversationGuide({
    id: "P4G-adachi",
    name: "Tohru Adachi",
    arcana: "Jester",
    source: URLS.adachi,
    availability: "Unusual rotating schedule at Junes by day and the Gas Station at night; available times depend on rank and date.",
    unlock: "A time-sensitive link. Reach Rank 6 by November 1 to continue the true-route progression.",
    generalNote: "Adachi has alternate story/end-route branches and a strict Rank 6 deadline. Use the linked walkthrough to verify his availability and route choices before spending time.",
  }),

  "P4G-teddie": {
    id: "P4G-teddie",
    name: "Teddie",
    arcana: "Star",
    type: "automatic",
    source: URLS.automatic,
    availability: "Story progression.",
    unlock: "Advances automatically through story events; no regular hangout schedule.",
    note: "The Star link is story-driven. Selectable conversation choices are not used to schedule ordinary rank-ups.",
    ranks: Object.fromEntries(
      RANKS.map((rank) => [
        rank,
        {
          note: "Automatic story progression. See the source walkthrough for the event that awards this rank.",
          groups: [],
        },
      ])
    ),
  },

  "P4G-fox": {
    id: "P4G-fox",
    name: "Hermit Fox",
    arcana: "Hermit",
    type: "quest",
    source: URLS.fox,
    availability: "Tatsuhime Shrine; requests can be completed as you explore Inaba.",
    unlock: "Available after May 5. Raise the link by completing the Fox's ema requests rather than hanging out.",
    note: "Fox's Social Link ranks are tied to completing shrine requests. Each rank increases the Fox's TV World healing support.",
    ranks: Object.fromEntries(
      RANKS.map((rank) => [
        rank,
        {
          note:
            rank === 1
              ? "Start the link by accepting the Fox's ema request."
              : "Complete the next required ema request and report back to the Fox.",
          groups: [],
        },
      ])
    ),
  },

  "P4G-margaret": {
    id: "P4G-margaret",
    name: "Margaret",
    arcana: "Empress",
    type: "fusion",
    source: URLS.margaret,
    availability: "Velvet Room; available once the requirements are met.",
    unlock: "Requires Knowledge Level 3 and the ability to perform the required Persona fusions.",
    note: "Margaret ranks up by presenting Personas with requested skills. These are fusion puzzles, not normal hangout conversations.",
    ranks: Object.fromEntries(
      RANKS.map((rank) => [
        rank,
        {
          note: `Complete Margaret's Rank ${rank} Persona fusion request. Open the solution guide for the exact Persona, skill and fusion recipe.`,
          groups: [],
        },
      ])
    ),
  },

  "P4G-fool": {
    id: "P4G-fool",
    name: "Investigation Team",
    arcana: "Fool",
    type: "automatic",
    source: URLS.automatic,
    availability: "Main story progression.",
    unlock: "Begins automatically as the Investigation Team forms and advances with story events.",
    note: "The Investigation Team's Fool link is awarded through story milestones rather than optional hangouts.",
    ranks: Object.fromEntries(
      RANKS.map((rank) => [
        rank,
        {
          note: "Automatic story progression. See the source walkthrough for the event that awards this rank.",
          groups: [],
        },
      ])
    ),
  },

  "P4G-igor": {
    id: "P4G-igor",
    name: "Igor",
    arcana: "Judgement",
    type: "automatic",
    source: URLS.automatic,
    availability: "Main story progression / Velvet Room events.",
    unlock: "Advances automatically during the late-game story route.",
    note: "The Judgement link is story-driven and tied to the late-game route; it does not use ordinary hangout choices.",
    ranks: Object.fromEntries(
      RANKS.map((rank) => [
        rank,
        {
          note: "Automatic story progression. See the source walkthrough for the event that awards this rank.",
          groups: [],
        },
      ])
    ),
  },
};

/*
 * Expanded Persona 4 Golden Social Link rank data.
 * Answer descriptions are original paraphrases of the linked walkthroughs.
 * Affinity values reflect the source's displayed values with a matching Arcana Persona.
 */
const completeP4GRanks = (id, rankEntries) => {
  const guide = P4G_SOCIAL_LINK_GUIDES[id];
  if (!guide) throw new Error(`Missing P4G guide entry: ${id}`);
  for (const [rankText, detail] of Object.entries(rankEntries)) {
    const rank = Number(rankText);
    guide.ranks[rank] = {
      note: detail.note || "",
      groups: detail.groups || [],
      routeNote: detail.routeNote || "",
    };
  }
};

// Chie - rank numbers in this table are the destination rank shown in the UI.
completeP4GRanks("P4G-chie", {
  1: { note: "The Chariot link begins automatically on April 18." },
  2: {
    groups: [
      group("Still, now's the time to train, right?", [answer("Right.", 3)]),
      group("...No?", [
        answer("I'm cool with it.", 3),
        answer("I guess so...", 2),
      ]),
    ],
  },
  3: {
    groups: [
      group("But me, I totally lose it! Kinda funny, huh?", [
        answer("It's cute.", 3, null, "Courage Level 3"),
        answer("It's very feminine.", 3),
        answer("It's hilarious.", 2),
      ]),
    ],
  },
  4: {
    groups: [
      group("W-well...", [
        answer("Quit bragging on her.", 3, null, "Courage Level 3"),
        answer("None of your business.", 2),
      ]),
      group("What should you do?", [
        answer("Hold Chie's hand.", 3, null, "Courage Level 3"),
        answer("Crack a joke.", 3),
        answer("Badmouth Takeshi.", 2),
      ]),
    ],
  },
  5: {
    groups: [
      group("Mmm... The meat and rice just flow through my veins...", [
        answer("You look so happy.", 3),
        answer("Looks delicious.", 3),
        answer("Wolfing it down, huh?", 3),
      ]),
      group("I hope she's not straining herself. Makes you worry, huh?", [
        answer("I'll look out for her.", 3),
        answer("I worry more for you.", 3),
        answer("Yukiko isn't that weak.", 3),
      ]),
    ],
  },
  6: {
    groups: [
      group("What cowards, ganging up on the weak like that!", [
        answer("Exactly.", 3),
      ]),
      group("We'll grab 'em and make them apologize! Right?", [
        answer("Of course.", 3),
      ]),
    ],
  },
  7: {
    groups: [
      group("Things aren't looking good...", [
        answer("Either Option (option 1 requires Level 4 Courage)", null),
      ]),
      group("I charged in by myself... Caused you trouble...", [
        answer("It's not trouble.", 2),
      ]),
    ],
  },
  8: {
    groups: [
      group("I feel like I missed the point...", [
        answer("That's the first step.", 3),
        answer("There's still time.", 3),
        answer("It's hard to face yourself.", 3),
      ]),
    ],
  },
  9: {
    routeNote: "This is the friendship/romance decision. The romantic route asks Chie to become your girlfriend; the friendship route keeps the bond as teammates.",
    groups: [
      group("Things aren't looking good...", [answer("Any Option is Fine", null)]),
      group("...was that stupid of me?", [
        answer("You protected that kid.", 3),
        answer("It all turned out okay.", 3),
      ]),
      group("What to do?", [
        answer("Will you be my girlfriend?", null, "Romance route"),
        answer("I'm counting on you.", null, "Friendship route"),
      ]),
    ],
  },
  10: {
    routeNote: "The final scene differs by the choice made at Rank 9.",
    groups: [
      group("Romance: If Chie is your girlfriend - Oh w-well, how did the room you had back home look?", [
        answer("It was messier.", 3, "Romance route"),
        answer("It was about the same.", 3, "Romance route"),
      ]),
      group("Romance: If Chie is your girlfriend - I was thinking... maybe both of us together...", [
        answer("That sounds good.", 3, "Romance route"),
      ]),
      group("Romance: If Chie is your girlfriend - What should you do?", [
        answer("Either Option", null, "Romance route"),
      ]),
      group("Romance: If Chie is your girlfriend - Wh-what am I saying...?", [
        answer("Either Option", null, "Romance route"),
      ]),
      group("Friendship: if you're not dating - We are always teammates... that's it!", [
        answer("Certainly!", null, "Friendship route"),
        answer("We can be more than that.", null, "Friendship route"),
      ]),
    ],
  },
});

// Yosuke
completeP4GRanks("P4G-yosuke", {
  1: { note: "The Magician link begins automatically through the story on April 16." },
  2: {
    groups: [
      group("Sorry about that. You know me, I'm infamous around here.", [
        answer("It must be tough.", 3),
      ]),
    ],
  },
  3: {
    groups: [
      group("Wait a minute... Am I starting to sound like Teddie?", [
        answer("Hmm, you're looking hairier.", 3),
        answer("Teddie's cute.", 2),
      ]),
      group("Looks like someone got my address. I get a lot of spam.", [
        answer("Any Answer", null),
      ]),
    ],
  },
  4: {
    groups: [
      group("Phew, I'm beat... I am not the complaints department...", [
        answer("You're incredible.", 3),
        answer("Don't strain yourself.", 2),
        answer("That must be hard.", 1),
      ]),
      group("I have to do what I can...", [
        answer("That's the spirit!", 3),
      ]),
    ],
  },
  5: {
    groups: [
      group("So...? You keep the goods under your futon?", [
        answer("Of course.", 3),
        answer("Huh?", 3),
      ]),
      group("So, you ever invited a girl in here?", [
        answer("I will soon.", 3),
      ]),
    ],
  },
  6: {
    groups: [
      group("But hey, I'm glad you were there! Thanks.", [
        answer("No problem.", 3),
        answer("Tell me next time!", 3),
        answer("It was fun.", 3),
      ]),
      group("So... there's no need to bother with outsiders.", [
        answer("You're right.", 3),
        answer("Man, you're mature.", 3),
      ]),
    ],
  },
  7: {
    groups: [
      group("They started to badmouth Saki-senpai...", [answer("Any Answer", null)]),
      group("I just blurted out a buncha crap, huh?", [answer("Any Answer", null)]),
    ],
  },
  8: {
    groups: [
      group("But then...", [answer("Any Answer", null)]),
      group("I'm sorry... Saki-senpai. I'm sorry.", [answer("Any Answer", null)]),
      group("I think I'm all cried out...", [answer("Any Answer", null)]),
    ],
  },
  9: {
    groups: [
      group("Yosuke is smiling sadly...", [answer("Cheer up.", 2)]),
      group("Just being born, living your life... Before you know it, you're already special to someone.", [
        answer("You're right.", 3),
        answer("That's not true.", 3),
        answer("I don't get it.", 3),
      ]),
    ],
  },
  10: { note: "The final rank has no affinity-critical answer listed by the source." },
});

// Yukiko
completeP4GRanks("P4G-yukiko", {
  1: { note: "Yukiko's Priestess link begins through story progression; available from May 17." },
  2: {
    groups: [
      group("Sensei recommended this book to me because it has details on a bunch of different job licenses...", [
        answer("Going to apply for one?", 3),
        answer("Sensei?", 2),
      ]),
      group("I was thinking something along the lines of an interior decorator... what do you think?", [
        answer("Sound's good.", 3),
        answer("What's that?", 2),
      ]),
    ],
  },
  3: {
    groups: [
      group("Even eggs come in so many varieties...", [
        answer("Making dinner at the inn?", 3),
        answer("On an errand?", 2),
      ]),
      group("So I'm going to get some practice while I can!", [
        answer("Good luck.", 3),
      ]),
      group("W-will... you?", [
        answer("Count me in!", 3, null, "Courage Level 4"),
        answer("I don't mind.", 2),
      ]),
    ],
  },
  4: {
    groups: [
      group("For some reason, an unusually pungent smell hangs in the air.", [
        answer("Let's eat!", 3, null, "Courage Level 3"),
        answer("Hold on, my stomach...", 2),
        answer("Have you tried it?", 2),
      ]),
      group("Yukiko looks sad...", [
        answer("There's always next time.", 3),
      ]),
      group("Umm... I'm sorry to drag you around...", [
        answer("I'm having fun.", 3),
        answer("It's okay.", 2),
        answer("Just don't feed me.", 2),
      ]),
    ],
  },
  5: {
    groups: [
      group("Then the furniture department. I want to look at the desk. Those and the lamps...", [
        answer("What's all this for?", 3),
      ]),
      group("Those people are from some TV station. They wanted to cover the Amagi Inn.", [
        answer("Any Answer", null),
      ]),
      group("...I'd feel better about leaving.", [answer("Either Answer", null)]),
    ],
  },
  6: {
    groups: [
      group("I wrote down everything I need, so this shouldn't take that long.", [
        answer("Gotten any better yet?", 2),
      ]),
      group("But it's not turning out quite like it does in the book, even though I'm following the directions.", [
        answer("Keep practicing.", 3),
      ]),
      group("Are they that worried about my cooking...?", [
        answer("They care for you.", 3),
      ]),
    ],
  },
  7: {
    groups: [
      group("Once I leave this town... I won't be able to come here again, will I...?", [
        answer("Either Answer", null),
      ]),
      group("They all have the wrong idea... I'm really sorry...", [
        answer("It's okay.", 3),
        answer("They're not mistaken.", 3),
      ]),
    ],
  },
  8: {
    groups: [
      group("I'm sorry, I have to go.", [answer("Any Answer", null)]),
      group("W-was I scary?", [
        answer("You were cool.", 3),
        answer("You should've said more.", 3),
      ]),
    ],
  },
  9: {
    routeNote: "The relationship decision is made here. Choose the romantic response to date Yukiko, or select the friendly response to stay friends.",
    groups: [
      group("Are you going to wish for something?", [
        answer("For everyone...", 3),
        answer("For you...", 3),
        answer("For me.", 2),
      ]),
      group("I-is it okay... for me to ask...?", [
        answer("I really like you.", null, "Romance route"),
        answer("You're my classmate", null, "Friendship route"),
        answer("You're my friend.", null, "Friendship route"),
      ]),
    ],
  },
  10: { note: "All choices at Rank 10 are neutral on both the Romance and Friendship routes." },
});

// Kanji
completeP4GRanks("P4G-kanji", {
  1: { note: "Kanji's Emperor link must be initiated on or after June 9 by speaking to a female student on Yasogami 2F, finding Kanji in Practice Building 1F, and saying \"Yes I do\"." },
  2: {
    groups: [
      group("She's always apologizing for me. She's been sprouting more and more white hairs...", [
        answer("Apologize to her.", 3),
        answer("You just need to change.", 3),
        answer("That's what kids do.", 2),
      ]),
    ],
  },
  3: {
    groups: [
      group("......", [answer("Any Answer", null)]),
      group("Sorry. Looks like it was no big deal...", [answer("Any Answer", null)]),
      group("He's always had trouble getting along with people. He didn't have any friends like you before.", [
        answer("Any Answer", null),
      ]),
    ],
  },
  4: {
    groups: [
      group("Ugh... when you met Ma at the hospital... she say anything about me?", [
        answer("Plenty.", 3),
        answer("Nothing in particular.", 2),
      ]),
      group("Oh, uhh... I'm gonna go now.", [
        answer("I'll go with you.", 3),
        answer("Violence isn't the answer.", 3),
      ]),
      group("Oh... Anyways, sorry 'bout dragging you into this...", [
        answer("You're giving him a new one?", 3),
      ]),
    ],
  },
  5: {
    groups: [
      group("Er...", [answer("Either Answer", null)]),
      group("Hah, he said I'm cool...", [
        answer("It was pretty amazing.", 3),
        answer("Don't get cocky.", 2),
      ]),
    ],
  },
  6: {
    groups: [
      group("Strange situation I got myself into, ain't it?", [
        answer("Any Answer", null),
      ]),
    ],
  },
  7: {
    groups: [
      group("That okay with you, \"big bro\"?", [
        answer("I want to learn too.", 3),
        answer("Yeah, go ahead.", 3),
        answer("Don't call me bro.", 3),
      ]),
      group("There's something else I gotta confront too, ain't there?", [
        answer("Any Answer", null),
      ]),
    ],
  },
  8: {
    groups: [
      group("... Come with me.", [
        answer("You got a warrant?", 3),
        answer("Kanji didn't do anything.", 3),
      ]),
      group("Hmph, so you admit it. Not a shred of remorse, either.", [
        answer("Either Answer", null),
      ]),
      group("What a load of... There's no way you're getting me to believe that!", [
        answer("Tell him, Kanji.", 3),
        answer("Believe it!", 3),
        answer("The truth is the truth.", 2),
      ]),
    ],
  },
  9: {
    groups: [
      group("It's the first time I went on my own... Well, I had a lot to tell him.", [
        answer("How was it?", 3),
        answer("Why didn't you go before?", 3),
        answer("Tell him?", 2),
      ]),
      group("As long as there's someone like that snot-nosed kid to accept me, I ain't afraid of nothing!", [
        answer("Find more of them.", 3),
        answer("Good for you.", 3),
      ]),
    ],
  },
  10: { note: "No choices at this rank change how much of a social link boost you earn with Kanji." },
});

// Rise
completeP4GRanks("P4G-rise", {
  1: { note: "Rise's Lovers link starts automatically on July 23." },
  2: {
    groups: [
      group("But it's a little embarrassing to show up alone, you know?", [
        answer("Just order takeout.", 3),
        answer("So you don't eat out?", 3),
        answer("Why?", 2),
      ]),
    ],
  },
  3: {
    groups: [
      group("It'll take time to get back, so let's walk around quick!", [
        answer("You come here often?", 3),
        answer("Can't you shop in Inaba...?", 3),
        answer("What are you looking for?", 3),
      ]),
    ],
  },
  4: {
    groups: [
      group("Rise is worried...", [
        answer("Grab her hand and run.", 3),
        answer("Call the police.", 3),
      ]),
      group("Rise looks desperate...", [answer("Go along with her.", 3)]),
      group("I'm sorry... Lying about marrying you and all...", [
        answer("I don't mind.", 3),
        answer("It... It was a lie?", 3),
      ]),
    ],
  },
  5: {
    groups: [
      group("Senpai, have you ever thought that you're pushing yourself too far, or that you were just acting...?", [
        answer("All the time.", 3),
        answer("Sometimes.", 3),
        answer("Not really.", 2),
      ]),
      group("You're with me right now because I'm Risette, yeah?", [
        answer("No.", 3),
        answer("I don't know.", 3),
      ]),
    ],
  },
  6: {
    groups: [
      group("A fan letter came, you see...", [answer("Any Answer", null)]),
      group("To think I trusted him... I feel betrayed!", [answer("Any Answer", null)]),
      group("I gave up on being Risette. I can't meet her expectations...", [
        answer("She'll understand.", 3, null, "Level 5 Understanding required"),
        answer("Having second thoughts?", 3),
      ]),
      group("Doesn't that sound fun? H-how about it? Haha... ha...", [
        answer("If you're serious...", 3),
        answer("Sounds great.", 3),
      ]),
    ],
  },
  7: {
    groups: [
      group("She was cute, so I figured she would sell.", [answer("Any Answer", null)]),
      group("You like having such a cute underclassman, right? I'm an ex-idol, after all.", [
        answer("That part doesn't matter.", 3),
        answer("I'm happy.", 2),
      ]),
      group("Rise looks helpless...", [
        answer("Laugh it off.", 3, null, "Level 5 Courage required"),
        answer("Move closer to her.", 3),
        answer("Cheer her up.", 3),
      ]),
    ],
  },
  8: {
    routeNote: "This is the romance/friendship decision for Rise.",
    groups: [
      group("Senpai... I... I don't know why I'm crying...", [
        answer("Any Answer", null),
      ]),
      group("...You sense this is an important moment. There's no turning back.", [
        answer("Hold her.", null, "Romance route"),
        answer("Stand there.", null, "Friendship route"),
      ]),
    ],
  },
  9: {
    groups: [
      group("And yet... I felt so angry about it... why do you think that is?", [
        answer("Risette is Rise, too.", 3),
        answer("You regret leaving.", 3),
        answer("You're selfish.", 3),
      ]),
    ],
  },
  10: {
    groups: [
      group("Romance: If Rise is your girlfriend - I'll ask the man himself! So - where do you hide them?", [
        answer("Any Answer", null, "Romance route"),
      ]),
      group("Friendship: if you're not dating", [
        answer("No Choices in this Branch", null, "Friendship route"),
      ]),
    ],
  },
});

// Naoto
completeP4GRanks("P4G-naoto", {
  1: { note: "Available from October 21. Talk to Naoto for the mission, speak to the man in black near Aiya (first option requires Level 5 Knowledge), then return to Naoto at school (requires Level 5 Courage)." },
  2: {
    groups: [
      group("I'd chalk it up as a prank.", [
        answer("I'm still worried about you.", 3),
      ]),
      group("........", [answer("Any Answer", null)]),
      group("I don't know about those, but my belongings aren't of any particular value, so...", [
        answer("Remember that card...?", 3),
        answer("You should be careful.", 3),
      ]),
    ],
  },
  3: {
    groups: [
      group("Naoto is holding a sealed letter...", [
        answer("A challenge for a duel?", 3),
        answer("That card business again...?", 3),
      ]),
      group("How misleading... A sealed letter at a time like this...", [
        answer("Any Answer", null),
      ]),
    ],
  },
  4: {
    groups: [
      group("For some Naoto is holding a card.", [
        answer("That 'Card' again?", 3),
      ]),
      group("I haven't the time to waste on this...", [answer("Any Answer", null)]),
      group("But... to ignore it only makes me angry!", [
        answer("Let's catch him together.", 3),
        answer("Good luck.", 3),
      ]),
    ],
  },
  5: {
    groups: [
      group("Sigh... What should I do...? [May not appear depending on story progress]", [
        answer("Burn it.", 3),
      ]),
      group("Eating letters with a red face...? This is...?", [
        answer("A mailbox.", 3),
      ]),
      group("Grampa had this? Why did he keep it...?", [
        answer("Good, you got it back.", 3),
      ]),
      group("I, er... I think I'll let this lay out... And, umm, if possible...", [
        answer("Let's do it.", 3),
        answer("I guess I'll help.", 2),
        answer("You're on your own.", -1, "Social Link Rank Down"),
      ]),
    ],
  },
  6: {
    routeNote: "The first romance flag is set by choosing \"I'm glad you're a girl.\"",
    groups: [
      group("Why you, though...?", [
        answer("Because I looked reliable.", 3),
        answer("Because we looked close.", 3),
        answer("Because I looked useless.", 3),
      ]),
      group("When the banks close, the fruit tree grows. By the large seven at the third is the spot I chose.", [
        answer("The numbers are important.", 3),
      ]),
      group(".........", [
        answer("I'm glad you're a girl.", null, "Romantic Relationship Flag 1"),
        answer("Your gender doesn't matter.", 3, "Friendship only"),
      ]),
    ],
  },
  7: {
    groups: [
      group("Perhaps the 'minus' part is important...", [
        answer("Subtract '40' and '4'?", 3),
      ]),
      group("I feel that... I'm undergoing a change.", [
        answer("Don't be afraid.", 3),
      ]),
    ],
  },
  8: {
    routeNote: "The second romance flag requires protecting Naoto when threatened, and the confession requires picking both romance flags.",
    groups: [
      group("We may be able to catch him in the act.", [
        answer("I feel kinda sad.", 3),
        answer("You seem happy.", 3),
        answer("Don't put yourself at risk.", 2),
      ]),
      group("The man brandished a knife.", [
        answer("Protect Naoto", null, "Romantic Relationship Flag 2"),
        answer("Run with Naoto.", null, "Friendship Route"),
        answer("Fight back.", null, "Friendship Route"),
      ]),
      group("Why...!? [Relationship Route, only if you picked both romance flags]", [
        answer("Because I love you.", null, "Romantic Relationship"),
        answer("Because we're friends.", null, "Friendship"),
      ]),
    ],
  },
  9: {
    groups: [
      group("A place I'd be fond of...?", [answer("Somewhere high.", 3)]),
      group("Next, what I 'can't stand' to do. There are several possibilities, but...", [
        answer("Throwing things away?", 3),
      ]),
    ],
  },
  10: { note: "On the Romance branch, pick \"I like it higher.\" for an additional costume from the Christmas date event (if dating before 12/22 with dungeons up to that point cleared). Friendship choices are neutral." },
});

// Ai
completeP4GRanks("P4G-ai", {
  1: { note: "Reach Rank 4 with Strength (Fellow Athletes), meet Ai, then accept skipping class in school 1F (requires Level 3 Courage)." },
  2: {
    groups: [
      group("Hmm, doesn't look like they've gotten anything new in. I already have all of this...", [
        answer("We'll have to come back.", 3),
      ]),
      group("Buy me an iced latte.", [
        answer("Buy it yourself.", 3),
        answer("Let's split one.", 2),
      ]),
      group("They should get rid of all the salespeople and put in vending machines. Press a button, and outcome your clothes.", [
        answer("Either Answer", null),
      ]),
    ],
  },
  3: {
    groups: [
      group("What should we do instead?", [
        answer("Let's just chill.", 3),
        answer("Come shopping with me.", 2),
      ]),
      group("Looking at it from your perspective, I'd say you got pretty lucky.", [
        answer("Either Answer", null),
      ]),
      group("Ai rejected him without a second thought...", [
        answer("Can't you be nice?", 0, "S-Link Advances"),
        answer("You coulda talked to him...", 0, "S-Link Advances"),
        answer("That was downright cruel...", -1, "Reverses S-Link 1 Rank"),
      ]),
    ],
  },
  4: {
    groups: [
      group("The conversation is getting more and more vulgar...", [
        answer("Stop them.", 3),
        answer("Ignore them.", 2),
      ]),
      group("....... [Are looks everything?]", [
        answer("Hey, let's go.", 3),
        answer("Did you hear them?", 3),
      ]),
    ],
  },
  5: {
    groups: [
      group("Th-thank you for that, last time...", [
        answer("What are you talking about?", 2),
        answer("You're welcome.", 2),
      ]),
      group("Do you think maybe I'm his type? O-or do you think he hates... people like me?", [
        answer("Have a little confidence.", 3),
        answer(".......", 2),
      ]),
      group("All I need you to do is... ask him what's his type. That's it.", [
        answer("No problem.", 0, "S-Link Advances"),
        answer("Not gonna happen!", -1, "Reverses S-Link 1 Rank"),
      ]),
    ],
  },
  6: {
    note: "Splits between the Temporary Lovers / Doomed Relationship Path and the Normal Path.",
    routeNote: "For the Normal Path, choose \"......\" when Ai jokes about going out with you, then choose \"Are you sure about that?\" if the follow-up question appears.",
    groups: [
      group("But if I can't be loved, then what's the point?!", [
        answer("Any Answer", null),
      ]),
      group("It's not like I have any other redeeming qualities...", [
        answer("Any Answer", null),
      ]),
      group("Haha, just kidding...", [
        answer("I'll be your boyfriend.", null, "Temporary Lovers / Doomed Relationship Path"),
        answer("......", null, "Normal Path"),
      ]),
      group("Hey... why don't you and I just go out? [Only if you picked '......' in the previous question]", [
        answer("Sounds good.", null, "Temporary Lovers / Doomed Relationship Path"),
        answer("Are you sure about that?", null, "Normal Path"),
      ]),
    ],
  },
  7: {
    groups: [
      group("Normal Route - I'm sorry. I don't mean to keep making you hang out with me...", [
        answer("I don't mind.", 3, "Normal Route"),
      ]),
      group("Normal Route - I wonder why...?", [
        answer("Because we're friends.", 3, "Normal Route"),
        answer("You have a crush on me.", 3, "Normal Route"),
        answer("Because I'm special to you.", 2, "Normal Route"),
      ]),
      group("Temporary Lovers Route - Hey, why don't you pick out some clothes for me? What do you think I'd look good in?", [
        answer("Sexy clothes.", 3, "Temporary Lovers Route"),
        answer("Cute clothes.", 3, "Temporary Lovers Route"),
      ]),
      group("Temporary Lovers Route - Isn't that right?", [
        answer("Yep.", 3, "Temporary Lovers Route"),
      ]),
      group("Temporary Lovers Route - ...do you think I'm pretty?", [
        answer("Of course you are.", 3, "Temporary Lovers Route"),
      ]),
    ],
  },
  8: {
    groups: [
      group("Normal Route - He was just.. A normal, good guy. I guess what I felt was a kind of fleeting thing.", [
        answer("Happens all the time.", 3, "Normal Route"),
      ]),
      group("Temporary Lovers Route - Do you love me?", [
        answer("Of course.", 3, "Temporary Lovers Route"),
      ]),
      group("Temporary Lovers Route - You need me, right?", [
        answer("Naturally...", 3, "Temporary Lovers Route"),
      ]),
    ],
  },
  9: {
    note: "On the Temporary Lovers Route, choosing \"We need time apart.\" breaks the Social Link permanently.",
    routeNote: "Choose \"Sure.\" or \"I knew the whole time.\" on the Temporary Lovers Route to stay friends without breaking the link.",
    groups: [
      group("Normal Route - Things don't look good... you feel Ai is in danger.", [
        answer("Help her.", null, "Normal Route"),
      ]),
      group("Normal Route - Uh... sorry, was that unnecessary?", [
        answer("Are you alright?", 3, "Normal Route"),
        answer("That was reckless of you.", 3, "Normal Route"),
      ]),
      group("Temporary Lovers Route - I think we need to... break up.", [
        answer("Any Answer", null, "Temporary Lovers Route"),
      ]),
      group("Temporary Lovers Route - I'm so worthless...", [
        answer("That's not true.", 3, "Temporary Lovers Route"),
        answer("You decide your own worth.", 3, "Temporary Lovers Route"),
        answer("Then let's find your value.", 2, "Temporary Lovers Route"),
      ]),
      group("Temporary Lovers Route - I'm sure you'll eventually hate me... and then you'll leave me.", [
        answer("Any Answer", null, "Temporary Lovers Route"),
      ]),
      group("Temporary Lovers Route - Is there any way... that we could just be friends?", [
        answer("Sure.", 3, "Temporary Lovers Route"),
        answer("I knew the whole time.", 3, "Temporary Lovers Route"),
        answer("We need time apart.", null, "S-Link breaks and cannot be advanced further"),
      ]),
    ],
  },
  10: {
    groups: [
      group("Normal Route - What will you do?", [
        answer("Accept it.", null, "Lovers' Romantic Relationship Trigger"),
        answer("Reject her.", null, "Friendship only"),
      ]),
      group("Temporary Lovers Route - Still... I'm not good at being alone. I know it's a lot to ask, but... will you stay by my side?", [
        answer("Any Answer", null, "Friendship"),
      ]),
    ],
  },
});

// Strength: Kou (Basketball)
completeP4GRanks("P4G-kou", {
  1: { note: "Choose the Basketball Club when joining a school club to follow Kou's Strength route." },
  2: {
    groups: [
      group("Kou suggests where to spend time", [
        answer("Go to Junes or Aiya with him", 3),
        answer("Head home instead", 2),
      ]),
      group("Kou reacts to the sweets", [
        answer("Respond to his jealousy", 2),
      ]),
      group("Kou asks whether the plan is acceptable", [
        answer("Agree", 2),
        answer("Say it is fine", 2),
      ]),
    ],
  },
  3: {
    groups: [
      group("Kou asks for help", [answer("Agree to help", 3)]),
      group("Kou discusses the sport", [
        answer("Recognize it is still a sport", 2),
        answer("Say you understand", 2),
      ]),
      group("Kou asks whether you will help again", [
        answer("Promise to help", 3),
        answer("Ask what you can do", 2),
      ]),
    ],
  },
  4: {
    groups: [
      group("Kou talks about the high-society gathering", [
        answer("Either understanding response", 2),
      ]),
      group("Kou needs encouragement", [
        answer("Either supportive response", 2),
      ]),
    ],
  },
  5: {
    groups: [
      group("Kou's behavior surprises you", [
        answer("Say he has some nerve", 3),
        answer("Ask what is wrong", 2),
      ]),
      group("Kou asks what he should do", [
        answer("Suggest doing something fun", 3),
        answer("Suggest taking a break", 2),
      ]),
    ],
  },
  6: {
    groups: [
      group("Kou explains the situation", [answer("Any answer", null)]),
      group("Kou asks what you think", [
        answer("Agree with him", 3),
        answer("Say the plan is impossible", 2),
        answer("Say you will save him", 2),
      ]),
      group("Kou asks how to approach the situation", [
        answer("Suggest acting as the strategist", 2),
        answer("Mention blackmail", 2),
        answer("Ask what he wants for himself", 2),
      ]),
    ],
  },
  7: { note: "The source does not list affinity-sensitive choices for this rank." },
  8: {
    groups: [
      group("Kou starts to walk away", [answer("Catch up to him", 3)]),
      group("Kou asks what you found out", [
        answer("Ask if he is okay", 3),
        answer("Ask whether he learned anything", 3),
      ]),
    ],
  },
  9: {
    groups: [
      group("Kou jumps to a conclusion", [
        answer("Tell him not to assume too quickly", 3),
        answer("Ask whether the message was written recently", 3),
        answer("Any other response", null),
      ]),
    ],
  },
  10: { note: "The final rank has no affinity-critical answers listed by the source." },
});

// Strength: Daisuke (Soccer)
completeP4GRanks("P4G-daisuke", {
  1: { note: "Choose the Soccer Club when joining a school club to follow Daisuke's Strength route." },
  2: {
    groups: [
      group("Daisuke asks for help after practice", [
        answer("Help with the cleanup", null, "Raises Understanding"),
      ]),
      group("Daisuke thanks everyone who helped", [
        answer("Thank the group", 2),
      ]),
    ],
  },
  3: { note: "This rank advances without an affinity-critical answer." },
  4: {
    groups: [
      group("Daisuke complains about girls", [
        answer("Agree with his frustration", 2),
      ]),
    ],
  },
  5: {
    groups: [
      group("Kou praises your efforts", [
        answer("Say you are only getting started", 3),
        answer("Thank the others", 2),
      ]),
    ],
  },
  6: {
    groups: [
      group("Daisuke talks about supporting his family", [
        answer("Encourage him to support them", 3, null, "Understanding Level 4"),
        answer("Say it is not a problem", 2),
      ]),
    ],
  },
  7: {
    groups: [
      group("Daisuke brings up the situation", [answer("Any answer", null)]),
      group("Daisuke invites you to eat", [
        answer("Accept the invitation", 3),
      ]),
      group("Daisuke connects events together", [
        answer("Say it could be related", 3),
      ]),
      group("Daisuke explains a problem", [
        answer("Engage with the problem", 3),
      ]),
      group("Daisuke asks for help", [answer("Agree to help", 3)]),
    ],
  },
  8: {
    groups: [
      group("Daisuke tries to stop an argument", [
        answer("Help stop the quarrel", 3),
      ]),
      group("Daisuke talks about sincerity", [
        answer("Say sincerity is his strongest trait", 3),
      ]),
    ],
  },
  9: {
    groups: [
      group("Daisuke reflects on his feelings", [
        answer("Either supportive response", 3),
      ]),
    ],
  },
  10: { note: "The final rank has no affinity-critical answers listed by the source." },
});

// Sun: Yumi (Drama Club)
completeP4GRanks("P4G-yumi", {
  1: { note: "Available from April 25 by joining the Drama Club." },
  2: {
    groups: [
      group("The line began...", [answer("What crazes me is not...", 0)]),
      group("Then it went...", [answer("Any Answer", null)]),
      group("...but I do want us to take it seriously, so give it a shot, okay?", [
        answer("I'll give it my all!", 3),
      ]),
    ],
  },
  3: {
    groups: [
      group("Huh...? Oh, er... what should I do? We're still...", [
        answer("Either Answer", null),
      ]),
      group("Wh-when did you get here?! Were you listening to me?", [
        answer("Either Answer", null),
      ]),
      group("Yumi is trembling with anger...", [answer("Either Answer", null)]),
    ],
  },
  4: {
    groups: [
      group("...was I wrong when I said that?", [
        answer("No.", 3),
        answer("It was how you said it.", 2),
      ]),
      group("...anywhere but at home.", [
        answer("Is something wrong.", 3),
        answer("I'll help.", 2),
      ]),
      group("Just forget about this, okay?", [
        answer("I can't forget?", 3),
        answer("Okay.", 3),
      ]),
    ],
  },
  5: {
    groups: [
      group("Why are you...?", [
        answer("Just passing by.", 3),
        answer("I was worried about you.", 2),
        answer("I got hurt.", 2),
      ]),
    ],
  },
  6: {
    groups: [
      group("...I just came from dad's - that man's room...", [
        answer("How is your mother?", 2),
      ]),
      group("...why do I have to go through all of this? Why me?!", [
        answer("Any Answer", null),
      ]),
    ],
  },
  7: {
    groups: [
      group("...He's so stupid.", [answer("He's a kind father.", 3)]),
    ],
  },
  8: {
    groups: [
      group("There's... just some things I just don't understand.", [
        answer("Gently encourage her.", 3),
        answer("Cry together.", 3),
      ]),
    ],
  },
  9: {
    groups: [
      group("Yumi is not doing good.", [answer("Any Answer", null)]),
      group("Yumi seems to be enduring the tragedy.", [
        answer("Any Answer", null),
      ]),
      group("I am good at something... but what kind of thing?", [
        answer("Think about it slowly.", 3),
        answer("You're always cheerful.", 3),
        answer("The things that can be done.", 3),
      ]),
    ],
  },
  10: {
    routeNote: "The final scene differs by friendship or romance route.",
    groups: [
      group("I'll turn around, so if you're going to reject me, just leave the room. That way, I won't have to see you go...", [
        answer("Hug her.", null, "Lovers Romantic Relationship"),
        answer("Leave.", null, "Friendship"),
      ]),
    ],
  },
});

// Sun: Ayane (Music Club)
completeP4GRanks("P4G-ayane", {
  1: {
    groups: [
      group("Do you have any questions?", [
        answer("Any Answer (3rd choice requires Courage)", null),
      ]),
      group("Cleanup looks like a big task for just one person...", [
        answer("Help out.", null, "Understanding stat raised"),
        answer("Watch.", null),
      ]),
    ],
  },
  2: {
    groups: [
      group("I wish I had as much talent as you.", [
        answer("You do have talent.", 3),
        answer("Effort is what matters.", 2, null, "Understanding stat required"),
      ]),
      group("Cleanup looks like a big task for just one person...", [
        answer("Help out.", 3, null, "Understanding stat raised"),
        answer("Watch.", 2, null, "Diligence stat raised"),
      ]),
    ],
  },
  3: {
    groups: [
      group("I think I'll stick around and practice. I was out so long, I didn't even touch my trombone.", [
        answer("Forget about it today.", 3),
        answer("You want me to help?", 2),
      ]),
      group("...not that I'll be in it, but still...", [
        answer("Either Choice", null),
      ]),
      group("Because there are lots of other things I can do for the club. Scheduling, accounting, cleaning up...", [
        answer("That's a great attitude.", 2),
      ]),
    ],
  },
  4: {
    groups: [
      group("Shoot... I still can't play the part I was messing up last time.", [
        answer("Why don't you give up?", null, null, "Courage Level 3 required"),
      ]),
      group("It'd be nice to be able to play outside, but I'd embarrass myself if I went alone...", [
        answer("Want me to help out?", 3, null, "Understanding required, Expression raised"),
        answer("Alright, follow me.", 3, null, "Courage required, Expression raised"),
      ]),
    ],
  },
  5: {
    groups: [
      group("As the others leave, Ayane stays engrossed in her practice...", [
        answer("Either Answer", null),
      ]),
      group("I can't... I can't do it...", [
        answer("It's okay to mess up.", 3, null, "Understanding Level 3 required"),
        answer("Don't worry, you can do it.", null, "Expression stat raised"),
      ]),
    ],
  },
  6: { note: "This rank raises automatically with no further input required." },
  7: {
    groups: [
      group("The other members are remaining silent...", [
        answer("Stick up for Ayane.", null, "Expression raised"),
      ]),
      group("Ayane is weeping...", [
        answer("Hold her.", 3),
        answer("Comfort her.", null, "Expression raised"),
      ]),
    ],
  },
  8: {
    routeNote: "This is the friendship/romance branch.",
    groups: [
      group("What should you do...?", [
        answer("Reveal your feelings for her.", null, "Lovers Romantic Relationship"),
        answer("Change the subject.", null, "Friendship"),
      ]),
    ],
  },
  9: {
    groups: [
      group("Romance Path - Ayane looks at the ground nervously.", [
        answer("Wanna come to my house?", 3, "Romance Path", "Courage stat required"),
        answer("Wanna go out and have fun?", 3, "Romance Path"),
        answer("Wanna go grab some food?", 3, "Romance Path"),
      ]),
      group("Friendship Path", [
        answer("Automatic Progression", null, "Friendship Path"),
      ]),
    ],
  },
  10: { note: "Automatic progression on both the Romance and Friendship paths." },
});

// Naoki Konishi
completeP4GRanks("P4G-naoki", {
  1: { note: "After June 8, speak to Naoki repeatedly on consecutive days to initiate the link." },
  2: {
    groups: [
      group("Naoki explains why he has avoided the family shop", [
        answer("Ask if he is tired of the food", 3),
        answer("Ask if he is too busy", 3),
        answer("Ask whether the murder case is involved", 2),
      ]),
      group("Naoki considers what makes a life worthwhile", [
        answer("Say you are not sure", 3),
        answer("Suggest making his parents happy", 3),
        answer("Suggest contributing to society", 2),
      ]),
    ],
  },
  3: {
    groups: [
      group("Naoki shares a story", [
        answer("Invite him to share more", 3),
        answer("Make a joke about yourself", 3),
        answer("Tell him a joke", 3),
      ]),
      group("Naoki is quiet about his family", [
        answer("Defend him", 3),
        answer("Challenge him to speak up", 3),
      ]),
    ],
  },
  4: {
    groups: [
      group("A woman insults Naoki", [
        answer("Talk back to her", 3, null, "Courage Level 4"),
        answer("Try flattering her instead", 3, null, "Expression Level 4"),
      ]),
      group("Naoki blames himself", [
        answer("Tell him it is not his fault", 3),
      ]),
    ],
  },
  5: {
    groups: [
      group("Naoki considers an idea", [
        answer("Agree that it is a good idea", 3),
      ]),
      group("Naoki continues the discussion", [answer("Any response", null)]),
    ],
  },
  6: {
    groups: [
      group("Naoki talks about his family", [answer("Any response", null)]),
      group("Naoki worries that he is alone", [
        answer("Say he is not the only one", 3),
        answer("Say you understand him", 3),
      ]),
    ],
  },
  7: {
    groups: [
      group("Naoki asks whether you mind", [
        answer("Say you do not mind", 3),
        answer("Ask whether this is the last time", 3),
      ]),
    ],
  },
  8: {
    groups: [
      group("Naoki asks about the situation", [
        answer("Say you cannot ignore him", 3),
        answer("Say not to group you with everyone else", 3),
      ]),
      group("Naoki talks about himself", [answer("Any response", null)]),
    ],
  },
  9: {
    groups: [
      group("Naoki explains why he wants to change", [
        answer("Encourage him to face the situation", 3),
        answer("Say he can choose his future", 3),
        answer("Say he is allowed to start over", 3),
      ]),
      group("Naoki considers who can listen to him", [
        answer("Let him vent", 3, null, "Understanding Level 5"),
        answer("Tell him she can listen", 3),
      ]),
    ],
  },
  10: {
    groups: [
      group("Naoki thanks you", [
        answer("Say you did not do anything", 3),
        answer("Tell him to be grateful", 2),
      ]),
    ],
  },
});

// Nanako
completeP4GRanks("P4G-nanako", {
  1: { note: "Nanako's Justice link begins through story progression. Reach Rank 10 by October 31." },
  2: {
    groups: [
      group("Nanako hesitates before asking a question", [
        answer("Encourage her to ask", 3),
        answer("Ask what is wrong", 2),
      ]),
      group("Nanako asks about siblings", [
        answer("Say you are an only child", 3),
      ]),
    ],
  },
  3: {
    groups: [
      group("Nanako wants to buy something", [
        answer("Offer to get it for her", 3),
        answer("Suggest going together", 3),
      ]),
      group("Nanako becomes upset", [
        answer("Comfort her", 3, null, "Expression Level 3"),
        answer("Listen to her", null, null, "Expression Level 3"),
      ]),
    ],
  },
  4: {
    note: "Expression Level 3 is needed for the relevant follow-up conversation.",
    groups: [
      group("Nanako asks what happens after death", [
        answer("Say people go to heaven", 3),
        answer("Say you do not know", 2),
      ]),
      group("Nanako asks why people do bad things", [
        answer("Say you do not know why", 2),
      ]),
      group("Nanako worries about her father's priorities", [
        answer("Say her father is protecting her", 2),
      ]),
    ],
  },
  5: {
    groups: [
      group("Nanako describes someone she loves", [
        answer("Describe the person warmly", 3),
      ]),
      group("Nanako asks whether her father said something", [
        answer("Ask if Dad told her that", 3),
        answer("Say she has you too", 2),
      ]),
      group("Nanako needs comfort", [
        answer("Listen to her", 3, null, "Understanding Level 3"),
        answer("Talk with her", 2),
      ]),
    ],
  },
  6: {
    groups: [
      group("Nanako needs you to promise something", [
        answer("Make the promise", 2, null, "Expression Level 5"),
      ]),
      group("Nanako asks about her father", [
        answer("Say you will ask Dad together", 3),
        answer("Reassure her that he will come", 3),
      ]),
    ],
  },
  7: {
    groups: [
      group("Nanako is missing", [
        answer("Go look for her", 2, "Also advances Dojima's link"),
      ]),
      group("Nanako asks whether you will listen", [answer("Any answer", null)]),
      group("Nanako talks about going home", [
        answer("Tell her to go home", 3),
      ]),
    ],
  },
  8: {
    groups: [
      group("Nanako wants help finding something", [
        answer("Offer to help search", 3),
      ]),
      group("Nanako talks about her father", [
        answer("Say her father is lonely", 3),
        answer("Say she is the one who is lonely", 3),
      ]),
    ],
  },
  9: {
    groups: [
      group("Nanako asks whether her father loves her", [
        answer("Say he loves her too", 3),
        answer("Say you already know", 3),
      ]),
      group("Nanako worries about being left behind", [
        answer("Say he still has her", 3),
        answer("Say she has not been abandoned", 3),
        answer("Say you feel sorry for her", 3),
      ]),
      group("Nanako asks what to do together", [
        answer("Suggest playing together", 3),
        answer("Suggest talking", 3),
      ]),
    ],
  },
  10: {
    groups: [
      group("Nanako asks whether you will do something together", [
        answer("Say you certainly will", 3),
        answer("Say you think so", 2),
      ]),
      group("Nanako worries about overdoing it", [
        answer("Say you can do it", 3),
        answer("Tell her not to push herself", 2),
      ]),
    ],
  },
});

// Ryotaro Dojima
completeP4GRanks("P4G-dojima", {
  1: { note: "Dojima's Hierophant link begins automatically on May 6. Expression Level 2 is needed for the first rank-up." },
  2: {
    groups: [
      group("Dojima asks how you spend your after-school time", [
        answer("Say you work", 3),
        answer("Say you are with friends", 2),
      ]),
      group("Dojima says you do not have much in common", [
        answer("Ask him to tell you about himself", 3),
        answer("Ask if talking is difficult for him", 2),
      ]),
      group("Dojima compares you with a younger brother", [
        answer("Say that comparison is a stretch", 3),
        answer("Joke about calling him big brother", 3),
      ]),
    ],
  },
  3: {
    groups: [
      group("Dojima discusses his home life", [answer("Any response", null)]),
      group("Dojima worries about his role as family", [
        answer("Say family is family regardless", 3),
        answer("Say you do not understand", 3),
      ]),
    ],
  },
  4: {
    note: "Expression Level 3 is required for the key follow-up.",
    groups: [
      group("Dojima discusses coffee", [
        answer("Any of the listed coffee responses", 3),
      ]),
      group("Dojima thanks you", [
        answer("Tell him he does not need to thank you", 3),
        answer("Thank him in return", 2),
      ]),
    ],
  },
  5: {
    groups: [
      group("Dojima discusses how you can help", [
        answer("Ask if you can help", 3, null, "Expression Level 4"),
        answer("Say you can work at home", 2),
      ]),
      group("Dojima seems troubled", [
        answer("Ask if he is okay", 3),
        answer("Ask whether it concerns Nanako", 3),
        answer("Ask what happened", 2),
      ]),
    ],
  },
  6: {
    groups: [
      group("Dojima asks whether you will go outside", [
        answer("Go outside with him", 3),
        answer("Suggest not going", 2),
        answer("Ask whether it is because of family", 2),
      ]),
      group("Dojima continues the conversation", [answer("Any response", null)]),
    ],
  },
  7: {
    groups: [
      group("Dojima talks about what matters", [
        answer("Say this matters more", 2),
      ]),
    ],
  },
  8: {
    groups: [
      group("Dojima asks what you want to drink", [
        answer("Offer to make coffee", 3),
      ]),
      group("Dojima asks why you acted", [
        answer("Say he was being a coward", 3, null, "Courage Level 5"),
        answer("Say it was for Nanako", 2),
        answer("Say the killer is still loose", 2),
      ]),
    ],
  },
  9: {
    groups: [
      group("Dojima talks about spending time together", [
        answer("Say it was fun", 3),
        answer("Say you did not mind", 2),
        answer("Ask him to invite you next time", 2),
      ]),
      group("Dojima asks about the past", [
        answer("Ask if it was hard", 3),
        answer("Say he stopped running away", 3),
        answer("Ask whether he regrets it now", 2),
      ]),
    ],
  },
  10: {
    groups: [
      group("Dojima thanks you", [
        answer("Say thanks is enough", 3),
        answer("Say using your name is fine", 3),
        answer("Ask what he will use now", 2),
      ]),
      group("Dojima talks about the future", [
        answer("Leave it to me", 3),
        answer("Say you will go get them", 3),
        answer("Tell him to be careful", 3),
      ]),
    ],
  },
});

// Adachi
completeP4GRanks("P4G-adachi", {
  1: { note: "Adachi's Jester link starts through early story encounters. His schedule shifts by date and rank." },
  2: {
    groups: [
      group("Adachi talks about an irritating conversation", [
        answer("Any response", null),
      ]),
      group("Adachi complains about dealing with people", [
        answer("Agree that the person is annoying", 3),
      ]),
    ],
  },
  3: {
    groups: [
      group("Adachi asks to visit", [answer("Invite him over", 2)]),
      group("Adachi talks about cooking", [
        answer("Praise his cooking", 3),
        answer("Say Nanako must be happy", 2),
      ]),
      group("Adachi continues", [answer("Any response", null)]),
    ],
  },
  4: {
    groups: [
      group("Adachi asks whether you expected something", [answer("Say no", 2)]),
      group("Adachi surprises you", [
        answer("Say you are surprised", 3),
        answer("Ask about his tricks", 2),
      ]),
    ],
  },
  5: {
    groups: [
      group("Adachi discusses being efficient", [
        answer("Agree with his reasoning", 3),
      ]),
      group("Adachi talks about his situation", [answer("Any response", null)]),
    ],
  },
  6: {
    groups: [
      group("Adachi talks about being alone", [answer("Any response", null)]),
      group("Adachi reflects on solitude", [
        answer("Agree that he is alone", 3),
      ]),
    ],
  },
  7: { note: "After reaching Rank 6 by November 1, the remaining link progression is tied to story events and route decisions rather than ordinary affinity hangouts." },
  8: { note: "Story progression. Keep track of Adachi's date-sensitive events; the linked guide lists when he appears and what is needed to continue." },
  9: { note: "Story/ending-route progression rather than a normal hangout rank. The December 7 event requires accepting the opportunity to visit Adachi alone." },
  10: { note: "The final Jester/Adachi outcome depends on the route and story choices. The source does not list standard affinity hangout answers for this rank." },
});

// Sayoko Uehara
completeP4GRanks("P4G-sayoko", {
  1: { note: "Unlock the Hospital Janitor/Cleaning job (available from May 25) and attend two shifts to meet Sayoko." },
  2: {
    groups: [
      group("Sayoko makes a suggestive comment", [answer("Any response", null)]),
    ],
  },
  3: {
    groups: [
      group("Sayoko asks why you took the job", [
        answer("Say you need the money", 3),
        answer("Say you want to be near her", 2),
        answer("Say you needed something to do", 2),
      ]),
      group("Sayoko asks whether you have a girlfriend", [
        answer("Say yes", 2),
        answer("Suggest she is right in front of you", 2),
      ]),
      group("Sayoko pushes the subject", [
        answer("Tell her to stop", 3),
        answer("Say no", 2),
      ]),
    ],
  },
  4: {
    groups: [
      group("Sayoko continues the conversation", [answer("Any response", null)]),
      group("An awkward incident occurs", [
        answer("Accept the situation", 2),
        answer("Say you would rather not know", 2),
        answer("Say you cannot stay", 2),
      ]),
      group("Sayoko reacts", [answer("Any response", null)]),
    ],
  },
  5: {
    groups: [
      group("Sayoko talks about a television drama", [
        answer("Compare it to a soap opera", 2),
      ]),
      group("Sayoko asks about the situation", [
        answer("Either response", null),
      ]),
      group("Sayoko needs encouragement", [
        answer("Comfort her", 3, null, "Understanding Level 5"),
        answer("Try to cheer her up", 2),
      ]),
    ],
  },
  6: { note: "The source does not list affinity-sensitive choices for this rank; the responses are neutral." },
  7: {
    groups: [
      group("Sayoko talks about her situation", [
        answer("Tell her to hang in there", 3),
        answer("Suggest she rest", 2),
      ]),
    ],
  },
  8: { note: "The source does not list affinity-sensitive choices for this rank." },
  9: { note: "The source does not list affinity-sensitive choices for this rank." },
  10: { note: "The source does not list affinity-sensitive choices for this rank." },
});

// Hisano Kuroda
completeP4GRanks("P4G-hisano", {
  1: { note: "Hisano becomes available at the Flood Plain on Sundays and holidays after Sayoko's Devil link reaches Rank 4." },
  2: { note: "No affinity-changing dialogue answers are listed for this rank." },
  3: { note: "No affinity-changing dialogue answers are listed for this rank." },
  4: { note: "No affinity-changing dialogue answers are listed for this rank." },
  5: { note: "No affinity-changing dialogue answers are listed for this rank." },
  6: { note: "No affinity-changing dialogue answers are listed for this rank." },
  7: { note: "To continue from Rank 6, obtain the Husband's Letter from the weapon shop counter and return it to Hisano. Dialogue choices do not affect affinity." },
  8: { note: "No affinity-changing dialogue answers are listed for this rank." },
  9: { note: "No affinity-changing dialogue answers are listed for this rank." },
  10: { note: "The final rank is reached through the link's remaining story scenes. The source lists no affinity-changing dialogue choices." },
});

// Eri Minami
completeP4GRanks("P4G-eri", {
  1: { note: "Take the Assistant Daycare Worker job, available from May 2, and attend twice to start the link." },
  2: {
    groups: [
      group("Eri talks about the daycare children", [
        answer("Say you dislike children", 3),
        answer("Talk about the fence", 2),
      ]),
      group("Eri continues explaining", [answer("Any response", null)]),
    ],
  },
  3: {
    groups: [
      group("Eri asks what you think", [
        answer("Say you are unsure", 2),
        answer("Say that is probably true", 2),
      ]),
      group("Eri continues the conversation", [answer("Any response", null)]),
    ],
  },
  4: {
    groups: [
      group("Eri discusses the situation", [answer("Any response", null)]),
      group("Eri asks for your view", [
        answer("Agree with her", 3),
        answer("Let the matter go", 2),
      ]),
      group("Eri continues talking", [answer("Any response", null)]),
    ],
  },
  5: { note: "The source does not list affinity-sensitive choices for this rank." },
  6: {
    groups: [
      group("Eri talks about the child", [answer("Any response", null)]),
      group("Eri reflects on helping the child understand", [
        answer("Bring up the Featherman R program", 3),
      ]),
    ],
  },
  7: {
    groups: [
      group("Eri talks about the problem", [answer("Any response", null)]),
      group("Eri asks whether the two are scared", [
        answer("Say both are scared", 3),
        answer("Say they are not afraid", 2),
      ]),
      group("Eri needs reassurance", [answer("Reassure her", 3)]),
    ],
  },
  8: { note: "The source does not list affinity-sensitive choices for this rank." },
  9: {
    groups: [
      group("Eri asks whether the situation is acceptable", [
        answer("Say it is fine", 3),
      ]),
      group("Eri discusses the child", [answer("Any response", null)]),
      group("Eri asks how you feel about the child", [
        answer("Say the child is sweet", 3),
        answer("Say Eri is very caring", 3),
      ]),
      group("Eri worries about the future", [
        answer("Say it is never too late", 3),
      ]),
    ],
  },
  10: {
    groups: [
      group("Eri considers the outcome", [
        answer("Say you will miss them", 3),
        answer("Say the outcome is for the best", 3),
      ]),
    ],
  },
});

// Shu Nakajima
completeP4GRanks("P4G-shu", {
  1: { note: "The Tutor job requires Understanding Level 5 and is available from May 25. Your subject choice affects social stats, not affinity." },
  2: {
    groups: [
      group("Shu asks what success guarantees", [
        answer("Choose the reassuring response", 2),
      ]),
      group("Shu asks whether you understand", [
        answer("Say you understand", 2),
      ]),
      group("The tutoring session is ending", [
        answer("Offer to stay and help", 2, null, "Diligence Level 5"),
      ]),
    ],
  },
  3: {
    groups: [
      group("Shu comments on tutoring", [
        answer("Say it is boring", 3),
        answer("Say he is strict", 2),
      ]),
      group("Shu asks about country life", [
        answer("Describe the countryside", 3),
      ]),
    ],
  },
  4: {
    groups: [
      group("Shu explains the situation", [
        answer("Say that is how things are", 2),
      ]),
      group("Shu feels isolated", [
        answer("Tell him he is not the only one", 2, null, "Courage stat check"),
      ]),
    ],
  },
  5: {
    groups: [
      group("Shu asks whether he is being bullied", [
        answer("Say he is not being bullied", 2),
      ]),
      group("Shu talks about effort", [
        answer("Praise the effort he is making", 3),
      ]),
      group("Shu reacts to your response", [
        answer("Say he is not like you", 2),
        answer("Say you do not mind", 2, null, "Raises Understanding"),
      ]),
    ],
  },
  6: {
    groups: [
      group("Shu talks about the situation", [answer("Any response", null)]),
      group("Shu asks why people work", [
        answer("Say it is not only about the money", 3),
        answer("Say money is one reason", 2),
      ]),
    ],
  },
  7: {
    groups: [
      group("Shu asks about your interests", [
        answer("Choose a response that raises Courage", null, "Raises Courage"),
        answer("Choose the murder-story response", 2),
        answer("Choose the alternative response", null, "Raises Expression"),
      ]),
    ],
  },
  8: {
    groups: [
      group("Shu asks who the person is", [
        answer("Say the person is you", 3),
      ]),
      group("Shu continues the discussion", [answer("Any response", null)]),
      group("Shu is worried", [
        answer("Encourage him", 3),
        answer("Ask what is bothering him", 2),
      ]),
    ],
  },
  9: { note: "A home visit takes place before the link continues. The source does not list affinity-sensitive responses for that scene." },
  10: {
    groups: [
      group("Shu asks about his achievement", [
        answer("Tell him the credit belongs to him", 3),
        answer("Say you are proud of him", 3),
      ]),
    ],
  },
});

// Marie
completeP4GRanks("P4G-marie", {
  1: { note: "Available from April 18 by visiting the Velvet Room. Reach Rank 10 to unlock the Golden bonus dungeon." },
  2: { note: "No affinity-bonus answers are listed for this rank." },
  3: {
    groups: [
      group("Hey, what do you do in the city?", [
        answer("Play around.", 3),
        answer("People watch.", 3),
        answer("There's nothing to do.", 3),
      ]),
    ],
  },
  4: {
    groups: [
      group("Marie asks whether the outing was enjoyable", [
        answer("Say it was fun", 3),
        answer("Say it was part of your duty", 3),
      ]),
    ],
  },
  5: { note: "Requires Rise to have joined the Investigation Team by July 24. The source does not list affinity-bonus answers for this rank." },
  6: {
    groups: [
      group("Marie talks about the comb", [
        answer("Describe the comb in the first positive way", 3),
        answer("Describe the comb in the other positive way", 3),
      ]),
    ],
  },
  7: { note: "The source does not list affinity-bonus answers for this rank." },
  8: { note: "The source does not list affinity-bonus answers for the first part of this rank." },
  9: {
    routeNote: "The route splits between a romantic confession and friendship. On the romance route, a later hug confirms the relationship; declining the hug returns the scene to friendship.",
    groups: [
      group("Marie asks what you can do to help", [
        answer("Offer to help", 3),
        answer("Let her decide for herself", 3),
        answer("Remind her not to forget her memories", 3),
      ]),
      group("Marie asks about your feelings", [
        answer("Tell her you love her", null, "Romance route"),
        answer("Say she is your friend", null, "Friendship route"),
      ]),
      group("Romance confirmation", [
        answer("Hug her", null, "Confirms romance"),
        answer("Do not hug her", null, "Returns to friendship"),
      ]),
    ],
  },
  10: {
    groups: [
      group("Romance route", [
        answer("Choose the supportive responses", 3, "Romance route"),
      ]),
      group("Friendship route", [
        answer("Choose the supportive response", 3, "Friendship route"),
      ]),
    ],
  },
});

// Special progression links
completeP4GRanks("P4G-fox", {
  1: { note: "The Hermit link begins automatically on May 5 after meeting the Fox at Tatsuhime Shrine. Each following rank requires completing an ema request; the Fox's SP-healing fee decreases by 5 yen per SP at each rank." },
  2: { note: "Quest 7 - the lost-love request. Speak to the female student in the Classroom Building 1F lobby, revisit her on the 2F the next day and tell her you read the request, then return again on the following day before reporting back to the Fox." },
  3: { note: "Quest 8 - the snack request. Obtain a Meat Gum (from Chie or TV World drops), give it to the woman in the South Shopping District, then report back to the Fox." },
  4: { note: "Quest 9 - the lost-dog request. Follow the dog between the Riverbank and North Shopping District over several days, choose the gentle approach, then feed it a Beef Skewer before returning to the Fox." },
  5: { note: "Quest 10 - the request for friends. Give the boy at the Flood Plain a Prize Sticker from the Sunday shopping channel, then a Tankiriman Sticker obtained from Nanako, and speak to him once more before reporting to the Fox." },
  6: { note: "Quest 11 - the unfinished model. Speak to the man in the North Shopping District, accept the model request, complete four desk-work sessions at home, then report to the man and the Fox." },
  7: { note: "Quest 12 - the speaking request. Help the girl on the school rooftop across multiple days. The steps require high Understanding, then Expression for the lessons, and finally Courage for the last conversation; return to the Fox when complete." },
  8: { note: "Quest 13 - the cat-fear request. Speak with the man at the Flood Plain, complete the prerequisite cat-feeding quest so the cat appears at your house, bring the cat to him, and later provide a Red Goldfish." },
  9: { note: "Quest 14 - the missing-wallet request. Find the Round Wallet in the Flood Plain bushes, learn that it is not the correct one, then find the Square Wallet near the North Shopping District shrine entrance and return it to the woman." },
  10: { note: "Quest 15 - the beach guardian request. Gain beach access with the scooter, catch the River Guardian using an Inaba Jewel Bug, obtain the River Rod, then catch the Sea Guardian using Genji Beetle bait. Return both to the old man and report to the Fox; the reward is the Gratitude Ema." },
});

completeP4GRanks("P4G-margaret", {
  1: { note: "Visit the Velvet Room on or after May 19 with Knowledge Level 3. Rank 1 is granted for initiating the link." },
  2: { note: "Present Ippon-datara (Hermit) with Sukukaja. Recommended fusion level: 17. One route is Sylph with Sukukaja plus a compatible Persona; another uses a Level 10 Ghoul that has learned Sukukaja." },
  3: { note: "Present Matador (Death) with Mahama. Recommended fusion level: 24. Transfer Mahama from a suitable Anzu, Principality or Power fusion ingredient." },
  4: { note: "Present Gdon (Sun) with Rampage. Recommended fusion level: 31. Rampage can be inherited from Ares or Legion; a Matador from the previous request can help." },
  5: { note: "Present Neko Shogun (Star) with Bufula. Recommended level: 32. Cross Fusion is required and becomes available July 20; prepare a Kusi Mitama carrying Bufula, then use it in the Cross Fusion." },
  6: { note: "Present Black Frost (Fool) with Auto-Sukukaja. Recommended level: 38. First pass Auto-Sukukaja from a Level 20+ Anzu to Jack Frost, then use Jack Frost in the five-Persona Cross Fusion for Black Frost." },
  7: { note: "Present Yatagarasu (Sun) with Megido. Recommended level: 40. Pass Megido from Taotie to Ares, then fuse that Ares with Black Frost." },
  8: { note: "Present Yatsufusa (Hanged Man) with Mediarama. Use the Star Fusion available from July 20; transfer Mediarama from Thoth, which learns it at Level 47." },
  9: { note: "Present Ganesha (Star) with Tetrakarn. Recommended level: 50. Decarabia can pass down Tetrakarn; use it in a compatible fusion for Ganesha." },
  10: { note: "Present Trumpeter (Judgement) with Mind Charge. Recommended level: 67. A large fusion recipe can transfer Mind Charge from Taotie, which learns the skill at Level 38. Completing the link awards the Spiral Brooch." },
});

completeP4GRanks("P4G-fool", {
  1: { note: "Automatic story rank on April 17." },
  2: { note: "Automatic story rank on April 30." },
  3: { note: "Automatic story rank on May 18." },
  4: { note: "Automatic story rank on June 6." },
  5: { note: "Automatic story rank on July 10." },
  6: { note: "Automatic story rank on July 10." },
  7: { note: "Automatic story rank on July 27." },
  8: { note: "Automatic story rank on October 6." },
  9: { note: "Automatic story rank on November 6." },
  10: { note: "Automatic story rank on December 3. Maxing Fool unlocks Loki." },
});

completeP4GRanks("P4G-teddie", {
  1: { note: "Automatic event on June 24." },
  2: { note: "Automatically after clearing the Marukyu Striptease dungeon; unlocks Auto Rakukaja." },
  3: { note: "Automatic event on July 26." },
  4: { note: "Automatically after clearing the Void Quest dungeon; unlocks Recarm." },
  5: { note: "Automatic event on September 8." },
  6: { note: "Automatic event on October 7; unlocks Marakunda." },
  7: { note: "Automatic event on October 11." },
  8: { note: "Automatic event on October 30; unlocks Samarecarm." },
  9: { note: "Automatically after clearing the Heaven dungeon." },
  10: { note: "Automatic event on December 5 on the Normal or True Ending route; unlocks Evade Electric. Max rank enables Kamui and Helel fusion." },
});

completeP4GRanks("P4G-igor", {
  1: { note: "Judgement begins on December 3 after choosing the Normal or True Ending route." },
  2: { note: "Automatic story rank on December 4." },
  3: { note: "Automatic story rank on December 4." },
  4: { note: "Automatic story rank on December 5." },
  5: { note: "Automatic story rank on December 5." },
  6: { note: "Automatic story rank on December 6." },
  7: { note: "Automatic story rank on December 7." },
  8: { note: "Automatic story rank on December 7." },
  9: { note: "Ranks 9 and 10 are awarded after clearing the Magatsu Mandala dungeon." },
  10: { note: "The final Judgement rank is awarded after clearing Magatsu Mandala; max rank unlocks Lucifer fusion." },
});

export const P4G_GUIDE_OVERVIEW_SOURCE = URLS.overview;
