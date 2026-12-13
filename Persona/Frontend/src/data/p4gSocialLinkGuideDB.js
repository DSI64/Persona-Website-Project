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
  id, name, arcana, source, availability, unlock, romance, notes = {}, answers = {},
  generalNote,
}) {
  const ranks = Object.fromEntries(RANKS.map((rank) => {
    const detail = answers[rank] || {};
    return [rank, {
      note: detail.note || notes[rank] || generalNote || "This rank's full conversation walkthrough is available from the source link.",
      groups: detail.groups || [],
      routeNote: detail.routeNote || "",
    }];
  }));
  return { id, name, arcana, type: "conversation", source, availability, unlock, romance, ranks };
}

const group = (prompt, choices) => ({ prompt, choices });
const answer = (text, points = null, route = null, requirement = null) => ({ text, points, route, requirement });

export const P4G_SOCIAL_LINK_GUIDES = {
  "P4G-yosuke": makeConversationGuide({
    id: "P4G-yosuke", name: "Yosuke Hanamura", arcana: "Magician", source: URLS.yosuke,
    availability: "Monday, Thursday, Friday, Saturday and Sunday; not on rainy days. School weekdays, Junes on Sundays and holidays.",
    unlock: "Begins automatically on April 16.",
    notes: { 1: "Story progression begins the link.", 7: "The source walkthrough marks the dialogue in this rank as neutral.", 8: "The source walkthrough marks the dialogue in this rank as neutral.", 10: "The final rank has no affinity-critical answers listed." },
    answers: {
      2: { groups: [group("Yosuke apologizes for his reputation", [answer("Acknowledge that things are difficult for him", 3)])] },
      3: { groups: [group("Yosuke compares himself to Teddie", [answer("Tease him about looking hairier", 3), answer("Say Teddie is cute", 2)])] },
      4: { groups: [group("Yosuke is exhausted by his responsibilities", [answer("Tell him he is doing an incredible job", 3), answer("Encourage him not to overwork", 2), answer("Recognize that it must be difficult", 1)]), group("Yosuke says he has to do what he can", [answer("Encourage his determination", 3)])] },
      5: { groups: [group("Yosuke asks about his room", [answer("Say the hidden items are there", 3), answer("Act confused", 3)]), group("Yosuke asks whether you have invited a girl over", [answer("Say you will soon", 3)])] },
      6: { groups: [group("Yosuke thanks you for being there", [answer("No problem", 3), answer("Ask him to tell you next time", 3), answer("Say it was fun", 3)]), group("Yosuke says outsiders are unnecessary", [answer("Agree with him", 3), answer("Say he has become mature", 3)])] },
      9: { groups: [group("Yosuke smiles sadly", [answer("Encourage him to cheer up", 2)]), group("Yosuke reflects on becoming important to others", [answer("Agree with him", 3), answer("Reassure him that he is wrong to doubt it", 3), answer("Admit you do not understand", 3)])] },
    },
    generalNote: "The source lists the rank-specific high-affinity responses. Other dialogue at this rank may be neutral; open the walkthrough for the full scene context.",
  }),

  "P4G-yukiko": makeConversationGuide({
    id: "P4G-yukiko", name: "Yukiko Amagi", arcana: "Priestess", source: URLS.yukiko,
    availability: "Monday–Thursday and some Sundays; not on rainy days. School weekdays, South Shopping District on weekends and holidays.",
    unlock: "Begins through story progression; available from May 17.", romance: "Romance decision at Rank 8 → 9.",
    answers: {
      2: { groups: [group("Yukiko discusses job-license books", [answer("Ask whether she plans to apply", 3), answer("Ask about her teacher", 2)]), group("Yukiko considers interior decorating", [answer("Encourage the idea", 3), answer("Ask what it is", 2)])] },
      3: { groups: [group("Yukiko talks about buying eggs", [answer("Ask whether she is cooking for the inn", 3), answer("Ask if she is running an errand", 2)]), group("Yukiko wants to practice", [answer("Wish her luck", 3)]), group("Yukiko asks for your help", [answer("Agree to help", 3, null, "Courage Level 4"), answer("Say you do not mind", 2)])] },
      4: { groups: [group("An unusually strong smell fills the air", [answer("Suggest eating anyway", 3, null, "Courage Level 3"), answer("Say your stomach needs a moment", 2), answer("Ask whether she tried it", 2)]), group("Yukiko looks sad", [answer("Reassure her there will be another chance", 3)]), group("Yukiko apologizes for taking you along", [answer("Say you are having fun", 3), answer("Say it is okay", 2), answer("Joke about the food", 2)])] },
      5: { groups: [group("Yukiko looks at furniture for a desk", [answer("Ask what it is for", 3)])] },
      6: { groups: [group("Yukiko follows a recipe", [answer("Ask if she has improved", 2)]), group("Her cooking is not matching the recipe", [answer("Encourage her to keep practicing", 3)]), group("Yukiko wonders whether others worry about her cooking", [answer("Tell her they care about her", 3)])] },
      7: { groups: [group("Yukiko worries about leaving Inaba", [answer("Reassure her that it is okay", 3), answer("Say the others are not mistaken", 3)])] },
      8: { groups: [group("Yukiko asks whether she seemed frightening", [answer("Tell her she was cool", 3), answer("Say she should have spoken up more", 3)])] },
      9: { groups: [group("Yukiko asks what you would wish for", [answer("Wish for everyone", 3), answer("Wish for Yukiko", 3), answer("Wish for yourself", 2)]), group("Yukiko asks how you feel", [answer("Tell her you really like her", null, "Romance route"), answer("Choose a friendship response", null, "Friendship route")])] },
    },
    notes: { 10: "Rank 10 follows the friendship or romance branch selected at Rank 9." },
    generalNote: "The source guide includes rank-specific responses and a friendship/romance branch. Bring a Priestess Persona for the listed affinity values.",
  }),

  "P4G-chie": makeConversationGuide({
    id: "P4G-chie", name: "Chie Satonaka", arcana: "Chariot", source: URLS.chie,
    availability: "Monday, Tuesday, Thursday and Saturday; not on rainy days. School rooftop on weekdays, South Shopping District on Sundays and holidays.",
    unlock: "Begins automatically on April 18.", romance: "Romance decision at Rank 8 → 9.",
    answers: {
      2: { groups: [group("Chie suggests it is time to train", [answer("Agree", 3)]), group("Chie asks whether you mind", [answer("Say you are cool with it", 3), answer("Say you guess so", 2)])] },
      3: { groups: [group("Chie laughs about losing her temper", [answer("Say it is cute", 3, null, "Courage Level 3"), answer("Call it feminine", 3), answer("Say it is hilarious", 2)])] },
      4: { groups: [group("Someone brags about Yukiko", [answer("Tell them to stop bragging", 3, null, "Courage Level 3"), answer("Say it is none of their business", 2)]), group("Chie considers what to do", [answer("Hold Chie's hand", 3, null, "Courage Level 3"), answer("Make a joke", 3), answer("Speak badly about Takeshi", 2)])] },
      5: { groups: [group("Chie enjoys her meal", [answer("Comment on how happy she looks", 3), answer("Say the food looks delicious", 3), answer("Tease her about eating quickly", 3)]), group("Chie worries about Yukiko", [answer("Offer to look out for her", 3), answer("Say you worry more about Chie", 3), answer("Reassure her Yukiko is not weak", 3)])] },
      6: { groups: [group("Chie objects to people targeting the weak", [answer("Agree", 3)]), group("Chie wants the bullies to apologize", [answer("Agree to help", 3)])] },
      7: { groups: [group("Chie feels she missed the point", [answer("Say this is the first step", 3), answer("Say there is still time", 3), answer("Say facing yourself is difficult", 3)])] },
      8: { groups: [group("Chie asks whether she acted foolishly", [answer("Remind her she protected the child", 3), answer("Say everything turned out okay", 3)]), group("Chie asks what you will do", [answer("Ask her to be your girlfriend", null, "Romance route"), answer("Say you are counting on her", null, "Friendship route")])] },
      9: { groups: [group("Romance branch — Chie asks about your old room", [answer("Say it was messier", 3, "Romance route"), answer("Say it was about the same", 3, "Romance route")]), group("Romance branch — Chie imagines living together", [answer("Agree that it sounds good", 3, "Romance route")]), group("Friendship branch", [answer("Choose either supportive response", null, "Friendship route")])] },
    },
    notes: { 10: "Rank 10 continues the friendship or romance branch. The source lists no affinity-critical choices for the final stage." },
    generalNote: "Bring a Chariot Persona for the listed affinity values. Some responses require Courage.",
  }),

  "P4G-kanji": makeConversationGuide({
    id: "P4G-kanji", name: "Kanji Tatsumi", arcana: "Emperor", source: URLS.kanji,
    availability: "Wednesday, Thursday, Saturday and Sunday; not on rainy days. Practice Building 1F, then North Shopping District on holidays.",
    unlock: "After June 9, speak to the female student on the Yasogami 2F hallway, then find Kanji at Practice Building 1F and agree to start.",
    answers: {
      2: { groups: [group("Kanji worries about his mother's complaints", [answer("Tell him to apologize", 3), answer("Tell him he needs to change", 3), answer("Say it is what kids do", 2)])] },
      4: { groups: [group("Kanji reacts to a compliment", [answer("Say it was impressive", 3), answer("Tell him not to get cocky", 2)])] },
      7: { groups: [group("Kanji asks whether you mind being called big bro", [answer("Say you want to learn too", 3), answer("Tell him to go ahead", 3), answer("Ask him not to call you bro", 3)])] },
      8: { groups: [group("Kanji is confronted by an accusation", [answer("Ask whether there is a warrant", 3), answer("Defend Kanji", 3)]), group("Kanji faces the truth", [answer("Tell him to speak up", 3), answer("Tell him to believe it", 3), answer("Say the truth is the truth", 2)])] },
      10: { note: "The final rank has no affinity-critical choices listed by the source." },
    },
    generalNote: "Kanji's Rank 2 initiation is story-unlocked but must be triggered manually. Bring an Emperor Persona for affinity bonuses.",
  }),

  "P4G-rise": makeConversationGuide({
    id: "P4G-rise", name: "Rise Kujikawa", arcana: "Lovers", source: URLS.rise,
    availability: "Friday, Saturday and Sunday; not on rainy days. School 1F on weekdays, South Shopping District on weekends and holidays.",
    unlock: "Begins automatically on July 23.", romance: "Romance decision at Rank 7 → 8.",
    answers: {
      2: { groups: [group("Rise feels awkward eating alone", [answer("Suggest takeout", 3), answer("Ask whether she avoids eating out", 3), answer("Ask why", 2)])] },
      3: { groups: [group("Rise suggests walking around", [answer("Ask if she comes here often", 3), answer("Ask why she cannot shop in Inaba", 3), answer("Ask what she is looking for", 3)])] },
      4: { groups: [group("Rise is worried", [answer("Take her hand and run", 3), answer("Call the police", 3)]), group("Rise looks desperate", [answer("Go along with her", 3)]), group("Rise apologizes about a pretend marriage", [answer("Say you do not mind", 3), answer("Act surprised it was a lie", 3)])] },
      5: { groups: [group("Rise asks whether you have ever felt like you were acting", [answer("All the time", 3), answer("Sometimes", 3), answer("Not really", 2)]), group("Rise wonders whether you are with her because of her idol persona", [answer("Say no", 3), answer("Say you do not know", 3)])] },
      6: { groups: [group("Rise doubts whether she can meet expectations", [answer("Say she will be understood", 3, null, "Understanding Level 5"), answer("Ask whether she is having second thoughts", 3)]), group("Rise suggests doing something together", [answer("Ask if she is serious", 3), answer("Say it sounds great", 3)])] },
      7: { groups: [group("Rise asks whether her idol status matters", [answer("Say that part does not matter", 3), answer("Say you are happy", 2)]), group("Rise looks helpless", [answer("Laugh it off", 3, null, "Courage Level 5"), answer("Move closer to her", 3), answer("Cheer her up", 3)])] },
      8: { groups: [group("Important relationship choice", [answer("Hold her", null, "Romance route"), answer("Stand there", null, "Friendship route")])] },
      9: { groups: [group("Rise reflects on her idol identity", [answer("Say Risette is also Rise", 3), answer("Say she regrets leaving", 3), answer("Say she is being selfish", 3)])] },
      10: { note: "Rank 10 differs for the girlfriend and friendship branches. The source lists a neutral romance scene and no separate friendship choice." },
    },
    generalNote: "Bring a Lovers Persona for affinity bonuses. The romance branch begins at Rank 7 → 8.",
  }),

  "P4G-naoto": makeConversationGuide({
    id: "P4G-naoto", name: "Naoto Shirogane", arcana: "Fortune", source: URLS.naoto,
    availability: "Monday, Tuesday, Wednesday, Saturday and Sunday; not on rainy days. School 1F on weekdays, Samegawa Flood Plain on holidays.",
    unlock: "Available from October 21. Requires Knowledge Level 5 to obtain the lead and Courage Level 5 to complete the initiation.",
    romance: "Romance flags occur at Rank 5 → 6 and Rank 7 → 8; both are required for the romance decision.",
    answers: {
      2: { groups: [group("Naoto dismisses the possibility of a prank", [answer("Say you are still worried about her", 3)]), group("Naoto discusses her belongings", [answer("Refer to the card", 3), answer("Tell her to be careful", 3)])] },
      3: { groups: [group("Naoto holds a sealed letter", [answer("Ask whether it is a duel challenge", 3), answer("Mention the earlier card incident", 3)])] },
      4: { groups: [group("Naoto holds another card", [answer("Ask about the recurring card", 3)]), group("Naoto wants to respond", [answer("Offer to catch the person together", 3), answer("Wish her luck", 3)])] },
      5: { groups: [group("Naoto asks what to do with the letter", [answer("Burn it", 3)]), group("Naoto describes the mailbox clue", [answer("Identify a mailbox", 3)]), group("Naoto recovers an item", [answer("Say it is good she got it back", 3)]), group("Naoto asks for help", [answer("Agree to help", 3), answer("Say you guess you can help", 2), answer("Refuse", null, "Rank-down risk")])] },
      6: { groups: [group("Naoto asks why you approached her", [answer("Say you seemed reliable", 3), answer("Say you looked close", 3), answer("Say you looked useless", 3)]), group("Naoto deciphers a number clue", [answer("Say the numbers matter", 3)]), group("Important relationship flag", [answer("Say you are glad she is a girl", null, "Romance flag 1"), answer("Say gender does not matter", 3, "Friendship route")])] },
      7: { groups: [group("Naoto asks about a change", [answer("Tell her not to be afraid", 3)]), group("Naoto asks how you feel", [answer("Say you feel sad", 3), answer("Say she seems happy", 3), answer("Tell her not to take risks", 2)]), group("Naoto is threatened", [answer("Protect Naoto", null, "Romance flag 2"), answer("Run with Naoto", null, "Friendship route"), answer("Fight back", null, "Friendship route")]), group("Naoto asks why you acted that way", [answer("Say you love her", null, "Romance route — requires both flags"), answer("Say you are friends", null, "Friendship route")])] },
      8: { groups: [group("Naoto asks for a place she would like", [answer("Suggest somewhere high", 3)]), group("Naoto asks what you cannot stand doing", [answer("Suggest throwing things away", 3)])] },
      9: { note: "Rank 10 has a boyfriend and friendship branch. The girlfriend branch includes an optional Christmas-event detail; see the source walkthrough." },
    },
    generalNote: "Naoto is time-limited. Bring a Fortune Persona and secure both romance flags before choosing the romantic response.",
  }),

  "P4G-ai": makeConversationGuide({
    id: "P4G-ai", name: "Ai Ebihara", arcana: "Moon", source: URLS.ai,
    availability: "Wednesday, Thursday and Friday; school 1F and Shopping District.",
    unlock: "Reach Rank 4 with either Strength club route, then meet Ai at school. Courage Level 3 is required to accept skipping class.",
    romance: "A special early choice divides the temporary-lovers route from the normal route. Only the normal route allows a later stable romance; careless choices can reverse or break the link.",
    answers: {
      2: { groups: [group("Ai wants an iced latte", [answer("Tell her to buy it herself", 3), answer("Suggest splitting one", 2)]), group("Ai complains about shopping", [answer("Suggest returning another time", 3)])] },
      3: { groups: [group("Ai asks what to do instead", [answer("Suggest relaxing together", 3), answer("Suggest shopping", 2)]), group("Ai rejects a boy", [answer("Ask her to be kinder", null, "Link advances"), answer("Say she could have spoken to him", null, "Link advances"), answer("Criticize her harshly", null, "Reverses link by one rank")])] },
      4: { groups: [group("People make vulgar comments", [answer("Tell them to stop", 3), answer("Ignore them", 2)]), group("Ai is uncomfortable", [answer("Suggest leaving together", 3), answer("Ask whether she heard them", 3)])] },
      5: { groups: [group("Ai wonders whether she is attractive to someone", [answer("Encourage her confidence", 3), answer("Stay quiet", 2)]), group("Ai asks you to talk to someone for her", [answer("Agree to help", null, "Link advances"), answer("Refuse", null, "Reverses link by one rank")])] },
      6: {
        note: "This is the key route-splitting rank. The choices below determine whether Ai follows the Temporary Lovers / Doomed Relationship Path or the Normal Path.",
        routeNote: "For the Normal Path, choose “……” when Ai jokes that she could go out with you. The following invitation question only appears after that response. Choosing “I’ll be your boyfriend” puts you on the Temporary Lovers / Doomed Relationship Path.",
        groups: [
          group("“But if I can’t be loved, then what’s the point?!”", [
            answer("Any answer", null),
          ]),
          group("“It’s not like I have any other redeeming qualities…”", [
            answer("Any answer", null),
          ]),
          group("“Haha, just kidding...”", [
            answer("“I’ll be your boyfriend.”", null, "Temporary Lovers / Doomed Relationship Path"),
            answer("“……”", null, "Normal Path"),
          ]),
          group("“Hey… why don’t you and I just go out?” (Only appears if you chose “……” in the previous question.)", [
            answer("“Sounds good.”", null, "Temporary Lovers / Doomed Relationship Path"),
            answer("“Are you sure about that?”", null, "Normal Path"),
          ]),
        ],
      },
      7: { groups: [group("Normal route — Ai apologizes for making you spend time with her", [answer("Say you do not mind", 3, "Normal route")]), group("Normal route — Ai asks why you are kind", [answer("Say you are friends", 3, "Normal route"), answer("Say she has a crush on you", 3, "Normal route"), answer("Say you are special to her", 2, "Normal route")]), group("Temporary lovers route", [answer("Compliment the clothes she chooses", 3, "Temporary lovers route"), answer("Reassure her she is pretty", 3, "Temporary lovers route")])] },
      8: { groups: [group("Normal route", [answer("Say fleeting feelings happen", 3, "Normal route")]), group("Temporary lovers route", [answer("Tell her you love her", 3, "Temporary lovers route"), answer("Say she naturally needs you", 3, "Temporary lovers route")])] },
      9: {
        note: "This is a major relationship decision. Choosing “We need time apart.” breaks Ai's Social Link permanently, and it cannot be advanced any further.",
        groups: [
          group("“I think we need to… break up.”", [
            answer("Any answer", null),
          ]),
          group("“I’m so worthless...”", [
            answer("“That’s not true.”", 3),
            answer("“You decide your own worth.”", 3),
            answer("“Then let’s find your value.”", 2),
          ]),
          group("“I’m sure you’ll eventually hate me… and then you’ll leave me.”", [
            answer("Any answer", null),
          ]),
          group("“Is there any way… that we could just be friends?”", [
            answer("“Sure.”", 3),
            answer("“I knew the whole time.”", 3),
            answer("“We need time apart.”", null, "Social Link breaks and cannot be advanced further"),
          ]),
        ],
      },
      10: { note: "On the normal route, Rank 10 offers the stable romance choice. The temporary-lovers route does not progress to the same ending." },
    },
    generalNote: "Ai's route has rank-down and broken-link risks. Read the route note before selecting answers, and bring a Moon Persona for affinity bonuses.",
  }),

  "P4G-kou": makeConversationGuide({
    id: "P4G-kou", name: "Kou Ichijo", arcana: "Strength", source: URLS.strength,
    availability: "Tuesday, Thursday and Saturday; not on rainy days. Basketball Club route.",
    unlock: "On or after April 19, speak to the teacher to unlock clubs and join Basketball to choose Kou.",
    generalNote: "Kou and Daisuke are mutually exclusive Strength-route choices. Their story and answers differ; bring a Strength Persona.",
  }),
  "P4G-daisuke": makeConversationGuide({
    id: "P4G-daisuke", name: "Daisuke Nagase", arcana: "Strength", source: URLS.strength,
    availability: "Tuesday, Thursday and Saturday; not on rainy days. Soccer Club route.",
    unlock: "On or after April 19, speak to the teacher to unlock clubs and join Soccer to choose Daisuke.",
    answers: {
      2: { groups: [group("Daisuke asks you to clean up after practice", [answer("Agree to help", null, "Raises Understanding")]), group("Daisuke thanks the group", [answer("Thank him for the help", 2)])] },
      4: { groups: [group("Daisuke complains about girls", [answer("Agree with him", 2)])] },
      5: { groups: [group("Kou gives you credit", [answer("Say you are just getting warmed up", 3), answer("Thank the group", 2)])] },
    },
    generalNote: "Kou and Daisuke are mutually exclusive Strength-route choices. Their story and answers differ; bring a Strength Persona.",
  }),

  "P4G-yumi": makeConversationGuide({
    id: "P4G-yumi", name: "Yumi Ozawa", arcana: "Sun", source: URLS.sun,
    availability: "Monday, Tuesday and Thursday; Drama Club route.",
    unlock: "On or after April 25, join the Drama Club to start Yumi's route.", romance: "Romance route is available in the Sun link; the source walkthrough identifies the branch.",
    answers: {
      2: { groups: [group("Drama rehearsal line", [answer("Choose the supportive response", null)]), group("Yumi asks you to take the club seriously", [answer("Promise to give it your all", 3)])] },
      4: { groups: [group("Yumi asks whether she was wrong", [answer("Say no", 3), answer("Say the problem was how she said it", 2)]), group("Yumi says she wants to be elsewhere", [answer("Ask whether something is wrong", 3), answer("Offer to help", 2)]), group("Yumi asks you to forget the incident", [answer("Say you cannot forget", 3), answer("Agree", 3)])] },
      5: { groups: [group("Yumi asks why you came by", [answer("Say you were just passing by", 3), answer("Say you were worried", 2), answer("Say you got hurt", 2)])] },
    },
    generalNote: "Yumi and Ayane are alternative Sun Social Links selected by choosing Drama or Music Club. Their rank conversations differ.",
  }),
  "P4G-ayane": makeConversationGuide({
    id: "P4G-ayane", name: "Ayane Matsunaga", arcana: "Sun", source: URLS.sun,
    availability: "Monday, Tuesday and Thursday; Music Club route.",
    unlock: "On or after April 25, join the Music Club to start Ayane's route.", romance: "Romance route is available in the Sun link; see the source walkthrough for the branch.",
    generalNote: "Yumi and Ayane are alternative Sun Social Links selected by choosing Drama or Music Club. Their rank conversations differ.",
  }),

  "P4G-naoki": makeConversationGuide({
    id: "P4G-naoki", name: "Naoki Konishi", arcana: "Hanged Man", source: URLS.naoki,
    availability: "Monday–Thursday; not on rainy days. School 1F, North Shopping District on holidays.",
    unlock: "From June 8, speak to Naoki repeatedly on consecutive days to initiate the link.",
    answers: { 2: { groups: [group("Naoki explains why he has not eaten at the usual shop", [answer("Ask whether he is tired of the food", 3), answer("Ask whether he is too busy", 3), answer("Ask whether it is because of the murder", 2)]), group("Naoki wonders what an admirable life means", [answer("Say you do not know", 3), answer("Suggest making his parents happy", 3), answer("Suggest contributing to society", 2)])] } },
    generalNote: "Bring a Hanged Man Persona for the listed affinity values. Naoki's link requires repeated approaches before it begins.",
  }),

  "P4G-nanako": makeConversationGuide({
    id: "P4G-nanako", name: "Nanako Dojima", arcana: "Justice", source: URLS.nanako,
    availability: "At home on nights when Dojima is not present; availability is affected by story/dungeon progress.",
    unlock: "Begins automatically through the story. Rank 10 must be reached by October 31.",
    answers: {
      2: { groups: [group("Nanako hesitates to ask something", [answer("Tell her to go ahead and ask", 3), answer("Ask what is wrong", 2)]), group("Nanako asks if you have siblings", [answer("Say you have a little sister", 3)])] },
      3: { groups: [group("Nanako worries Dad will be disappointed", [answer("Offer to buy the item", 3), answer("Suggest buying it together", 3)]), group("Nanako looks sad", [answer("Reassure her it is not her fault", 3, null, "Expression Level 3"), answer("Listen to her", null, null, "Expression Level 3")])] },
      4: { groups: [group("Nanako asks about death", [answer("Say people go to heaven", 3), answer("Say you do not know", 2)]), group("Nanako asks why people do bad things", [answer("Say you do not know", 2)]), group("Nanako wonders whether Dad values bad people more", [answer("Tell her he is protecting her", 2)])] },
    },
    generalNote: "Nanako has a strict October 31 deadline. Bring a Justice Persona; gardening can also contribute affinity.",
  }),

  "P4G-dojima": makeConversationGuide({
    id: "P4G-dojima", name: "Ryotaro Dojima", arcana: "Hierophant", source: URLS.dojima,
    availability: "At home at night when available; availability depends on story and dungeon progress.",
    unlock: "Begins automatically on May 6. Expression Level 2 is needed for the first rank-up.",
    answers: { 2: { groups: [group("Dojima asks what you do after school", [answer("Say you work", 3), answer("Say you spend time with friends", 2)]), group("Dojima says you have little in common", [answer("Ask him to talk about himself", 3), answer("Ask whether he is bad at talking", 2)]), group("Dojima compares you to a younger brother", [answer("Say that is a stretch", 3), answer("Joke about calling him big bro", 3)])] } },
    generalNote: "Dojima's and Nanako's evening availability compete with each other. Bring a Hierophant Persona for affinity bonuses.",
  }),

  "P4G-sayoko": makeConversationGuide({
    id: "P4G-sayoko", name: "Sayoko Uehara", arcana: "Devil", source: URLS.sayoko,
    availability: "Wednesday, Thursday and Friday through the Hospital Janitor/Cleaning job at night.",
    unlock: "Take the hospital cleaning job (available from May 25) and attend twice.",
    answers: {
      2: { groups: [group("Sayoko makes an inappropriate offer", [answer("Ask what she means", 2), answer("Say you are not interested", 2)])] },
      3: { groups: [group("Sayoko asks why you work there", [answer("Say it is for the money", 3), answer("Say you want to be near her", 2), answer("Say you need something to do", 2)]), group("Sayoko asks whether you have a girlfriend", [answer("Say yes", 2), answer("Suggest she is right in front of you", 2)]), group("Sayoko presses the point", [answer("Tell her to stop", 3), answer("Say no", 2)])] },
    },
    generalNote: "Sayoko's link begins through the hospital job, not a normal daytime meeting. Bring a Devil Persona for affinity bonuses.",
  }),

  "P4G-hisano": makeConversationGuide({
    id: "P4G-hisano", name: "Hisano Kuroda", arcana: "Death", source: URLS.hisano,
    availability: "Sundays and holidays at the Samegawa Riverbank.",
    unlock: "Requires Sayoko's Devil link to reach Rank 4; then speak with Hisano at the riverbank.",
    generalNote: "The source explicitly says Hisano's dialogue choices do not alter affinity; the rank-up pace is fixed, and a matching Death Persona does not add a bonus.",
  }),

  "P4G-eri": makeConversationGuide({
    id: "P4G-eri", name: "Eri Minami", arcana: "Temperance", source: URLS.eri,
    availability: "Monday, Friday and Saturday through the Assistant Daycare Worker job at the South Shopping District bus stop.",
    unlock: "Take the Assistant Daycare Worker job (available from May 2) and attend twice.",
    generalNote: "The daycare job starts the link. Bring a Temperance Persona for the listed affinity values; consult the source for each rank's complete answer list.",
  }),

  "P4G-shu": makeConversationGuide({
    id: "P4G-shu", name: "Shu Nakajima", arcana: "Tower", source: URLS.shu,
    availability: "Tuesday, Thursday and Saturday through the Tutor job; not on rainy days.",
    unlock: "Requires Understanding Level 5 and the Tutor job, available from May 25.",
    answers: {
      1: { groups: [group("Shu asks which subject you will teach", [answer("Choose Math", null, "Raises Expression and Knowledge"), answer("Choose English", null, "Raises Expression and Knowledge"), answer("Choose PE", null, "Raises Diligence, Expression and Knowledge")])] },
      2: { groups: [group("Shu asks what success really guarantees", [answer("Choose the reassuring response", 2)]), group("Shu asks whether you understand", [answer("Say you understand", 2)]), group("The tutoring session is ending", [answer("Offer to stay and help", 2, null, "Diligence Level 5")])] },
    },
    generalNote: "The Tutor job requires Understanding Level 5. Bring a Tower Persona for the listed affinity bonuses.",
  }),

  "P4G-marie": makeConversationGuide({
    id: "P4G-marie", name: "Marie", arcana: "Aeon", source: URLS.marie,
    availability: "Wednesday, Saturday, Sunday and holidays; meet her at the Velvet Room.",
    unlock: "Available from April 18 by entering the Velvet Room. Rank 10 is required for the bonus dungeon.",
    romance: "Marie is romanceable; use the source walkthrough for the relationship branch.",
    answers: { 3: { groups: [group("Marie asks what you do in the city", [answer("Play around", 3), answer("People-watch", 3), answer("Say there is nothing to do", 3)])] } },
    generalNote: "Bring an Aeon Persona for affinity bonuses. Maxing Marie is required to unlock the Golden bonus dungeon.",
  }),

  "P4G-adachi": makeConversationGuide({
    id: "P4G-adachi", name: "Tohru Adachi", arcana: "Jester", source: URLS.adachi,
    availability: "Unusual rotating schedule at Junes by day and the Gas Station at night; available times depend on rank and date.",
    unlock: "A time-sensitive link. Reach Rank 6 by November 1 to continue the true-route progression.",
    generalNote: "Adachi has alternate story/end-route branches and a strict Rank 6 deadline. Use the linked walkthrough to verify his availability and route choices before spending time.",
  }),

  "P4G-teddie": {
    id: "P4G-teddie", name: "Teddie", arcana: "Star", type: "automatic", source: URLS.automatic,
    availability: "Story progression.", unlock: "Advances automatically through story events; no regular hangout schedule.",
    note: "The Star link is story-driven. Selectable conversation choices are not used to schedule ordinary rank-ups.",
    ranks: Object.fromEntries(RANKS.map((rank) => [rank, { note: "Automatic story progression. See the source walkthrough for the event that awards this rank.", groups: [] }])),
  },

  "P4G-fox": {
    id: "P4G-fox", name: "Hermit Fox", arcana: "Hermit", type: "quest", source: URLS.fox,
    availability: "Tatsuhime Shrine; requests can be completed as you explore Inaba.",
    unlock: "Available after May 5. Raise the link by completing the Fox's ema requests rather than hanging out.",
    note: "Fox's Social Link ranks are tied to completing shrine requests. Each rank increases the Fox's TV World healing support.",
    ranks: Object.fromEntries(RANKS.map((rank) => [rank, { note: rank === 1 ? "Start the link by accepting the Fox's ema request." : "Complete the next required ema request and report back to the Fox.", groups: [] }])),
  },

  "P4G-margaret": {
    id: "P4G-margaret", name: "Margaret", arcana: "Empress", type: "fusion", source: URLS.margaret,
    availability: "Velvet Room; available once the requirements are met.", unlock: "Requires Knowledge Level 3 and the ability to perform the required Persona fusions.",
    note: "Margaret ranks up by presenting Personas with requested skills. These are fusion puzzles, not normal hangout conversations.",
    ranks: Object.fromEntries(RANKS.map((rank) => [rank, { note: "Complete Margaret's Rank " + rank + " Persona fusion request. Open the solution guide for the exact Persona, skill and fusion recipe.", groups: [] }])),
  },

  "P4G-fool": {
    id: "P4G-fool", name: "Investigation Team", arcana: "Fool", type: "automatic", source: URLS.automatic,
    availability: "Main story progression.", unlock: "Begins automatically as the Investigation Team forms and advances with story events.",
    note: "The Investigation Team's Fool link is awarded through story milestones rather than optional hangouts.",
    ranks: Object.fromEntries(RANKS.map((rank) => [rank, { note: "Automatic story progression. See the source walkthrough for the event that awards this rank.", groups: [] }])),
  },

  "P4G-igor": {
    id: "P4G-igor", name: "Igor", arcana: "Judgement", type: "automatic", source: URLS.automatic,
    availability: "Main story progression / Velvet Room events.", unlock: "Advances automatically during the late-game story route.",
    note: "The Judgement link is story-driven and tied to the late-game route; it does not use ordinary hangout choices.",
    ranks: Object.fromEntries(RANKS.map((rank) => [rank, { note: "Automatic story progression. See the source walkthrough for the event that awards this rank.", groups: [] }])),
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

// Chie — rank numbers in this table are the destination rank shown in the UI.
completeP4GRanks("P4G-chie", {
  1: { note: "The Chariot link begins automatically on April 18." },
  2: { groups: [group("Chie suggests training together", [answer("Agree to train", 3)]), group("Chie checks whether you are okay with the plan", [answer("Say you are fine with it", 3), answer("Give a hesitant agreement", 2)])] },
  3: { groups: [group("Chie jokes about her temper", [answer("Say her temper is endearing", 3, null, "Courage Level 3"), answer("Describe it as girlish", 3), answer("Laugh at the situation", 2)])] },
  4: { groups: [group("A classmate boasts about Yukiko", [answer("Challenge the bragging", 3, null, "Courage Level 3"), answer("Say the matter is private", 2)]), group("Chie considers her next move", [answer("Take her hand", 3, null, "Courage Level 3"), answer("Use humor to ease things", 3), answer("Insult the other student", 2)])] },
  5: { groups: [group("Chie reacts to the food", [answer("Praise the meal", 3), answer("Say it looks tasty", 3), answer("Playfully tease her appetite", 3)]), group("Chie worries about Yukiko", [answer("Offer to watch out for Yukiko", 3), answer("Say Chie is the one you worry about", 3), answer("Reassure her that Yukiko can handle herself", 3)])] },
  6: { groups: [group("Chie objects to people who target the weak", [answer("Support her view", 3)]), group("Chie wants the bullies to apologize", [answer("Agree to help make that happen", 3)])] },
  7: { groups: [group("Chie asks about the trouble you went through", [answer("Either response is acceptable", null)]), group("Chie thanks you for helping", [answer("Tell her it was no trouble", 2)])] },
  8: { groups: [group("Chie reflects on learning to protect others", [answer("Encourage her to keep growing", 3), answer("Tell her she has already made progress", 3), answer("Remind her that changing yourself is difficult", 3)])] },
  9: { routeNote: "This is the friendship/romance decision. The romantic route asks Chie to become your girlfriend; the friendship route keeps the bond as teammates.", groups: [group("Chie asks what your relationship should be", [answer("Ask her to be your girlfriend", null, "Romance route"), answer("Reaffirm your bond as teammates", null, "Friendship route")])] },
  10: { routeNote: "The final scene differs by the choice made at Rank 9.", groups: [group("Romance route — Chie talks about sharing a room", [answer("Say your old room was messier", 3, "Romance route"), answer("Say it was about the same", 3, "Romance route")]), group("Romance route — Chie imagines living together", [answer("Respond positively to the idea", 3, "Romance route")]), group("Friendship route", [answer("Reaffirm the teammate relationship", null, "Friendship route"), answer("Say your relationship could become something more", null, "Friendship route")] )] },
});

// Yosuke
completeP4GRanks("P4G-yosuke", {
  1: { note: "The Magician link begins automatically through the story on April 16." },
  2: { groups: [group("Yosuke apologizes for the reputation he has in Inaba", [answer("Acknowledge how difficult that must be", 3)])] },
  3: { groups: [group("Yosuke compares himself with Teddie", [answer("Tease him about his appearance", 3), answer("Say Teddie is adorable", 2)])] },
  4: { groups: [group("Yosuke is worn down by his responsibilities", [answer("Tell him he is doing great work", 3), answer("Encourage him to avoid overdoing it", 2), answer("Recognize that the situation is difficult", 1)]), group("Yosuke says he has to keep going", [answer("Support his determination", 3)])] },
  5: { groups: [group("Yosuke asks about the things in his room", [answer("Point out the hidden merchandise", 3), answer("Act as though you do not know", 3)]), group("Yosuke asks about inviting a girl over", [answer("Say you plan to invite someone", 3)])] },
  6: { groups: [group("Yosuke thanks you for your help", [answer("Say it was no trouble", 3), answer("Tell him to ask next time", 3), answer("Say you enjoyed helping", 3)]), group("Yosuke says outsiders are unnecessary", [answer("Agree with him", 3), answer("Say he has matured", 3)])] },
  7: { note: "The source does not identify an affinity-sensitive answer at this rank; the conversation responses are neutral." },
  8: { note: "The source does not identify an affinity-sensitive answer at this rank; the conversation responses are neutral." },
  9: { groups: [group("Yosuke looks discouraged", [answer("Encourage him", 2)]), group("Yosuke reflects on becoming important to other people", [answer("Agree with his reflection", 3), answer("Reassure him that he matters", 3), answer("Say you cannot fully understand", 3)])] },
  10: { note: "The final rank has no affinity-critical answer listed by the source." },
});

// Yukiko
completeP4GRanks("P4G-yukiko", {
  1: { note: "Yukiko's Priestess link begins through story progression; the guide lists availability from May 17." },
  2: { groups: [group("Yukiko discusses books about job qualifications", [answer("Ask whether she plans to take the exam", 3), answer("Ask about her teacher", 2)]), group("Yukiko considers interior decorating", [answer("Encourage the idea", 3), answer("Ask what she means", 2)])] },
  3: { groups: [group("Yukiko talks about buying ingredients", [answer("Ask whether she is cooking for the inn", 3), answer("Ask whether she is running an errand", 2)]), group("Yukiko wants to practice", [answer("Wish her luck", 3)]), group("Yukiko asks for assistance", [answer("Agree to help", 3, null, "Courage Level 4"), answer("Say you do not mind", 2)])] },
  4: { groups: [group("The smell from Yukiko's cooking is overwhelming", [answer("Suggest eating it anyway", 3, null, "Courage Level 3"), answer("Wait until your stomach settles", 2), answer("Ask whether she has tasted it", 2)]), group("Yukiko is disappointed", [answer("Reassure her she can try again", 3)]), group("Yukiko apologizes for the outing", [answer("Say you are enjoying yourself", 3), answer("Say it is fine", 2), answer("Make a light joke about the food", 2)])] },
  5: { groups: [group("Yukiko looks at furniture for a desk", [answer("Ask what she plans to use it for", 3)])] },
  6: { groups: [group("Yukiko is working on her cooking", [answer("Ask if her skills have improved", 2)]), group("Yukiko struggles with the recipe", [answer("Encourage her to continue practicing", 3)]), group("Yukiko worries that people judge her", [answer("Remind her that people care about her", 3)])] },
  7: { groups: [group("Yukiko worries about leaving the inn and Inaba", [answer("Reassure her that it is okay to leave", 3), answer("Tell her the others are not wrong to support her", 3)])] },
  8: { groups: [group("Yukiko asks how she appeared during a confrontation", [answer("Tell her she was impressive", 3), answer("Say she should have spoken up sooner", 3)])] },
  9: { routeNote: "The relationship decision is made here. Choose the romantic response to date Yukiko, or select the friendly response to stay friends.", groups: [group("Yukiko asks what you would wish for", [answer("Wish for everyone's happiness", 3), answer("Wish specifically for Yukiko", 3), answer("Wish for your own happiness", 2)]), group("Yukiko asks how you feel about her", [answer("Tell her you like her romantically", null, "Romance route"), answer("Choose the friendship response", null, "Friendship route")])] },
  10: { note: "The final friendship and romance scenes do not have affinity-critical answers listed by the source." },
});

// Kanji — rank 4 and 5 are separated so the 3→4 conversation is not skipped.
completeP4GRanks("P4G-kanji", {
  1: { note: "Kanji's Emperor link must be initiated after June 9 by following the school-student lead and speaking with Kanji." },
  2: { groups: [group("Kanji worries about his mother's criticism", [answer("Tell him to apologize", 3), answer("Encourage him to change his behavior", 3), answer("Say this is normal for kids", 2)])] },
  3: { note: "The source does not identify affinity-sensitive answers at this rank." },
  4: { groups: [group("Kanji asks what his mother said about him", [answer("Say she had a lot to say", 3), answer("Say it was nothing important", 2)]), group("Kanji considers confronting the problem", [answer("Offer to go with him", 3), answer("Say violence will not solve it", 3)]), group("Kanji reacts to your support", [answer("Respond supportively", 3)])] },
  5: { groups: [group("Kanji reacts to the event", [answer("Say it was impressive", 3), answer("Warn him not to get overconfident", 2)])], note: "The first exchange in this rank does not change affinity." },
  6: { note: "The source does not identify an affinity-sensitive answer at this rank." },
  7: { groups: [group("Kanji asks whether you mind being treated like an older brother", [answer("Say you want to learn from him too", 3), answer("Tell him to go ahead", 3), answer("Ask him not to call you that", 3)]), group("Kanji discusses what happened next", [answer("Any response", null)])] },
  8: { groups: [group("Kanji is accused of wrongdoing", [answer("Ask whether there is a warrant", 3), answer("Stand up for Kanji", 3)]), group("Kanji struggles with his feelings", [answer("Encourage him to speak honestly", 3), answer("Tell him to trust his feelings", 3), answer("Say the truth remains the truth", 2)])] },
  9: { groups: [group("Kanji asks how the visit went", [answer("Ask how it went", 3), answer("Ask why he did not visit sooner", 3), answer("Say you want to hear his explanation", 2)]), group("Kanji worries about finding accepting people", [answer("Encourage him to seek more accepting friends", 3), answer("Say it is good that he found them", 3)])] },
  10: { note: "The final rank has no affinity-critical answer listed by the source." },
});

// Rise
completeP4GRanks("P4G-rise", {
  1: { note: "Rise's Lovers link starts automatically on July 23." },
  2: { groups: [group("Rise feels awkward eating alone", [answer("Suggest getting takeout", 3), answer("Ask whether she avoids restaurants", 3), answer("Ask why she avoids them", 2)])] },
  3: { groups: [group("Rise suggests looking around the shopping area", [answer("Ask whether she visits often", 3), answer("Ask why she cannot shop in Inaba", 3), answer("Ask what she is looking for", 3)])] },
  4: { groups: [group("Rise is in a hurry", [answer("Take her hand and run", 3), answer("Suggest contacting the police", 3)]), group("Rise asks you to play along", [answer("Go along with the request", 3)]), group("Rise apologizes for pretending to be married", [answer("Say the lie did not bother you", 3), answer("Show surprise at the reveal", 3)])] },
  5: { groups: [group("Rise asks whether you ever feel like you are acting", [answer("Say it happens all the time", 3), answer("Say it happens sometimes", 3), answer("Say it rarely happens", 2)]), group("Rise wonders if you are interested only in her idol image", [answer("Say that is not why", 3), answer("Say you are not sure", 3)])] },
  6: { groups: [group("Rise worries about how other people will see her", [answer("Any answer", null)]), group("Rise questions whether she can meet expectations", [answer("Say people will understand her", 3, null, "Understanding Level 5"), answer("Ask whether she is having second thoughts", 3)]), group("Rise suggests spending time together", [answer("Ask whether she is serious", 3), answer("Say you would like that", 3)])] },
  7: { groups: [group("Rise asks whether you care about her idol status", [answer("Say the idol aspect does not matter", 3), answer("Say you are happy for her", 2)]), group("Rise needs encouragement", [answer("Laugh it off", 3, null, "Courage Level 5"), answer("Move closer to her", 3), answer("Encourage her", 3)])] },
  8: { routeNote: "This is the romance/friendship decision for Rise.", groups: [group("Rise waits for your response", [answer("Hold her close", null, "Romance route"), answer("Stay where you are", null, "Friendship route")])] },
  9: { groups: [group("Rise reflects on her stage persona and her real self", [answer("Say the stage persona is also part of her", 3), answer("Say she regrets leaving her old life", 3), answer("Say she is being selfish", 3)])] },
  10: { note: "Rank 10 differs between the girlfriend and friendship paths; the source does not list affinity-critical choices for the friendship branch." },
});

// Naoto
completeP4GRanks("P4G-naoto", {
  1: { note: "Naoto becomes available after October 21. Knowledge Level 5 is needed to obtain the lead; Courage Level 5 is needed to initiate the link." },
  2: { groups: [group("Naoto dismisses the possibility that the incident was a prank", [answer("Say you are still concerned about her", 3)]), group("Naoto asks about what happened to her belongings", [answer("Refer to the card from earlier", 3), answer("Warn her to be careful", 3)])] },
  3: { groups: [group("Naoto discusses the challenge left for her", [answer("Identify it as a duel challenge", 3), answer("Connect it to the card incident", 3)]), group("Naoto continues the conversation", [answer("Any response", null)])] },
  4: { groups: [group("Naoto examines another card", [answer("Recognize the card", 3)]), group("Naoto decides how to respond", [answer("Offer to catch the culprit together", 3), answer("Wish her luck", 3)])] },
  5: { groups: [group("Naoto asks what to do with the letter", [answer("Suggest destroying the letter", 3)]), group("Naoto identifies the mailbox clue", [answer("Point out the mailbox", 3)]), group("Naoto retrieves an item", [answer("Say you are glad it was recovered", 3)]), group("Naoto asks for your assistance", [answer("Agree to help", 3), answer("Offer a hesitant agreement", 2), answer("Refuse", null, "Rank-down risk")])] },
  6: { routeNote: "The first romance flag is set by recognizing Naoto as a girl. Choosing that response does not award the same friendship-route affinity as the alternative.", groups: [group("Naoto asks why you approached her", [answer("Say she seemed dependable", 3), answer("Say she seemed familiar", 3), answer("Say she seemed helpless", 3)]), group("Naoto asks what the number clue means", [answer("Say the numbers are significant", 3)]), group("Romance flag 1", [answer("Acknowledge that she is a girl", null, "Romance flag 1"), answer("Say her gender does not matter", 3, "Friendship route")])] },
  7: { groups: [group("Naoto asks you to interpret a subtraction clue", [answer("Explain that the numbers should be subtracted", 3)]), group("Naoto worries about the change she is experiencing", [answer("Reassure her that change is not frightening", 3)])] },
  8: { routeNote: "The next relationship decision contributes the second romance flag. Protecting Naoto sets the flag; escaping together or fighting back keeps the friendship route. The romantic confession requires both flags.", groups: [group("Naoto asks how you feel about the situation", [answer("Say you feel sad", 3), answer("Say you feel happy", 3), answer("Warn her about the risk", 2)]), group("Naoto is in danger", [answer("Protect her", null, "Romance flag 2"), answer("Run away together", null, "Friendship route"), answer("Fight back", null, "Friendship route")]), group("Naoto asks what your feelings mean", [answer("Confess your love", null, "Romance route — requires both flags"), answer("Say you are friends", null, "Friendship route")])] },
  9: { groups: [group("Naoto asks where you would like to go", [answer("Suggest a high place", 3)]), group("Naoto asks what you dislike doing", [answer("Suggest throwing unwanted things away", 3)])] },
  10: { note: "The final rank follows the friendship or romance route. The source notes a possible Christmas-event costume difference on the romance path; there are no additional affinity-critical choices listed here." },
});

// Ai: preserve the two user-supplied verbatim rank entries (6 and 9); clarify adjacent ranks.
completeP4GRanks("P4G-ai", {
  1: { note: "Ai's link unlocks after either Strength club route reaches Rank 4. Courage Level 3 is needed to accept her invitation to skip class." },
  2: { groups: [group("Ai wants an iced latte", [answer("Tell her to buy it herself", 3), answer("Suggest sharing one", 2)]), group("Ai complains about shopping", [answer("Suggest coming back another time", 3)])] },
  3: { groups: [group("Ai asks what the two of you should do", [answer("Suggest spending time together", 3), answer("Suggest going shopping", 2)]), group("Ai turns down another student", [answer("Ask her to be less harsh", null, "Link advances"), answer("Say she could have softened the rejection", null, "Link advances"), answer("Criticize her strongly", null, "Reverses link by one rank")])] },
  4: { groups: [group("Other students make crude remarks", [answer("Tell them to stop", 3), answer("Ignore them", 2)]), group("Ai feels uncomfortable", [answer("Suggest leaving together", 3), answer("Ask whether she heard them", 3)])] },
  5: { groups: [group("Ai questions her own attractiveness", [answer("Encourage her confidence", 3), answer("Stay quiet", 2)]), group("Ai asks you to speak to someone for her", [answer("Agree to help", null, "Link advances"), answer("Refuse", null, "Reverses link by one rank")])] },
  6: { note: "Preserves the user's supplied Rank 5 → 6 route-splitting choices, including the conditional invitation prompt.", routeNote: "The normal route requires the silent response to Ai's joke, followed by the cautious response to her invitation. The alternative responses lead to the Temporary Lovers / Doomed Relationship Path." , groups: P4G_SOCIAL_LINK_GUIDES["P4G-ai"].ranks[6].groups },
  7: { groups: [group("Normal route — Ai apologizes for taking your time", [answer("Reassure her that it is fine", 3, "Normal route")]), group("Normal route — Ai asks why you treat her kindly", [answer("Say you are friends", 3, "Normal route"), answer("Say she likes you", 3, "Normal route"), answer("Say she is special to you", 2, "Normal route")]), group("Temporary-lovers route", [answer("Praise the outfit she chooses", 3, "Temporary Lovers route"), answer("Reassure her about her appearance", 3, "Temporary Lovers route")])] },
  8: { groups: [group("Normal route", [answer("Say that short-lived feelings are understandable", 3, "Normal route")]), group("Temporary-lovers route", [answer("Tell her you love her", 3, "Temporary Lovers route"), answer("Say she needs you", 3, "Temporary Lovers route")])] },
  9: { note: "Preserves the user's supplied Rank 8 → 9 dialogue and branch consequences. Choosing the separation response breaks the link permanently.", routeNote: "The final question concerns remaining friends. One option permanently ends the Social Link; do not choose it unless you intend to stop the link here.", groups: P4G_SOCIAL_LINK_GUIDES["P4G-ai"].ranks[9].groups },
  10: { note: "The normal route can reach the stable relationship ending. The Temporary Lovers / Doomed Relationship route does not share the same final outcome." },
});

// Strength: Kou (Basketball)
completeP4GRanks("P4G-kou", {
  1: { note: "Choose the Basketball Club when joining a school club to follow Kou's Strength route." },
  2: { groups: [group("Kou suggests where to spend time", [answer("Go to Junes or Aiya with him", 3), answer("Head home instead", 2)]), group("Kou reacts to the sweets", [answer("Respond to his jealousy", 2)]), group("Kou asks whether the plan is acceptable", [answer("Agree", 2), answer("Say it is fine", 2)])] },
  3: { groups: [group("Kou asks for help", [answer("Agree to help", 3)]), group("Kou discusses the sport", [answer("Recognize it is still a sport", 2), answer("Say you understand", 2)]), group("Kou asks whether you will help again", [answer("Promise to help", 3), answer("Ask what you can do", 2)])] },
  4: { groups: [group("Kou talks about the high-society gathering", [answer("Either understanding response", 2)]), group("Kou needs encouragement", [answer("Either supportive response", 2)])] },
  5: { groups: [group("Kou's behavior surprises you", [answer("Say he has some nerve", 3), answer("Ask what is wrong", 2)]), group("Kou asks what he should do", [answer("Suggest doing something fun", 3), answer("Suggest taking a break", 2)])] },
  6: { groups: [group("Kou explains the situation", [answer("Any answer", null)]), group("Kou asks what you think", [answer("Agree with him", 3), answer("Say the plan is impossible", 2), answer("Say you will save him", 2)]), group("Kou asks how to approach the situation", [answer("Suggest acting as the strategist", 2), answer("Mention blackmail", 2), answer("Ask what he wants for himself", 2)])] },
  7: { note: "The source does not list affinity-sensitive choices for this rank." },
  8: { groups: [group("Kou starts to walk away", [answer("Catch up to him", 3)]), group("Kou asks what you found out", [answer("Ask if he is okay", 3), answer("Ask whether he learned anything", 3)])] },
  9: { groups: [group("Kou jumps to a conclusion", [answer("Tell him not to assume too quickly", 3), answer("Ask whether the message was written recently", 3), answer("Any other response", null)])] },
  10: { note: "The final rank has no affinity-critical answers listed by the source." },
});

// Strength: Daisuke (Soccer)
completeP4GRanks("P4G-daisuke", {
  1: { note: "Choose the Soccer Club when joining a school club to follow Daisuke's Strength route." },
  2: { groups: [group("Daisuke asks for help after practice", [answer("Help with the cleanup", null, "Raises Understanding")]), group("Daisuke thanks everyone who helped", [answer("Thank the group", 2)])] },
  3: { note: "This rank advances without an affinity-critical answer." },
  4: { groups: [group("Daisuke complains about girls", [answer("Agree with his frustration", 2)])] },
  5: { groups: [group("Kou praises your efforts", [answer("Say you are only getting started", 3), answer("Thank the others", 2)])] },
  6: { groups: [group("Daisuke talks about supporting his family", [answer("Encourage him to support them", 3, null, "Understanding Level 4"), answer("Say it is not a problem", 2)])] },
  7: { groups: [group("Daisuke brings up the situation", [answer("Any answer", null)]), group("Daisuke invites you to eat", [answer("Accept the invitation", 3)]), group("Daisuke connects events together", [answer("Say it could be related", 3)]), group("Daisuke explains a problem", [answer("Engage with the problem", 3)]), group("Daisuke asks for help", [answer("Agree to help", 3)])] },
  8: { groups: [group("Daisuke tries to stop an argument", [answer("Help stop the quarrel", 3)]), group("Daisuke talks about sincerity", [answer("Say sincerity is his strongest trait", 3)])] },
  9: { groups: [group("Daisuke reflects on his feelings", [answer("Either supportive response", 3)])] },
  10: { note: "The final rank has no affinity-critical answers listed by the source." },
});

// Sun: Yumi (Drama Club)
completeP4GRanks("P4G-yumi", {
  1: { note: "Choose the Drama Club to follow Yumi's Sun route. The opening meeting has no affinity-sensitive response listed." },
  2: { groups: [group("Yumi asks about the rehearsal", [answer("Any response", null)]), group("Yumi asks you to take the club seriously", [answer("Promise to put in your best effort", 3)])] },
  3: { note: "The source lists no affinity-critical choices for this rank." },
  4: { groups: [group("Yumi asks whether her reaction was wrong", [answer("Say she was not wrong", 3), answer("Say her delivery was the issue", 2)]), group("Yumi seems troubled", [answer("Ask what is wrong", 3), answer("Offer assistance", 2)]), group("Yumi asks you to forget what happened", [answer("Say you cannot forget", 3), answer("Agree to let it go", 3)])] },
  5: { groups: [group("Yumi asks why you came to see her", [answer("Say you were passing by", 3), answer("Say you were worried", 2), answer("Say you felt hurt", 2)])] },
  6: { groups: [group("Yumi asks about her mother", [answer("Ask how her mother is doing", 2)]), group("Yumi continues talking about the situation", [answer("Any response", null)])] },
  7: { groups: [group("Yumi talks about her father", [answer("Say her father was kind", 3)])] },
  8: { groups: [group("Yumi struggles with her emotions", [answer("Gently encourage her", 3), answer("Cry along with her", 3)])] },
  9: { groups: [group("Yumi discusses the future", [answer("Any response", null)]), group("Yumi asks about her possible strengths", [answer("Encourage her to use her strengths", 3), answer("Tell her to move at her own pace", 3), answer("Praise her cheerful nature", 3), answer("Focus on what she can do", 3)])] },
  10: { routeNote: "The final scene differs by friendship or romance route.", groups: [group("Romance route", [answer("Hug Yumi", null, "Romance route")]), group("Friendship route", [answer("Leave her to have some space", null, "Friendship route")])] },
});

// Sun: Ayane (Music Club)
completeP4GRanks("P4G-ayane", {
  1: { note: "Choose the Music Club to follow Ayane's Sun route. The opening scene includes a Courage-gated response; you may offer to help with cleanup (Understanding) or stay and watch rehearsal." },
  2: { groups: [group("Ayane worries about her musical ability", [answer("Reassure her about her talent", 3), answer("Say effort matters more than talent", 2, null, "Understanding")]), group("Ayane asks what you will do", [answer("Help with the cleanup", 3, null, "Raises Understanding"), answer("Stay and watch rehearsal", 2, null, "Raises Diligence")])] },
  3: { groups: [group("Ayane works through a busy schedule", [answer("Suggest taking a day off", 3), answer("Offer to help her", 2)]), group("Ayane discusses her attitude", [answer("Praise her positive attitude", 2)])] },
  4: { groups: [group("Ayane considers giving up", [answer("Tell her not to give up", null, null, "Courage Level 3"), answer("Suggest getting help", 3, null, "Understanding requirement"), answer("Invite her to go outside", 3, null, "Courage requirement")])] },
  5: { groups: [group("Ayane talks about practicing", [answer("Any response", null)]), group("Ayane worries about making mistakes", [answer("Tell her mistakes are okay", 3, null, "Understanding Level 3"), answer("Encourage her to keep going", null, "Raises Expression")])] },
  6: { note: "This rank progresses through an automatic event; the source does not list an affinity-sensitive conversation choice." },
  7: { groups: [group("Someone criticizes Ayane", [answer("Stand up for her", null, "Raises Expression")]), group("Ayane becomes emotional", [answer("Hold her", 3), answer("Comfort her", null, "Raises Expression")])] },
  8: { routeNote: "This is the friendship/romance branch.", groups: [group("Ayane waits for your response", [answer("Tell her how you feel", null, "Romance route"), answer("Change the subject", null, "Friendship route")])] },
  9: { groups: [group("Romance route — Ayane asks what to do together", [answer("Invite her to your home", 3, "Romance route", "Courage"), answer("Suggest going out for fun", 3, "Romance route"), answer("Suggest getting something to eat", 3, "Romance route")]), group("Friendship route", [answer("The link advances through the route event", null, "Friendship route")])] },
  10: { note: "The final rank advances through an event on both the friendship and romance routes; no additional selectable affinity answer is listed." },
});

// Naoki Konishi
completeP4GRanks("P4G-naoki", {
  1: { note: "After June 8, speak to Naoki repeatedly on consecutive days to initiate the link." },
  2: { groups: [group("Naoki explains why he has avoided the family shop", [answer("Ask if he is tired of the food", 3), answer("Ask if he is too busy", 3), answer("Ask whether the murder case is involved", 2)]), group("Naoki considers what makes a life worthwhile", [answer("Say you are not sure", 3), answer("Suggest making his parents happy", 3), answer("Suggest contributing to society", 2)])] },
  3: { groups: [group("Naoki shares a story", [answer("Invite him to share more", 3), answer("Make a joke about yourself", 3), answer("Tell him a joke", 3)]), group("Naoki is quiet about his family", [answer("Defend him", 3), answer("Challenge him to speak up", 3)])] },
  4: { groups: [group("A woman insults Naoki", [answer("Talk back to her", 3, null, "Courage Level 4"), answer("Try flattering her instead", 3, null, "Expression Level 4")]), group("Naoki blames himself", [answer("Tell him it is not his fault", 3)])] },
  5: { groups: [group("Naoki considers an idea", [answer("Agree that it is a good idea", 3)]), group("Naoki continues the discussion", [answer("Any response", null)])] },
  6: { groups: [group("Naoki talks about his family", [answer("Any response", null)]), group("Naoki worries that he is alone", [answer("Say he is not the only one", 3), answer("Say you understand him", 3)])] },
  7: { groups: [group("Naoki asks whether you mind", [answer("Say you do not mind", 3), answer("Ask whether this is the last time", 3)])] },
  8: { groups: [group("Naoki asks about the situation", [answer("Say you cannot ignore him", 3), answer("Say not to group you with everyone else", 3)]), group("Naoki talks about himself", [answer("Any response", null)])] },
  9: { groups: [group("Naoki explains why he wants to change", [answer("Encourage him to face the situation", 3), answer("Say he can choose his future", 3), answer("Say he is allowed to start over", 3)]), group("Naoki considers who can listen to him", [answer("Let him vent", 3, null, "Understanding Level 5"), answer("Tell him she can listen", 3)])] },
  10: { groups: [group("Naoki thanks you", [answer("Say you did not do anything", 3), answer("Tell him to be grateful", 2)])] },
});

// Nanako
completeP4GRanks("P4G-nanako", {
  1: { note: "Nanako's Justice link begins through story progression. Reach Rank 10 by October 31." },
  2: { groups: [group("Nanako hesitates before asking a question", [answer("Encourage her to ask", 3), answer("Ask what is wrong", 2)]), group("Nanako asks about siblings", [answer("Say you are an only child", 3)])] },
  3: { groups: [group("Nanako wants to buy something", [answer("Offer to get it for her", 3), answer("Suggest going together", 3)]), group("Nanako becomes upset", [answer("Comfort her", 3, null, "Expression Level 3"), answer("Listen to her", null, null, "Expression Level 3")])] },
  4: { groups: [group("Nanako asks what happens after death", [answer("Say people go to heaven", 3), answer("Say you do not know", 2)]), group("Nanako asks why people do bad things", [answer("Say you do not know why", 2)]), group("Nanako worries about her father's priorities", [answer("Say her father is protecting her", 2)])], note: "Expression Level 3 is needed for the relevant follow-up conversation." },
  5: { groups: [group("Nanako describes someone she loves", [answer("Describe the person warmly", 3)]), group("Nanako asks whether her father said something", [answer("Ask if Dad told her that", 3), answer("Say she has you too", 2)]), group("Nanako needs comfort", [answer("Listen to her", 3, null, "Understanding Level 3"), answer("Talk with her", 2)])] },
  6: { groups: [group("Nanako needs you to promise something", [answer("Make the promise", 2, null, "Expression Level 5")]), group("Nanako asks about her father", [answer("Say you will ask Dad together", 3), answer("Reassure her that he will come", 3)])] },
  7: { groups: [group("Nanako is missing", [answer("Go look for her", 2, "Also advances Dojima's link")]), group("Nanako asks whether you will listen", [answer("Any answer", null)]), group("Nanako talks about going home", [answer("Tell her to go home", 3)])] },
  8: { groups: [group("Nanako wants help finding something", [answer("Offer to help search", 3)]), group("Nanako talks about her father", [answer("Say her father is lonely", 3), answer("Say she is the one who is lonely", 3)])] },
  9: { groups: [group("Nanako asks whether her father loves her", [answer("Say he loves her too", 3), answer("Say you already know", 3)]), group("Nanako worries about being left behind", [answer("Say he still has her", 3), answer("Say she has not been abandoned", 3), answer("Say you feel sorry for her", 3)]), group("Nanako asks what to do together", [answer("Suggest playing together", 3), answer("Suggest talking", 3)])] },
  10: { groups: [group("Nanako asks whether you will do something together", [answer("Say you certainly will", 3), answer("Say you think so", 2)]), group("Nanako worries about overdoing it", [answer("Say you can do it", 3), answer("Tell her not to push herself", 2)])] },
});

// Ryotaro Dojima
completeP4GRanks("P4G-dojima", {
  1: { note: "Dojima's Hierophant link begins automatically on May 6. Expression Level 2 is needed for the first rank-up." },
  2: { groups: [group("Dojima asks how you spend your after-school time", [answer("Say you work", 3), answer("Say you are with friends", 2)]), group("Dojima says you do not have much in common", [answer("Ask him to tell you about himself", 3), answer("Ask if talking is difficult for him", 2)]), group("Dojima compares you with a younger brother", [answer("Say that comparison is a stretch", 3), answer("Joke about calling him big brother", 3)])] },
  3: { groups: [group("Dojima discusses his home life", [answer("Any response", null)]), group("Dojima worries about his role as family", [answer("Say family is family regardless", 3), answer("Say you do not understand", 3)])] },
  4: { groups: [group("Dojima discusses coffee", [answer("Any of the listed coffee responses", 3)]), group("Dojima thanks you", [answer("Tell him he does not need to thank you", 3), answer("Thank him in return", 2)])], note: "Expression Level 3 is required for the key follow-up." },
  5: { groups: [group("Dojima discusses how you can help", [answer("Ask if you can help", 3, null, "Expression Level 4"), answer("Say you can work at home", 2)]), group("Dojima seems troubled", [answer("Ask if he is okay", 3), answer("Ask whether it concerns Nanako", 3), answer("Ask what happened", 2)])] },
  6: { groups: [group("Dojima asks whether you will go outside", [answer("Go outside with him", 3), answer("Suggest not going", 2), answer("Ask whether it is because of family", 2)]), group("Dojima continues the conversation", [answer("Any response", null)])] },
  7: { groups: [group("Dojima talks about what matters", [answer("Say this matters more", 2)])] },
  8: { groups: [group("Dojima asks what you want to drink", [answer("Offer to make coffee", 3)]), group("Dojima asks why you acted", [answer("Say he was being a coward", 3, null, "Courage Level 5"), answer("Say it was for Nanako", 2), answer("Say the killer is still loose", 2)])] },
  9: { groups: [group("Dojima talks about spending time together", [answer("Say it was fun", 3), answer("Say you did not mind", 2), answer("Ask him to invite you next time", 2)]), group("Dojima asks about the past", [answer("Ask if it was hard", 3), answer("Say he stopped running away", 3), answer("Ask whether he regrets it now", 2)])] },
  10: { groups: [group("Dojima thanks you", [answer("Say thanks is enough", 3), answer("Say using your name is fine", 3), answer("Ask what he will use now", 2)]), group("Dojima talks about the future", [answer("Leave it to me", 3), answer("Say you will go get them", 3), answer("Tell him to be careful", 3)])] },
});

// Adachi
completeP4GRanks("P4G-adachi", {
  1: { note: "Adachi's Jester link starts through early story encounters. His schedule shifts by date and rank." },
  2: { groups: [group("Adachi talks about an irritating conversation", [answer("Any response", null)]), group("Adachi complains about dealing with people", [answer("Agree that the person is annoying", 3)])] },
  3: { groups: [group("Adachi asks to visit", [answer("Invite him over", 2)]), group("Adachi talks about cooking", [answer("Praise his cooking", 3), answer("Say Nanako must be happy", 2)]), group("Adachi continues", [answer("Any response", null)])] },
  4: { groups: [group("Adachi asks whether you expected something", [answer("Say no", 2)]), group("Adachi surprises you", [answer("Say you are surprised", 3), answer("Ask about his tricks", 2)])] },
  5: { groups: [group("Adachi discusses being efficient", [answer("Agree with his reasoning", 3)]), group("Adachi talks about his situation", [answer("Any response", null)])] },
  6: { groups: [group("Adachi talks about being alone", [answer("Any response", null)]), group("Adachi reflects on solitude", [answer("Agree that he is alone", 3)])] },
  7: { note: "After reaching Rank 6 by November 1, the remaining link progression is tied to story events and route decisions rather than ordinary affinity hangouts." },
  8: { note: "Story progression. Keep track of Adachi's date-sensitive events; the linked guide lists when he appears and what is needed to continue." },
  9: { note: "Story/ending-route progression rather than a normal hangout rank. The December 7 event requires accepting the opportunity to visit Adachi alone." },
  10: { note: "The final Jester/Adachi outcome depends on the route and story choices. The source does not list standard affinity hangout answers for this rank." },
});

// Sayoko Uehara
completeP4GRanks("P4G-sayoko", {
  1: { note: "Unlock the Hospital Janitor/Cleaning job (available from May 25) and attend two shifts to meet Sayoko." },
  2: { groups: [group("Sayoko makes a suggestive comment", [answer("Any response", null)])] },
  3: { groups: [group("Sayoko asks why you took the job", [answer("Say you need the money", 3), answer("Say you want to be near her", 2), answer("Say you needed something to do", 2)]), group("Sayoko asks whether you have a girlfriend", [answer("Say yes", 2), answer("Suggest she is right in front of you", 2)]), group("Sayoko pushes the subject", [answer("Tell her to stop", 3), answer("Say no", 2)])] },
  4: { groups: [group("Sayoko continues the conversation", [answer("Any response", null)]), group("An awkward incident occurs", [answer("Accept the situation", 2), answer("Say you would rather not know", 2), answer("Say you cannot stay", 2)]), group("Sayoko reacts", [answer("Any response", null)])] },
  5: { groups: [group("Sayoko talks about a television drama", [answer("Compare it to a soap opera", 2)]), group("Sayoko asks about the situation", [answer("Either response", null)]), group("Sayoko needs encouragement", [answer("Comfort her", 3, null, "Understanding Level 5"), answer("Try to cheer her up", 2)])] },
  6: { note: "The source does not list affinity-sensitive choices for this rank; the responses are neutral." },
  7: { groups: [group("Sayoko talks about her situation", [answer("Tell her to hang in there", 3), answer("Suggest she rest", 2)])] },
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
  2: { groups: [group("Eri talks about the daycare children", [answer("Say you dislike children", 3), answer("Talk about the fence", 2)]), group("Eri continues explaining", [answer("Any response", null)])] },
  3: { groups: [group("Eri asks what you think", [answer("Say you are unsure", 2), answer("Say that is probably true", 2)]), group("Eri continues the conversation", [answer("Any response", null)])] },
  4: { groups: [group("Eri discusses the situation", [answer("Any response", null)]), group("Eri asks for your view", [answer("Agree with her", 3), answer("Let the matter go", 2)]), group("Eri continues talking", [answer("Any response", null)])] },
  5: { note: "The source does not list affinity-sensitive choices for this rank." },
  6: { groups: [group("Eri talks about the child", [answer("Any response", null)]), group("Eri reflects on helping the child understand", [answer("Bring up the Featherman R program", 3)])] },
  7: { groups: [group("Eri talks about the problem", [answer("Any response", null)]), group("Eri asks whether the two are scared", [answer("Say both are scared", 3), answer("Say they are not afraid", 2)]), group("Eri needs reassurance", [answer("Reassure her", 3)])] },
  8: { note: "The source does not list affinity-sensitive choices for this rank." },
  9: { groups: [group("Eri asks whether the situation is acceptable", [answer("Say it is fine", 3)]), group("Eri discusses the child", [answer("Any response", null)]), group("Eri asks how you feel about the child", [answer("Say the child is sweet", 3), answer("Say Eri is very caring", 3)]), group("Eri worries about the future", [answer("Say it is never too late", 3)])] },
  10: { groups: [group("Eri considers the outcome", [answer("Say you will miss them", 3), answer("Say the outcome is for the best", 3)])] },
});

// Shu Nakajima
completeP4GRanks("P4G-shu", {
  1: { note: "The Tutor job requires Understanding Level 5 and is available from May 25. Your subject choice affects social stats, not affinity." },
  2: { groups: [group("Shu asks what success guarantees", [answer("Choose the reassuring response", 2)]), group("Shu asks whether you understand", [answer("Say you understand", 2)]), group("The tutoring session is ending", [answer("Offer to stay and help", 2, null, "Diligence Level 5")])] },
  3: { groups: [group("Shu comments on tutoring", [answer("Say it is boring", 3), answer("Say he is strict", 2)]), group("Shu asks about country life", [answer("Describe the countryside", 3)])] },
  4: { groups: [group("Shu explains the situation", [answer("Say that is how things are", 2)]), group("Shu feels isolated", [answer("Tell him he is not the only one", 2, null, "Courage stat check")])] },
  5: { groups: [group("Shu asks whether he is being bullied", [answer("Say he is not being bullied", 2)]), group("Shu talks about effort", [answer("Praise the effort he is making", 3)]), group("Shu reacts to your response", [answer("Say he is not like you", 2), answer("Say you do not mind", 2, null, "Raises Understanding")])] },
  6: { groups: [group("Shu talks about the situation", [answer("Any response", null)]), group("Shu asks why people work", [answer("Say it is not only about the money", 3), answer("Say money is one reason", 2)])] },
  7: { groups: [group("Shu asks about your interests", [answer("Choose a response that raises Courage", null, "Raises Courage"), answer("Choose the murder-story response", 2), answer("Choose the alternative response", null, "Raises Expression")])] },
  8: { groups: [group("Shu asks who the person is", [answer("Say the person is you", 3)]), group("Shu continues the discussion", [answer("Any response", null)]), group("Shu is worried", [answer("Encourage him", 3), answer("Ask what is bothering him", 2)])] },
  9: { note: "A home visit takes place before the link continues. The source does not list affinity-sensitive responses for that scene." },
  10: { groups: [group("Shu asks about his achievement", [answer("Tell him the credit belongs to him", 3), answer("Say you are proud of him", 3)])] },
});

// Marie
completeP4GRanks("P4G-marie", {
  1: { note: "Marie is introduced by visiting the Velvet Room from April 18. Maxing this link is required for the Golden bonus-dungeon route." },
  2: { note: "The source does not list affinity-bonus answers for this rank." },
  3: { groups: [group("Marie asks what you do while exploring the city", [answer("Spend time having fun", 3), answer("Watch people", 3), answer("Say there is little to do", 3)]), group("Marie reacts to the outing", [answer("Any response", null)]), group("Marie asks whether you should hurry", [answer("Agree to hurry", 3), answer("Ask why you should not go", 3)])] },
  4: { groups: [group("Marie asks whether the outing was enjoyable", [answer("Say it was fun", 3), answer("Say it was part of your duty", 3)])] },
  5: { note: "Requires Rise to have joined the Investigation Team by July 24. The source does not list affinity-bonus answers for this rank." },
  6: { groups: [group("Marie talks about the comb", [answer("Describe the comb in the first positive way", 3), answer("Describe the comb in the other positive way", 3)])] },
  7: { note: "The source does not list affinity-bonus answers for this rank." },
  8: { note: "The source does not list affinity-bonus answers for the first part of this rank." },
  9: { routeNote: "The route splits between a romantic confession and friendship. On the romance route, a later hug confirms the relationship; declining the hug returns the scene to friendship.", groups: [group("Marie asks what you can do to help", [answer("Offer to help", 3), answer("Let her decide for herself", 3), answer("Remind her not to forget her memories", 3)]), group("Marie asks about your feelings", [answer("Tell her you love her", null, "Romance route"), answer("Say she is your friend", null, "Friendship route")]), group("Romance confirmation", [answer("Hug her", null, "Confirms romance"), answer("Do not hug her", null, "Returns to friendship")])] },
  10: { groups: [group("Romance route", [answer("Choose the supportive responses", 3, "Romance route")]), group("Friendship route", [answer("Choose the supportive response", 3, "Friendship route")])] },
});

// Special progression links
completeP4GRanks("P4G-fox", {
  1: { note: "The Hermit link begins automatically on May 5 after meeting the Fox at Tatsuhime Shrine. Each following rank requires completing an ema request; the Fox's SP-healing fee decreases by 5 yen per SP at each rank." },
  2: { note: "Quest 7 — the lost-love request. Speak to the female student in the Classroom Building 1F lobby, revisit her on the 2F the next day and tell her you read the request, then return again on the following day before reporting back to the Fox." },
  3: { note: "Quest 8 — the snack request. Obtain a Meat Gum (from Chie or TV World drops), give it to the woman in the South Shopping District, then report back to the Fox." },
  4: { note: "Quest 9 — the lost-dog request. Follow the dog between the Riverbank and North Shopping District over several days, choose the gentle approach, then feed it a Beef Skewer before returning to the Fox." },
  5: { note: "Quest 10 — the request for friends. Give the boy at the Flood Plain a Prize Sticker from the Sunday shopping channel, then a Tankiriman Sticker obtained from Nanako, and speak to him once more before reporting to the Fox." },
  6: { note: "Quest 11 — the unfinished model. Speak to the man in the North Shopping District, accept the model request, complete four desk-work sessions at home, then report to the man and the Fox." },
  7: { note: "Quest 12 — the speaking request. Help the girl on the school rooftop across multiple days. The steps require high Understanding, then Expression for the lessons, and finally Courage for the last conversation; return to the Fox when complete." },
  8: { note: "Quest 13 — the cat-fear request. Speak with the man at the Flood Plain, complete the prerequisite cat-feeding quest so the cat appears at your house, bring the cat to him, and later provide a Red Goldfish." },
  9: { note: "Quest 14 — the missing-wallet request. Find the Round Wallet in the Flood Plain bushes, learn that it is not the correct one, then find the Square Wallet near the North Shopping District shrine entrance and return it to the woman." },
  10: { note: "Quest 15 — the beach guardian request. Gain beach access with the scooter, catch the River Guardian using an Inaba Jewel Bug, obtain the River Rod, then catch the Sea Guardian using Genji Beetle bait. Return both to the old man and report to the Fox; the reward is the Gratitude Ema." },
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
