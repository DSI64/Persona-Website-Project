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
  fox: "https://www.rpgsite.net/feature/9832-persona-4-golden-fox-quests-hermit-social-link-guide",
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

export const P4G_GUIDE_OVERVIEW_SOURCE = URLS.overview;
