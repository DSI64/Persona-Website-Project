/*
 * Persona 3 Reload and Persona 3 Portable (Female MC) Social Link answer guide.
 * Dialogue cues and response labels are concise paraphrases, not game script.
 * Point values follow the linked guides and include the matching-Arcana bonus.
 * The RPG Site guides identify affinity-earning responses but do not consistently
 * publish their original in-game menu positions, so this data intentionally does
 * not invent numeric option numbers.
 */

const q = (prompt, answers) => {
  const scored = answers.filter((answer) => typeof answer.points === "number");
  const max = scored.length ? Math.max(...scored.map((answer) => answer.points)) : null;
  return {
    prompt,
    answers: answers.map((answer) => ({
      text: answer.text,
      points: answer.points ?? null,
      best: max !== null && answer.points === max,
      route: answer.route ?? null,
    })),
  };
};

const makeGuide = ({ game, route, arcana, unlock, source, ranks = {}, phoneCalls = [], special = [], noBonusRanks = [] }) => ({
  game,
  route,
  arcana,
  unlock,
  source,
  ranks,
  phoneCalls,
  special,
  noBonusRanks,
});

export const P3_SOCIAL_LINK_GUIDES = {
  // ============================================================
  // PERSONA 3 RELOAD — MALE PROTAGONIST ROUTE
  // ============================================================
  "p3-kenji": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Magician", unlock: "Begins automatically on April 22.", source: "https://www.rpgsite.net/guide/15317-persona-3-reload-kenji-tomochika-magician-social-link-choices-guide", ranks: {
    2: [q("Getting into Yukari's room", [{ text: "Say he cannot just walk in.", points: 1 }, { text: "Keep the details secret.", points: 1 }]), q("Preference in dating", [{ text: "Say you also like older women.", points: 1 }, { text: "Say you are open to anyone.", points: 1 }])],
    3: [q("Feeling fed up", [{ text: "Ask whether he means life in general.", points: 3 }]), q("Finding a girlfriend", [{ text: "Wish him luck.", points: 1 }])],
    4: [q("Asking a teacher out", [{ text: "Encourage him and wish him luck.", points: 3 }])],
    5: [q("Complimenting his looks", [{ text: "Give a casual, approving response.", points: 3 }])],
    6: [q("Plans for the future", [{ text: "Say you already have plans of your own.", points: 3 }])],
    7: [q("Losing his appetite", [{ text: "Ask what happened.", points: 1 }]), q("A magazine title", [{ text: "Guess that it is about a bride-to-be.", points: 1 }]), q("His plan", [{ text: "Congratulate him.", points: 1 }])],
    8: [q("He is struggling to explain himself", [{ text: "Ask whether he is in trouble.", points: 3 }]), q("His girlfriend may transfer schools", [{ text: "Suggest he go with her.", points: 1 }, { text: "Tell him to talk it through with her.", points: 1 }])],
    9: [q("He is upset about the situation", [{ text: "Offer to handle the problem.", points: 3 }])],
    10: [q("He still wants a girlfriend", [{ text: "Offer to help him find someone.", points: 3 }, { text: "Tell him he has a chance.", points: 2 }, { text: "Tease him about never giving up.", points: 2 }])],
  }, phoneCalls: [
    { date: "April 26", cue: "Asks whether his plan is good", answers: [{ text: "Suggest you have a better plan.", points: 3 }, { text: "Agree that his plan is perfect.", points: 2 }] },
    { date: "May 5", cue: "Worries about catching an illness", answers: [{ text: "Reassure him that it is not contagious.", points: 3 }] },
    { date: "May 24", cue: "Asks whether he can make her happy", answers: [{ text: "Tell him he will do fine.", points: 3 }] },
    { date: "August 5", cue: "Asks you to forget an embarrassing incident (Rank 8+)", answers: [{ text: "Agree to forget it.", points: 3 }, { text: "Ask what incident he means.", points: 3 }] },
  ] }),

  "p3-fuuka": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Priestess", unlock: "Requires Courage 6 and Art Club / Keisuke link started; available from June 22.", source: "https://www.rpgsite.net/guide/15314-persona-3-reload-fuuka-yamagishi-priestess-social-link-choices-guide", ranks: {
    2: [q("Helping with food", [{ text: "Offer to help her prepare it.", points: 3 }])],
    3: [q("How much seasoning to use", [{ text: "Recommend only a small amount.", points: 3 }]), q("She criticizes her own progress", [{ text: "Tell her to take it slowly.", points: 3 }, { text: "Remind her practice improves things.", points: 1 }])],
    4: [q("Her hobby feels unfeminine", [{ text: "Tell her there is nothing wrong with it.", points: 3 }, { text: "Ask why she thinks that.", points: 1 }])],
    5: [q("Praising her homemade food", [{ text: "Tell her the food is excellent.", points: 3 }]), q("She appreciates your help", [{ text: "Say you are glad to help.", points: 1 }, { text: "Ask her to make more sometime.", points: 3 }])],
    6: [q("She wants to contribute to SEES", [{ text: "Tell her she can count on you.", points: 3 }]), q("She wants to become useful", [{ text: "Encourage her enthusiasm.", points: 3 }])],
    7: [q("She is worried she is not good at anything", [{ text: "Tell her to try harder next time.", points: 3 }]), q("Food she thinks she ruined", [{ text: "Say it is still edible.", points: 3 }, { text: "Joke that it has become rice porridge.", points: 3 }])],
    8: [q("Her optimism", [{ text: "Say it is part of her personality.", points: 1 }, { text: "Say she believes in herself.", points: 1 }, { text: "Say she has always been that way.", points: 1 }]), q("She wants to stay with you", [{ text: "Say you want to stay with her too.", points: 3, route: "Romance" }])],
    9: [q("She asks whether you will stay by her side", [{ text: "Promise to be by her side.", points: 3, route: "Romance" }, { text: "Say you are glad she feels less confused.", points: 2, route: "Friendship" }]), q("She worries about her cooking / femininity", [{ text: "Praise her headphones / personal style.", points: 3 }, { text: "Praise her skill.", points: 3 }])],
    10: [q("She asks what you think of her cooking", [{ text: "Tell her you love the results.", points: 3 }, { text: "Tell her she has improved a lot.", points: 1 }])],
  }, phoneCalls: [
    { date: "June 28", cue: "Asks what kind of sweets you like", answers: [{ text: "Choose either positive preference response.", points: 3 }] },
    { date: "August 3", cue: "Asks about your day off", answers: [{ text: "Choose either friendly response.", points: 3 }] },
  ] }),

  "p3-mitsuru": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Empress", unlock: "Requires Academics 6; available in December.", source: "https://www.rpgsite.net/guide/15313-persona-3-reload-mitsuru-kirijo-empress-social-link-choices-guide", ranks: {
    3: [q("Trying something new", [{ text: "Encourage her to try it.", points: 1 }]), q("Whether he is maturing", [{ text: "Ask whether that makes her happy.", points: 3 }]), q("A strange feeling", [{ text: "Suggest she may be anxious.", points: 1 }])],
    4: [q("Looking back on school days", [{ text: "Ask whether something happened.", points: 1 }]), q("What marriage means", [{ text: "Say it is about love.", points: 3 }])],
    5: [q("Her thoughts about the movie theater", [{ text: "Say you are glad she enjoyed the movie.", points: 3 }]), q("Motorcycle ability", [{ text: "Ask whether she thinks she is unsuited to it.", points: 1 }]), q("Imagining a ride", [{ text: "Suggest going for a ride together.", points: 3 }])],
    6: [q("She offers to help", [{ text: "Accept her offer.", points: 1 }]), q("A proposed solution", [{ text: "Ask about the solution.", points: 1 }]), q("Her future", [{ text: "Ask her to reconsider accepting her fate.", points: 3 }])],
    7: [q("A request she makes", [{ text: "Reassure her and support the request.", points: 3 }])],
    8: [q("She uses you as an outlet", [{ text: "Tell her she can vent to you.", points: 1 }]), q("A hypothetical romance", [{ text: "Leave the decision up to her.", points: null, route: "Romance flag" }]), q("An insult toward her father", [{ text: "Defend her father.", points: 3 }]), q("She is ready to give up", [{ text: "Encourage her not to give in.", points: 3 }])],
    9: [q("She apologizes for an earlier moment", [{ text: "Say the moment made you happy.", points: 3 }]), q("She confesses embarrassment", [{ text: "Return her feelings (romance) or gently decline (friendship).", points: null, route: "Romance / Friendship" }])],
    10: [q("A final date / motorcycle conversation", [{ text: "Say you are comfortable riding on the back.", points: 1, route: "Romance" }])],
  }, noBonusRanks: [2] }),

  "p3-hidetoshi": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Emperor", unlock: "Join the Student Council after April 27 and speak with the faculty office for permission.", source: "https://www.rpgsite.net/guide/15322-persona-3-reload-hidetoshi-odagiri-emperor-social-link-choices-guide", ranks: {
    2: [q("Students want to abolish uniforms", [{ text: "Dismiss the idea as nonsense.", points: 3 }])],
    3: [q("A confrontation begins", [{ text: "Tell them not to fight.", points: 1 }, { text: "Ask what happened.", points: 1 }])],
    4: [q("He is busy with committee work", [{ text: "Recognize how hard he is working.", points: 3 }])],
    5: [q("Complaining about other students", [{ text: "Agree that the troublemakers are awful.", points: 3 }])],
    6: [q("He says the meeting is over and you can leave", [{ text: "Say you only just arrived.", points: 3 }, { text: "Say you will stay a little longer.", points: 1 }])],
    7: [q("The punishment for a smoker", [{ text: "Say the punishment seems too harsh.", points: 3 }])],
    8: [q("He looks uncomfortable about an accusation", [{ text: "Tell him you were not responsible.", points: 3 }])],
    9: [q("He reflects on abusing rules and power", [{ text: "Tell him not to blame himself.", points: 3 }])],
    10: [q("His speech and a gift", [{ text: "Praise his speech.", points: 1 }, { text: "Say you will treasure the gift.", points: 3 }])],
  } }),

  "p3-bunkichi-mitsuko": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Hierophant", unlock: "Meet them at Bookworms and retrieve the Persimmon Leaf from Gekkoukan courtyard.", source: "https://www.rpgsite.net/guide/15341-persona-3-reload-bunkichi-mitsuko-hierophant-social-link-choices-unlock-guide", ranks: {
    2: [q("They ask your name", [{ text: "Give your name.", points: 1 }]), q("They offer you food", [{ text: "Thank them.", points: 3 }])],
    3: [q("They are looking for a misplaced item", [{ text: "Ask what they are looking for.", points: 1 }, { text: "Offer to help search for it.", points: 3 }])],
    4: [q("Mitsuko has gone back to the school", [{ text: "Go after her.", points: 3 }, { text: "Wait there for a while.", points: 3 }]), q("They worry about the tree", [{ text: "Reassure them.", points: 1 }])],
    5: [q("The tree may be removed", [{ text: "Say the tree should not be a source of worry.", points: 1 }]), q("They are upset", [{ text: "Tell them things will be all right.", points: 1 }])],
    6: [q("They begin arguing", [{ text: "Ask them to stop fighting.", points: 3 }])],
    7: [q("The tree's memorial", [{ text: "Ask what has happened.", points: 1 }]), q("A question about the petitioner", [{ text: "Guess someone who signed the petition.", points: 2 }, { text: "Guess a devoted fan.", points: 1 }]), q("They want to tell their son the news", [{ text: "Encourage them to go.", points: 3 }])],
    8: [q("A letter arrives", [{ text: "Ask what the letter says.", points: 1 }, { text: "Ask why it was sent.", points: 1 }])],
    9: [q("The tree is being discussed again", [{ text: "Ask why they want to cut it down.", points: 3 }])],
    10: [q("They thank you for helping save the tree", [{ text: "Tell them you are happy you could help.", points: 3 }])],
  } }),

  "p3-yukari": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Lovers", unlock: "Requires Charm 6; available from July 24.", source: "https://www.rpgsite.net/guide/15315-persona-3-reload-yukari-takeba-lovers-social-link-choices-guide", noBonusRanks: [3], ranks: {
    2: [q("Choosing gerbera color", [{ text: "Pick a cute pink shade.", points: 3 }]), q("A comment about her room", [{ text: "Call the comment mean.", points: 1 }])],
    3: [],
    4: [q("Yukari is upset", [{ text: "Ask whether she is okay.", points: 3 }])],
    5: [q("She apologizes", [{ text: "Accept the apology and reassure her.", points: 3 }])],
    6: [q("She thanks you for help", [{ text: "Say you are welcome.", points: 1 }]), q("She asks about dating", [{ text: "Give a friendly response.", points: 1 }])],
    7: [q("Planning an outdoor lunch", [{ text: "Say it sounds good.", points: 3 }, { text: "Say you would prefer it to be just the two of you.", points: 3 }])],
    8: [q("She asks you to choose something", [{ text: "Choose the item she is hoping for.", points: 3 }])],
    9: [q("A quiet moment", [{ text: "Respond gently and reassure her.", points: 3, route: "Romance" }])],
    10: [q("A final romantic moment", [{ text: "Tell her it is too late to take back what she said.", points: 3, route: "Romance" }, { text: "Pretend you did not hear it.", points: 1, route: "Friendship" }])],
  }, phoneCalls: [
    { date: "September 13", cue: "She asks about a sweet gift", answers: [{ text: "Choose daifuku.", points: 3 }] },
    { date: "October 25", cue: "She asks a personal question", answers: [{ text: "Choose either of the two supportive replies.", points: 3 }] },
  ] }),

  "p3-kazushi": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Chariot", unlock: "Join the Track Team; Yuko can be unlocked during the Rank 1 interaction by inviting her to walk home, then repeating the invitation.", source: "https://www.rpgsite.net/guide/15329-persona-3-reload-kazushi-miyamoto-chariot-social-link-choices-guide", ranks: {
    2: [q("His side hurts after training", [{ text: "Tell him to toughen up.", points: 1 }]), q("You see Yuko", [{ text: "Choose to approach her and begin her link.", points: null, route: "Unlock Yuko" }]), q("Yuko asks what is up", [{ text: "Invite her to walk home with you.", points: null, route: "Unlock Yuko" }])],
    3: [q("His anemia is acting up", [{ text: "Ask whether he will be okay.", points: 3 }]), q("Medicine has not helped his pain", [{ text: "Ask whether it will heal.", points: 1 }])],
    4: [q("A hospital appointment was made for him", [{ text: "Say the situation sounds awful.", points: 3 }])],
    5: [q("His hospital visit", [{ text: "Ask about the hospital.", points: 1 }]), q("His shoulder", [{ text: "Show concern for his shoulder.", points: 3 }])],
    6: [q("He discusses his injury", [{ text: "Choose the supportive response.", points: 1 }])],
    7: [q("His knee", [{ text: "Ask how his knee is doing.", points: 1 }]), q("Getting stronger", [{ text: "Encourage him to get stronger.", points: 3 }])],
    8: [q("He pauses while thinking", [{ text: "Give him time and do not pressure him.", points: 1 }])],
    9: [q("Moving heavy equipment", [{ text: "Say you do not mind helping.", points: 3 }, { text: "Tell him to be tougher.", points: 1 }])],
    10: [q("Surgery and the big meet", [{ text: "Support his decision and encourage his next goal.", points: 3 }]), q("A request for a promise", [{ text: "Promise to support his new health goal.", points: 1 }])],
  }, phoneCalls: [
    { date: "May 4 / May 24", cue: "He asks about the injury and practice", answers: [{ text: "Choose the supportive reassurance.", points: 3 }] },
    { date: "August 5", cue: "He asks for your opinion", answers: [{ text: "Choose one of the encouraging replies.", points: 3 }] },
  ] }),

  "p3-chihiro": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Justice", unlock: "Join Student Council and speak with Chihiro on three separate days.", source: "https://www.rpgsite.net/guide/15316-persona-3-reload-chihiro-fushimi-justice-social-link-choices-guide", ranks: {
    2: [q("She apologizes for shopping with you", [{ text: "Tell her it is no trouble.", points: 3 }]), q("Reading preferences", [{ text: "Choose either classics or manga.", points: 1 }]), q("Whether you are having fun", [{ text: "Say you are having fun.", points: 1 }])],
    3: [q("She seems unsure", [{ text: "Tell her you are there for her.", points: 3 }])],
    4: [q("She asks about your feelings", [{ text: "Reassure her that you are happy to help.", points: 3 }])],
    5: [q("She asks if something is good", [{ text: "Confirm that it is good.", points: 3 }]), q("She explains herself", [{ text: "Ask her to clarify.", points: 1 }])],
    6: [q("She misunderstands something", [{ text: "Clear up the misunderstanding.", points: 1 }]), q("She feels she must act", [{ text: "Encourage her to do something.", points: 1 }])],
    7: [q("She is nervous about the situation", [{ text: "Reassure her that she is innocent.", points: 1 }])],
    8: [q("She is unsure how to respond", [{ text: "Tell her she can handle it herself.", points: 2 }, { text: "Offer a gentle reassurance.", points: 1 }]), q("Romance branch", [{ text: "Choose the direct romantic response or the friendship response.", points: null, route: "Romance / Friendship" }])],
    9: [q("She thanks you", [{ text: "Respond warmly to her gratitude.", points: 3, route: "Romance" }, { text: "Encourage her confidence.", points: 2, route: "Friendship" }])],
    10: [q("She asks what you think of her", [{ text: "Romance: thank her warmly.", points: 3, route: "Romance" }, { text: "Friendship: encourage her and say you believe in her.", points: 2, route: "Friendship" }])],
  }, phoneCalls: [
    { date: "P3R phone invitation", cue: "Chihiro asks about a planned outing", answers: [{ text: "Choose the encouraging response.", points: 3 }] },
  ] }),

  "p3-maya": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Hermit", unlock: "Available on Sundays and holidays through the computer in your room.", source: "https://www.rpgsite.net/guide/15323-persona-3-reload-maya-hermit-social-link-choices-guide", ranks: {
    2: [q("She asks if you remember her", [{ text: "Say of course.", points: 3 }]), q("Playing online on a sunny day", [{ text: "Say sunshine is overrated.", points: 1 }])],
    3: [q("She jokes about being drunk", [{ text: "React with surprise.", points: 1 }]), q("She has lost motivation at work", [{ text: "Ask whether she dislikes her job.", points: 3 }])],
    4: [q("Her wedding plans", [{ text: "Respond positively to the wedding idea.", points: 3 }])],
    5: [q("An acronym", [{ text: "Make a light joke about the acronym.", points: 1 }]), q("Guessing her profession", [{ text: "Guess that she is a teacher.", points: 1 }])],
    6: [q("She describes a man who upset her", [{ text: "Ask who the man is.", points: 3 }])],
    7: [q("Her preference for younger women", [{ text: "Agree with her preference.", points: 3 }]), q("A strange bra comment", [{ text: "Respond with a light reaction.", points: 1 }])],
    8: [q("She wants to reveal something", [{ text: "Ask her to hurry and tell you.", points: 3 }]), q("She describes someone", [{ text: "Ask what he is like.", points: 1 }])],
    9: [q("Her favorite game is being cancelled", [{ text: "React with disbelief.", points: 1 }]), q("Her plan", [{ text: "Ask what she is planning.", points: 1 }])],
    10: [q("She considers leaving the game", [{ text: "Tell her you will miss her.", points: 3 }])],
  } }),

  "p3-keisuke": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Fortune", unlock: "Join the Art Club from June 17.", source: "https://www.rpgsite.net/guide/15387-persona-3-reload-keisuke-hiraga-fortune-social-link-choices-unlock-guide", noBonusRanks: [2], ranks: {
    2: [],
    3: [q("He says his painting talent was luck", [{ text: "Tell him he has real talent.", points: 3 }])],
    4: [q("His art-club future", [{ text: "Ask whether he intends to leave.", points: 1 }]), q("What he will do next", [{ text: "Ask what he plans to do.", points: 1 }])],
    5: [q("Telling his father", [{ text: "Encourage him to tell his father.", points: 3 }])],
    6: [q("He says the choice is his now", [{ text: "Tell him the decision belongs to him.", points: 3 }])],
    7: [q("He asks about becoming a doctor", [{ text: "Ask whether that is his dream.", points: 3 }])],
    8: [q("He fears losing his memory", [{ text: "Reassure him that you will remember him.", points: 3 }])],
    9: [q("He wants to avoid going home", [{ text: "Tell him not to go alone / not to run away.", points: 3 }])],
    10: [q("He gives you a final gift", [{ text: "Tell him not to rely on you so much.", points: 1 }, { text: "Tell him he is not arrogant.", points: 3 }])],
  }, phoneCalls: [{ date: "August 5", cue: "He talks about his decision", answers: [{ text: "Choose either supportive reply.", points: 3 }] }] }),

  "p3-yuko": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Strength", unlock: "Invite her to walk home after Kazushi's first hangout, then invite her again.", source: "https://www.rpgsite.net/guide/15342-persona-3-reload-yuko-nishiwaki-strength-social-link-choices-unlock-guide", ranks: {
    2: [q("She explains a problem", [{ text: "Ask what happened.", points: 3 }]), q("She doubts herself", [{ text: "Tell her it is not her fault.", points: 1 }]), q("She says something obvious", [{ text: "Agree with her.", points: 3 }])],
    3: [q("She apologizes for something", [{ text: "Tell her not to worry.", points: 1 }, { text: "Say you do not mind.", points: 1 }])],
    4: [q("She asks for support", [{ text: "Tell her you are happy to help.", points: 1 }])],
    5: [q("A teaching moment", [{ text: "Praise her teaching ability.", points: 2 }, { text: "Say you are impressed.", points: 1 }]), q("Her usual routine", [{ text: "Tell her she does not need to change.", points: 1 }, { text: "Say you trust her.", points: 1 }])],
    6: [q("She asks what advice to give", [{ text: "Offer either reassuring answer.", points: 1 }]), q("A difference in age", [{ text: "Say you believe in them.", points: 1 }])],
    7: [q("She is relieved", [{ text: "Ask whether she feels relieved.", points: 1 }]), q("A party", [{ text: "Respond enthusiastically.", points: 3 }])],
    8: [q("She asks about a boy or girl", [{ text: "Answer honestly.", points: 1 }])],
    9: [q("Guessing someone's future occupation", [{ text: "Guess the instructor role.", points: 3 }, { text: "Guess an athlete.", points: 1 }, { text: "Guess a nursery-school teacher.", points: 1 }]), q("Romance branch", [{ text: "Choose the romantic answer or the friend answer.", points: null, route: "Romance / Friendship" }])],
    10: [q("Final reassurance", [{ text: "Reassure her about her future.", points: 3, route: "Romance" }, { text: "Encourage her future plans as a friend.", points: 2, route: "Friendship" }])],
  } }),

  "p3-maiko": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Hanged Man", unlock: "Give her a Mad Bull and Weird Takoyaki; rescue her from Tartarus by November 3 after she becomes lost.", source: "https://www.rpgsite.net/guide/15325-persona-3-reload-maiko-oohashi-hanged-man-social-link-choices-guide", ranks: {
    2: [q("She asks to go eat", [{ text: "Agree to go with her.", points: 3 }])],
    3: [q("Her parents remember something", [{ text: "Say you are happy for her.", points: 3 }, { text: "Tell her nobody could forget her.", points: 3 }])],
    4: [q("She realizes her parents still care", [{ text: "Say that is great news.", points: 3 }, { text: "Reassure her that they care about her.", points: 3 }])],
    5: [q("She feels unwanted", [{ text: "Say that the situation is awful.", points: 3 }, { text: "Reassure her that it is not true.", points: 1 }])],
    6: [q("She needs to calm down", [{ text: "Tell her to calm down.", points: 1 }]), q("She is worried about her health card", [{ text: "Tell her she does not need it.", points: 3 }])],
    7: [],
    8: [q("Choosing a meal", [{ text: "Pick hamburgers.", points: 1 }]), q("She asks whether she did well", [{ text: "Tell her she did well.", points: 3 }]), q("She asks you to choose", [{ text: "Encourage her to choose her father.", points: 3 }])],
    9: [q("She asks if you will remain friends", [{ text: "Promise you will be friends forever.", points: 3 }])],
    10: [q("She asks whether she will have a family", [{ text: "Tell her she probably will.", points: 3 }]), q("She asks whether you can be parents together", [{ text: "Agree warmly.", points: 3 }])],
  }, noBonusRanks: [7] }),

  "p3-tanaka": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Devil", unlock: "Charm 4 and Courage 4; pay Tanaka 20,000 yen, then 10,000 yen, then make the final payment.", source: "https://www.rpgsite.net/guide/15388-persona-3-reload-tanaka-devil-social-link-choices-unlock-guide", ranks: {
    2: [q("A placebo product", [{ text: "Repeat the product name.", points: 3 }, { text: "Stay silent.", points: 1 }]), q("A suspicious product", [{ text: "React with surprise.", points: 1 }, { text: "Ask whether it is legal.", points: 1 }])],
    3: [q("His stock interest", [{ text: "Show interest in the stock market.", points: 3 }])],
    4: [q("A fantasy about beachwear", [{ text: "Admit you have wondered about it.", points: 3 }])],
    5: [q("A person's face", [{ text: "Ask whose face he means.", points: 1 }]), q("Financial losses", [{ text: "Make a money-focused remark.", points: 1 }])],
    6: [q("A school reunion", [{ text: "Say it sounds fun.", points: 3 }])],
    7: [q("His appearance has changed", [{ text: "Say you noticed the change.", points: 3 }]), q("Choosing which product a supermarket would stock", [{ text: "Pick the organic product.", points: 3 }])],
    8: [q("He asks why someone thanked him", [{ text: "Say they must have been grateful.", points: 3 }]), q("He worries you misheard", [{ text: "Tell him you heard him correctly.", points: 1 }])],
    9: [q("A donation", [{ text: "Suggest making a donation.", points: 3 }])],
    10: [],
  }, noBonusRanks: [10] }),

  "p3-bebe": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Temperance", unlock: "Academics 2 and Bunkichi/Mitsuko Rank 3; translate the note outside Home Economics.", source: "https://www.rpgsite.net/guide/15376-persona-3-reload-bebe-temperance-social-link-choices-unlock-guide", ranks: {
    2: [q("He asks for help with a hobby", [{ text: "Offer to help him.", points: 1 }]), q("He praises your knowledge of Japan", [{ text: "Agree that Japan is wonderful.", points: 3 }])],
    3: [q("He thanks you", [{ text: "Accept his thanks.", points: 1 }]), q("He asks what to make", [{ text: "Suggest a kimono.", points: 3 }])],
    4: [q("He seems unwell", [{ text: "Ask whether he is all right.", points: 3 }])],
    5: [q("He asks to eat together", [{ text: "Agree.", points: 1 }]), q("He may have to leave Japan", [{ text: "Tell him to stay in Japan.", points: 1 }])],
    6: [q("He invites you to an outing", [{ text: "Agree to go.", points: 1 }]), q("He wants to stay in Japan", [{ text: "Tell him you have his back.", points: 3 }])],
    7: [q("His plan to show his uncle a kimono", [{ text: "Say it is a good idea.", points: 3 }])],
    8: [q("He believes his uncle will agree", [{ text: "Encourage him and say his uncle will understand.", points: 3 }])],
    9: [q("He finishes the kimono", [{ text: "Praise the finished work.", points: 3 }]), q("He remembers your time together", [{ text: "Say you will wait for him.", points: 3 }, { text: "Say you will pray for him.", points: 3 }])],
    10: [q("He asks how the final kimono turned out", [{ text: "Ask how it came out.", points: 3 }, { text: "Compliment the finished kimono.", points: 3 }]), q("He reflects on the time you spent together", [{ text: "Say you will wait for him.", points: 3 }, { text: "Wish him luck.", points: 3 }])],
  } }),

  "p3-mutatsu": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Tower", unlock: "Courage 4 and Strength Rank 4; order drinks: Margarita, Bloody Mary, Screwdriver, Oolong Tea.", source: "https://www.rpgsite.net/guide/15401-persona-3-reload-mutatsu-tower-social-link-choices-unlock-guide", ranks: {
    2: [q("He asks why you are there", [{ text: "Say it is none of his business.", points: 3 }]), q("He wants respect", [{ text: "Ask how he wants to be addressed.", points: 1 }])],
    3: [q("He asks why you are alone", [{ text: "Admit you do not have friends.", points: 3 }])],
    4: [q("He talks about shaving his head", [{ text: "Say the shaved look could be cool.", points: 3 }])],
    5: [q("He asks whether you have enough money", [{ text: "Say you have enough.", points: 1 }]), q("He asks about love or humor", [{ text: "Say no, money is not everything.", points: 3 }, { text: "Say yes.", points: 1 }])],
    6: [q("He feels unwell", [{ text: "Tell him he should go home.", points: 3 }]), q("He feels lonely", [{ text: "Ask whether he has coworkers.", points: 1 }])],
    7: [q("He wants to read sutras into a microphone", [{ text: "Tell him he probably should not.", points: 3 }])],
    8: [q("He mentions his father", [{ text: "Ask about his father.", points: 3 }]), q("He asks where you were", [{ text: "Say you were with a friend.", points: 1 }, { text: "Say it is none of his business.", points: 1 }]), q("He admits he drinks to avoid going home", [{ text: "Ask whether he is running away.", points: 1 }])],
    9: [q("He is overworking himself", [{ text: "Tell him to take a break.", points: 1 }, { text: "Say poor people have no leisure.", points: 1 }]), q("He worries about drinking", [{ text: "Tell him to hang in there.", points: 1 }, { text: "Ask whether it is time to retire.", points: 1 }]), q("He asks what you think", [{ text: "Ask what he means.", points: 1 }, { text: "Say you do not really care.", points: 1 }])],
    10: [q("He asks whether you would study sutras together", [{ text: "Agree to study together.", points: 3 }])],
  } }),

  "p3-mamoru": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Star", unlock: "Meet him at the summer sports competition; Courage 4 is also required.", source: "https://www.rpgsite.net/guide/15404-persona-3-reload-mamoru-hayase-star-social-link-choices-guide", ranks: {
    2: [q("He wants food for others", [{ text: "Ask whether he means his teammates.", points: 1 }, { text: "Ask who he means.", points: 1 }]), q("His small apartment", [{ text: "Say it sounds fun.", points: 1 }, { text: "Say it sounds difficult.", points: 1 }])],
    3: [q("He takes another bite", [{ text: "Ask what he is doing.", points: 1 }]), q("A scholarship", [{ text: "Say that would be amazing.", points: 1 }]), q("Helping his mother", [{ text: "Say you can see that.", points: 1 }])],
    4: [q("He seems to be overdoing it", [{ text: "Ask what is wrong.", points: 1 }])],
    5: [q("He is exhausted", [{ text: "Ask whether he is okay.", points: 1 }]), q("He is leaving", [{ text: "Say you will come back.", points: 1 }])],
    6: [q("He worries about his future", [{ text: "Reassure him that he can do it.", points: 3 }])],
    7: [q("He asks if you mind helping", [{ text: "Say you do not mind.", points: 1 }]), q("He describes the pressure he is under", [{ text: "Say it sounds rough.", points: 1 }, { text: "Tell him to stop and quit.", points: 1 }]), q("He considers giving up", [{ text: "Tell him not to give up.", points: 3 }])],
    8: [q("He talks about the result", [{ text: "Tell him to do it.", points: 3 }, { text: "Say it sure was something.", points: 1 }, { text: "Tell him not to sweat it.", points: 1 }])],
    9: [q("He shares his plans", [{ text: "Respond supportively to his plans.", points: 1 }])],
    10: [q("He is leaving town", [{ text: "Ask whether he is leaving today.", points: 3 }])],
  } }),

  "p3-nozomi": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Moon", unlock: "Charm 2; answer the three food questions correctly, then provide an Odd Morsel.", source: "https://www.rpgsite.net/guide/15377-persona-3-reload-nozomi-suemitsu-moon-social-link-choices-unlock-guide", ranks: {
    2: [q("He asks whether you will be his younger sibling", [{ text: "Agree.", points: 3 }])],
    3: [q("He asks you to identify him", [{ text: "Call him the Gourmet King.", points: 3 }])],
    4: [q("He feels unwell", [{ text: "Ask whether he is sick.", points: 3 }])],
    5: [q("He checks whether you agree", [{ text: "Agree with him.", points: 3 }])],
    6: [q("He suddenly feels ill", [{ text: "Ask whether he is sick.", points: 3 }])],
    7: [q("He asks if his revelation surprised you", [{ text: "Ask whether the world is ending.", points: 3 }])],
    8: [q("He doubts his worth", [{ text: "Tell him he is not a bad person.", points: 3 }])],
    9: [],
    10: [q("He asks what he means to you", [{ text: "Tell him he is irreplaceable.", points: 3 }])],
  }, noBonusRanks: [9] }),

  "p3-akinari": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Sun", unlock: "Maiko Rank 3; meet him after August 9; retrieve his fountain pen from Koromaru.", source: "https://www.rpgsite.net/guide/15343-persona-3-reload-akinari-kamiki-sun-social-link-choices-unlock-guide", ranks: {
    2: [q("He says you are different", [{ text: "Ask whether he really thinks so.", points: 1 }]), q("He questions the point of prolonging life", [{ text: "Acknowledge that he has a point.", points: 1 }])],
    3: [q("He wonders why this is happening to him", [{ text: "Say you cannot know the reason.", points: 1 }]), q("He talks too much", [{ text: "Tell him not to talk so much.", points: 1 }])],
    4: [q("He asks if you enjoy reading", [{ text: "Say you enjoy reading.", points: 3 }, { text: "Say you do not.", points: 1 }, { text: "Say it depends on the book.", points: 1 }]), q("Reading a book all the way through", [{ text: "Say you stop if you get bored.", points: 1 }])],
    5: [q("He is not looking after his health", [{ text: "Tell him to listen to his body.", points: 3 }])],
    6: [q("He tells the pink alligator story", [{ text: "Say the story idea sounds fine.", points: 3 }]), q("You comment on the story", [{ text: "Say it is interesting.", points: 3 }])],
    7: [q("He asks about the story", [{ text: "Praise the story.", points: 1 }, { text: "Say it sounds depressing.", points: 3 }])],
    8: [q("He has stopped writing", [{ text: "Ask him to wait.", points: 1 }, { text: "Ask why he stopped.", points: 1 }])],
    9: [q("The story is nearing completion", [{ text: "Ask whether he finished it.", points: 1 }])],
    10: [],
  }, noBonusRanks: [10] }),

  "p3-aigis": makeGuide({ game: "P3", route: "Male MC · Persona 3 Reload", arcana: "Aeon", unlock: "Begins automatically when speaking with Aigis on January 8.", source: "https://www.rpgsite.net/guide/15448-persona-3-reload-aigis-aeon-choices-guide", ranks: {
    2: [q("She asks if you like living here", [{ text: "Say you like it here.", points: 3 }])],
    3: [q("She doubts something", [{ text: "Tell her that is not true.", points: 1 }])],
    4: [q("Helping someone who is separated", [{ text: "Agree to help.", points: 3 }])],
    5: [q("She asks why someone thought you were a couple", [{ text: "Say he thought you were her boyfriend.", points: 3 }])],
    6: [q("She asks how he interpreted your relationship", [{ text: "Say he thought you were her boyfriend.", points: 3 }])],
    7: [],
    8: [q("She asks whether you have started yet", [{ text: "Say you are doing it now.", points: 3 }]), q("She asks why she matters to you", [{ text: "Choose the romantic response or the friendship response.", points: null, route: "Romance / Friendship flag" }])],
    9: [q("She asks whether she is right about the future", [{ text: "Agree with her.", points: 3 }]), q("She asks how you feel", [{ text: "Choose the romantic or friendship response.", points: null, route: "Romance / Friendship" }])],
    10: [],
  }, noBonusRanks: [7, 10] }),

  // ============================================================
  // PERSONA 3 PORTABLE — FEMALE PROTAGONIST / FEMC ROUTE
  // ============================================================
  "p3p-yukari": makeGuide({ game: "P3P", route: "FEMC · Shared S-Link (FEMC answers)", arcana: "Lovers", unlock: "Available from July 25; FEMC does not need max Charm to start.", source: "https://www.rpgsite.net/feature/13664-persona-3-portable-yukari-lovers-social-link-choices-guide", noBonusRanks: [1, 3, 5, 7], ranks: {
    2: [q("Yukari asks your favorite flower", [{ text: "Choose roses.", points: 3 }, { text: "Choose gerbera flowers.", points: 3 }])],
    3: [],
    4: [q("She apologizes", [{ text: "Ask whether she is all right.", points: 3 }])],
    5: [],
    6: [q("She worries that her words made you angry", [{ text: "Reassure her that you are not angry.", points: 3 }, { text: "Say you have already forgotten about it.", points: 2 }]), q("She wonders why the two of you are close", [{ text: "Say it is because you are friends.", points: 3 }])],
    7: [],
    8: [q("She asks you to choose a matching accessory", [{ text: "Choose a matching set.", points: 3 }, { text: "Tell her to leave the choice to you.", points: 2 }])],
    9: [q("She is thinking about finding a boyfriend", [{ text: "Reassure her that she will not have trouble finding one.", points: 3 }, { text: "Wish her good luck.", points: 2 }])],
    10: [q("She asks what kind of music you like", [{ text: "Choose classical music.", points: 3 }, { text: "Choose foreign music.", points: 3 }, { text: "Choose J-pop.", points: 3 }])],
  } }),

  "p3p-junpei": makeGuide({ game: "P3P", route: "FEMC Exclusive", arcana: "Magician", unlock: "Begins automatically through the story in late April; exclusive to FEMC.", source: "https://www.rpgsite.net/feature/13698-persona-3-portable-junpei-magician-social-link-choices-guide", noBonusRanks: [1, 10], ranks: {
    2: [q("Junpei is eager to enter", [{ text: "Encourage him to go in.", points: 3 }]), q("He says other guys envy him", [{ text: "Apologize sympathetically.", points: 3 }, { text: "Tell him to let them be jealous.", points: 2 }])],
    3: [q("He is embarrassed about where to hang out", [{ text: "Ask where guy friends usually go.", points: 2 }]), q("He talks about different coffee roasts", [{ text: "Say he knows a lot about coffee.", points: 3 }, { text: "Say he has good taste.", points: 2 }]), q("He asks what you ordered", [{ text: "Choose coffee.", points: 3 }, { text: "Choose hot cocoa.", points: 3 }]), q("He compares an idea to manga", [{ text: "Say you might give it a try.", points: 3 }])],
    4: [q("He asks what you want to eat", [{ text: "Choose ramen.", points: 2 }]), q("He talks about parents who are bad for their children", [{ text: "Disagree and defend the parents/children relationship.", points: 3 }])],
    5: [q("Junpei has brought you food", [{ text: "Thank him for the food.", points: 3 }])],
    6: [q("He offers to ask his friends for help", [{ text: "Thank him.", points: 3 }, { text: "Say you are counting on him.", points: 2 }])],
    7: [q("He teases you about getting out of shape", [{ text: "Tease him back.", points: 3 }, { text: "Tell him to shut it.", points: 3 }]), q("He wonders what kind of man he will become", [{ text: "Say he will be a great man.", points: 3 }, { text: "Say he will turn out okay.", points: 2 }]), q("He mutters about his strengths", [{ text: "Mention his terrible jokes.", points: 3 }, { text: "Mention his brown-nosing.", points: 3 }]), q("He asks whether you think about what you can do", [{ text: "Say of course.", points: 3 }, { text: "Say sometimes.", points: 3 }])],
    8: [q("He needs help with homework", [{ text: "Ask whether there was homework.", points: 3 }, { text: "Tell him to ask you anything.", points: 3 }]), q("He decides to overcome his fear of math", [{ text: "Tell him he is on fire.", points: 3 }]), q("He celebrates getting it right", [{ text: "Tell him well done.", points: 3 }, { text: "Say you are surprised he did it.", points: 3 }]), q("He reflects on friendship", [{ text: "Say you think you understand.", points: 3 }])],
    9: [q("He says there should not be any more embarrassing photos", [{ text: "Ask whether he got them back for you.", points: 3 }, { text: "Thank him.", points: 3 }]), q("He falls quiet", [{ text: "Say his name gently.", points: 3 }, { text: "Tell him that is not true.", points: 3 }])],
    10: [],
  }, phoneCalls: [
    { date: "April 29", cue: "He jokes that people would be shocked by how much you eat", answers: [{ text: "Ask whether he has a problem with it.", points: 3 }, { text: "Say you do not care.", points: 2 }] },
    { date: "May 5", cue: "He says he suddenly has money", answers: [{ text: "Ask whether he won the lottery.", points: 3 }, { text: "Ask whether he won at pachinko.", points: 2 }] },
    { date: "August 5", cue: "He asks whether he sounds like a shonen manga hero", answers: [{ text: "Say you think it is wonderful.", points: 3 }, { text: "Agree briefly.", points: 2 }] },
  ] }),

  "p3p-mitsuru": makeGuide({ game: "P3P", route: "FEMC · Shared S-Link (FEMC answers)", arcana: "Empress", unlock: "Available from November 21; requires Academics Rank 6 (Genius).", source: "https://www.rpgsite.net/feature/13665-persona-3-portable-mitsuru-empress-social-link-choices-guide", noBonusRanks: [1], ranks: {
    2: [q("Mitsuru seems nervous", [{ text: "Ask whether this is her first time.", points: 3 }])],
    3: [q("Mitsuru seems dejected", [{ text: "Suggest eating together.", points: 3 }]), q("She reflects on someone growing up", [{ text: "Ask whether that makes her happy.", points: 3 }]), q("She tries to explain an unfamiliar feeling", [{ text: "Ask whether it is love.", points: 2 }, { text: "Suggest that it may be anxiety.", points: 2 }]), q("She apologizes for rambling", [{ text: "Tell her you will forget about it.", points: 2 }])],
    4: [q("She thinks back on the school days", [{ text: "Tell her she seems troubled.", points: 3 }]), q("She asks what marriage means", [{ text: "Say it means being with your true love.", points: 3 }])],
    5: [q("She comments on the movie theater", [{ text: "Ask whether the movie was boring.", points: 3 }, { text: "Ask what it is usually like.", points: 3 }]), q("She mentions being suited to ride a motorcycle", [{ text: "Ask about the motorcycle.", points: 3 }]), q("Mitsuru seems happy", [{ text: "Ask whether you can ride with her someday.", points: 3 }])],
    6: [q("Mitsuru is looking at the bookshelf", [{ text: "Ask whether she is feeling unwell.", points: 3 }]), q("She refers to the best solution for everyone", [{ text: "Say this is the first you have heard of it.", points: 3 }]), q("She refuses to run from her destiny", [{ text: "Tell her she should reconsider.", points: 3 }])],
    7: [q("She asks what you think when you are together", [{ text: "Say you enjoy yourself.", points: 3 }])],
    8: [q("Mitsuru is trembling with anger", [{ text: "Challenge the person confronting her.", points: 3 }]), q("She is about to leave", [{ text: "Tell her to wait.", points: 3 }, { text: "Suggest that you run away together.", points: 3 }])],
    9: [q("She apologizes for what happened", [{ text: "Tell her she was cool.", points: 3 }])],
    10: [q("She looks forward to what comes next", [{ text: "Say you will do your best.", points: 3 }, { text: "Say you want to ride on the back of the motorcycle.", points: 3 }])],
  } }),

  "p3p-akihiko": makeGuide({ game: "P3P", route: "FEMC Exclusive", arcana: "Star", unlock: "After defeating the Priestess Shadow; requires Charm Rank 4. Exclusive to FEMC.", source: "https://www.rpgsite.net/feature/13719-persona-3-portable-akihiko-star-social-link-choices-guide", noBonusRanks: [1, 10], special: ["Akihiko is a FEMC romance option. At Rank 4, one response sets an early romance flag; at Rank 9, choose the romance or friendship branch carefully. Rejecting his romantic confession after leading him onto that route can break the link.", "Summer Festival: choosing to hold hands earns +3 affinity. The numbered-ball choice gives a festival item rather than affinity: pick immediately for a Kaleidoscope or stir first for a Jack Frost Doll."], ranks: {
    2: [q("He is drenched in sweat after training", [{ text: "Tell him not to catch a cold.", points: 2 }]), q("He challenges you about a gymnastics move", [{ text: "Say you can do it.", points: 3 }, { text: "Tease that he cannot do it either.", points: 3 }])],
    3: [q("The two of you are drawing attention", [{ text: "Agree to leave together.", points: 3 }]), q("He asks how the outing was", [{ text: "Say it was great.", points: 3 }])],
    4: [q("He says he will correct a rumor", [{ text: "Say it is all right.", points: 3, route: "Friendship / affinity" }, { text: "Tell him not to get the wrong idea.", points: 0, route: "Sets romance flag" }]), q("He offers to correct the rumor", [{ text: "Tell him to please do so.", points: 3 }])],
    5: [q("He reacts to an awkward incident", [{ text: "Ask whether he disliked it.", points: 3 }]), q("He apologizes for what happened", [{ text: "Tell him it was not his fault.", points: 3 }])],
    6: [q("He watches a child", [{ text: "Say the child is just a child.", points: 3 }]), q("He asks whether he seems strange", [{ text: "Tell him he is charming.", points: 3, route: "Romance flag" }])],
    7: [q("He admits he gets nervous", [{ text: "Ask whether you seem unreliable.", points: 3 }]), q("He sighs", [{ text: "Ask what is the matter.", points: 3 }, { text: "Ask whether he should still be the leader.", points: 3 }])],
    8: [q("He thanks you for coming out with him", [{ text: "Say you are happy to be with him.", points: 3 }]), q("His lips tremble as he speaks", [{ text: "Tell him that is not true.", points: 3 }])],
    9: [q("He asks whether you come to this place often", [{ text: "Say you do.", points: 3 }]), q("He reflects on an unusual feeling", [{ text: "Romance: tell him he is in love.", points: null, route: "Romance" }, { text: "Friendship: say that is just how things are.", points: null, route: "Friendship" }]), q("On the romance route, he asks you to be his girlfriend", [{ text: "Accept.", points: null, route: "Romance · continue" }, { text: "Decline after the romance flag.", points: null, route: "Breaks the Social Link" }])],
    10: [],
  }, phoneCalls: [
    { date: "September 27", cue: "He asks whether you want to go swimming when the pool opens", answers: [{ text: "Say you are looking forward to it.", points: 3 }] },
    { date: "October 25", cue: "He asks how to improve cup ramen", answers: [{ text: "Suggest putting an egg in it.", points: 3 }] },
    { date: "January 5", cue: "He asks how to get someone to stop bothering him", answers: [{ text: "Say you have a girlfriend.", points: 3 }] },
  ] }),

  "p3p-fuuka": makeGuide({ game: "P3P", route: "FEMC · Shared S-Link (FEMC answers)", arcana: "Priestess", unlock: "Available from mid-June; requires Courage Rank 2. FEMC's link becomes a close friendship rather than the Male MC romance route.", source: "https://www.rpgsite.net/feature/13680-persona-3-portable-fuuka-priestess-social-link-choices-guide", noBonusRanks: [1, 8], ranks: {
    2: [q("Fuuka is quietly talking to herself", [{ text: "Ask whether she needs any help.", points: 3 }])],
    3: [q("She says you can relax too", [{ text: "Suggest doing your best together.", points: 3 }]), q("She worries that she seems strange", [{ text: "Tell her she does not.", points: 3 }, { text: "Say you are impressed.", points: 3 }]), q("She compares herself to the leader", [{ text: "Tell her that is not true.", points: 3 }, { text: "Say there is always next time.", points: 3 }])],
    4: [q("She wishes she had something she was good at", [{ text: "Tell her she is good with machines.", points: 3 }]), q("She wants to find a role of her own", [{ text: "Wish her luck.", points: 3 }, { text: "Offer to help her find it.", points: 3 }])],
    5: [q("She asks whether she can make something difficult", [{ text: "Suggest making it together.", points: 3 }]), q("She talks about her efforts", [{ text: "Tell her she did her best too.", points: 3 }])],
    6: [q("She asks how it turned out", [{ text: "Tell her she really did her best.", points: 3 }])],
    7: [q("She says she is hopeless at everything", [{ text: "Encourage her to try harder next time.", points: 3 }]), q("She worries food has been wasted", [{ text: "Say it is still edible.", points: 3 }, { text: "Joke that it has become rice porridge.", points: 3 }])],
    8: [],
    9: [q("She asks how her rice balls taste", [{ text: "Say they are really delicious.", points: 3 }, { text: "Say she has mastered rice balls.", points: 3 }])],
    10: [q("She asks what to write for you", [{ text: "Ask what she should write.", points: 3 }, { text: "Point out that it is not anyone's birthday.", points: 3 }]), q("She asks what message to write", [{ text: "Write congratulations.", points: 3 }, { text: "Say she did her best.", points: 3 }, { text: "Write SUCCESS.", points: 3 }, { text: "Write friends forever.", points: 3 }]), q("You admire the technology she used", [{ text: "Say it is amazing.", points: 3 }, { text: "Promise to take good care of it.", points: 3 }])],
  }, phoneCalls: [
    { date: "May 13", cue: "She wonders what a group member meant about her cooking", answers: [{ text: "Tell her she is very talented.", points: 3 }, { text: "Call her a top-ranked chef.", points: 3 }] },
  ] }),

  "p3p-aigis": makeGuide({ game: "P3P", route: "FEMC · Shared S-Link (FEMC answers)", arcana: "Aeon", unlock: "Begins in January; available every day except Sunday. FEMC and Male MC share the link but use some different answers.", source: "https://www.rpgsite.net/feature/13707-persona-3-portable-aigis-aeon-social-link-choices-guide", noBonusRanks: [1, 7, 10], special: ["Aigis is a FEMC romance option. The P3P guide identifies the affinity-bearing responses; the friendship/romance outcome should be treated as a separate route decision."], ranks: {
    2: [q("Aigis asks whether you like the town", [{ text: "Say you like it.", points: 3 }])],
    3: [q("Aigis expresses self-doubt", [{ text: "Tell her that is not true.", points: 3 }])],
    4: [q("An elderly couple may suffer if they remain separated", [{ text: "Agree to help.", points: 3 }])],
    5: [q("Aigis reflects on what it means to live", [{ text: "Say she may be right.", points: 3 }])],
    6: [q("Aigis asks whether she did something wrong", [{ text: "Say he wanted to date her.", points: 3 }, { text: "Say she brushed him off.", points: 3 }, { text: "Clarify that she did not call him Joe.", points: 3 }, { text: "Tell her she did nothing wrong.", points: 3 }])],
    7: [],
    8: [q("Aigis asks whether you have done something yet", [{ text: "Say not yet.", points: 3 }, { text: "Say sometimes.", points: 3 }])],
    9: [q("She asks about January 31", [{ text: "Agree with her / acknowledge the date.", points: 3 }])],
    10: [],
  } }),

  "p3p-koromaru": makeGuide({ game: "P3P", route: "FEMC Exclusive", arcana: "Strength", unlock: "Available from August 15 after Fuuka's link begins; bring dog food.", source: "https://www.rpgsite.net/feature/13683-persona-3-portable-koromaru-strength-social-link-choices-guide", ranks: {
    2: [q("Koromaru sits calmly beside you", [{ text: "Pet him / respond affectionately.", points: 3 }])],
    3: [q("He drops a ball", [{ text: "Pick up the ball.", points: 3 }]), q("He responds to praise", [{ text: "Praise him and invite another round.", points: 3 }])],
    4: [q("He waits for you", [{ text: "Ask whether he can do it.", points: 3 }])],
    5: [q("Koromaru is sitting patiently", [{ text: "Reassure him that you are with him.", points: 3 }]), q("Dogs howl back", [{ text: "Ask whether he is saying hello to the priest.", points: 3 }])],
    6: [q("He watches someone leave", [{ text: "Tell him everything is all right now.", points: 3 }])],
    7: [q("He is happy to find someone", [{ text: "Say you are glad his owner was found.", points: 3 }])],
    8: [q("Remembering how you cared for him", [{ text: "Say you brushed him.", points: 3 }]), q("Where to brush him", [{ text: "Choose his back.", points: 3 }])],
    9: [q("How Koromaru sees the group", [{ text: "Say he sees you as friends.", points: 3 }, { text: "Say you are not replacements.", points: 2 }])],
    10: [],
  }, noBonusRanks: [10] }),

  "p3p-ken": makeGuide({ game: "P3P", route: "FEMC Exclusive", arcana: "Justice", unlock: "Requires Courage Rank 6 (Badass); available from September 1. FEMC-only link.", source: "https://www.rpgsite.net/feature/13674-persona-3-portable-ken-justice-social-link-choices-guide", noBonusRanks: [1], special: ["Ken's link branches into friendship and romance. The guide keeps both routes visible so players can avoid or pursue the romance intentionally."], ranks: {
    2: [q("He avoids the vegetables", [{ text: "Tell him not to be a picky eater.", points: 3 }]), q("You change the subject", [{ text: "Ask whether he watches TV.", points: 3 }, { text: "Ask what is popular at school.", points: 3 }]), q("He asks about television shows", [{ text: "Say you like action shows too.", points: 3 }])],
    3: [q("He says the rice was cooked early", [{ text: "Ask whether he wants to come earlier next time.", points: 3 }]), q("He asks about a cooking ingredient", [{ text: "Guess honey.", points: 3 }]), q("He comments on your reading", [{ text: "Say you cannot stop reading them.", points: 3 }])],
    4: [q("He asks whether eating well matters", [{ text: "Say it is true.", points: 3 }, { text: "Say he will grow out rather than up.", points: 3 }]), q("He asks whether you like someone like Akihiko", [{ text: "Say no, not at all.", points: 3 }])],
    5: [q("He hesitates to share a story", [{ text: "Say you actually want to hear more.", points: 3 }, { text: "Say it is totally fine.", points: 2 }]), q("He threw away his manga", [{ text: "Offer to buy him a different series.", points: 3 }]), q("He dislikes something about himself", [{ text: "Tell him he is okay as he is.", points: 3 }]), q("He worries his cooking tastes bad", [{ text: "Tell him it is not true.", points: 3 }, { text: "Say it was always terrible.", points: 3 }])],
    6: [q("He asks what you wrote", [{ text: "Ask what he ended up writing.", points: 3 }, { text: "Ask whether he wrote anything.", points: 3 }]), q("Ken looks ready to cry", [{ text: "Say that is just how you are.", points: 3 }]), q("Ken falls silent", [{ text: "Tell him you are with him.", points: 3 }])],
    7: [q("Ken asks about your relationship status", [{ text: "Friendship: say you have someone / do not care about that.", points: null, route: "Friendship" }, { text: "Romance: say unfortunately you do not have someone.", points: null, route: "Romance flag" }]), q("He asks whether you like anyone", [{ text: "Friendship: say nobody or keep it secret.", points: null, route: "Friendship" }, { text: "Romance: say he is right in front of you.", points: null, route: "Romance flag" }]), q("He asks whether his feelings would bother you", [{ text: "Friendship: say you think they would.", points: null, route: "Friendship" }, { text: "Romance: say not at all.", points: null, route: "Romance flag" }])],
    8: [q("He asks you to be honest about your feelings", [{ text: "Friendship: say he is a special friend.", points: null, route: "Friendship" }, { text: "Romance: say it is because you like him.", points: null, route: "Romance" }]), q("He thinks you are teasing him", [{ text: "Friendship: say you are not teasing.", points: null, route: "Friendship" }, { text: "Romance: insist you are not lying.", points: null, route: "Romance" }]), q("Ken trips", [{ text: "Romance: ask whether he wants to hold hands.", points: 3, route: "Romance" }])],
    9: [q("Friendship route: he says becoming an adult depends on who he becomes", [{ text: "Tell him there is no rush.", points: 3, route: "Friendship" }]), q("Romance route: he apologizes", [{ text: "Say you did not mind at all.", points: 3, route: "Romance" }]), q("Romance route: he hangs his head", [{ text: "Tell him he is fine the way he is.", points: null, route: "Romance" }]), q("Romance route: he asks you to wait", [{ text: "Promise you will wait.", points: 3, route: "Romance" }, { text: "Say you look forward to it.", points: 2, route: "Romance" }])],
    10: [q("Friendship route: he gives you a key", [{ text: "Say you cannot accept it.", points: 3, route: "Friendship" }, { text: "Say you will hold on to it.", points: 3, route: "Friendship" }]), q("Romance route: he says he should not be staring", [{ text: "Ask whether something caught his eye.", points: 3, route: "Romance" }, { text: "Ask what you should do.", points: 3, route: "Romance" }]), q("He offers you the key", [{ text: "Say you cannot accept it.", points: 3, route: "Romance / Friendship" }, { text: "Say you will hold on to it.", points: 3, route: "Romance / Friendship" }])],
  }, phoneCalls: [
    { date: "January 6", cue: "He regrets eating too quickly", answers: [{ text: "Offer to make it for him again.", points: 3 }, { text: "Ask whether he savored it.", points: 2 }] },
    { date: "January 11", cue: "He talks about Featherman R", answers: [{ text: "Ask whether he really likes the series.", points: 3 }, { text: "Ask whether you can borrow it.", points: 3 }] },
  ] }),

  "p3p-shinjiro": makeGuide({ game: "P3P", route: "FEMC Exclusive", arcana: "Moon", unlock: "FEMC-only link; must be completed before October 4 to see all of its story consequences.", source: "https://www.rpgsite.net/feature/13721-persona-3-portable-shinjiro-moon-social-link-choices-unlock-guide", ranks: {
    2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [], 9: [], 10: [],
  }, noBonusRanks: [1,2,3,4,5,6,7,8,9,10], special: ["Ranks 1–9 advance after each hangout; answer choices do not change the link's progression. Complete the link before October 4 for its story consequence."] }),

  "p3p-rio": makeGuide({ game: "P3P", route: "FEMC Exclusive", arcana: "Chariot", unlock: "Join the Tennis or Volleyball club; the link is FEMC-only.", source: "https://www.rpgsite.net/feature/13692-persona-3-portable-rio-chariot-social-link-choices-guide", ranks: {
    2: [q("She says she will be fine alone", [{ text: "Say you cannot leave her alone.", points: 3 }, { text: "Offer to spot her while she exercises.", points: 3 }])],
    3: [q("She wants to be left alone", [{ text: "Tell her that is not happening.", points: 3 }])],
    4: [q("She has been spending time with a friend", [{ text: "Say they seem to get along.", points: 3 }, { text: "Ask whether she is being too nice.", points: 3 }]), q("Rumors about her", [{ text: "Tell her not to let rumors get to her.", points: 3 }]), q("She asks if you like anyone", [{ text: "Say no.", points: 3 }])],
    5: [],
    6: [q("She struggles to hold back tears", [{ text: "Comfort her.", points: 3 }, { text: "Hug her.", points: 3 }, { text: "Try to cheer her up.", points: 3 }])],
    7: [q("She doubts she can do it", [{ text: "Tell her she can do it.", points: 3 }, { text: "Say her words can change things.", points: 3 }]), q("She asks who it is", [{ text: "Say you have no idea.", points: 3 }]), q("She suggests practicing", [{ text: "Agree.", points: 3 }, { text: "Ask if she is sure she is okay.", points: 3 }])],
    8: [q("She is unsure what decision to make", [{ text: "Say it is her decision.", points: 3 }, { text: "Tell her you will support her either way.", points: 3 }]), q("She is going to tell him", [{ text: "Encourage her to do it.", points: 3 }, { text: "Tell her it will work out.", points: 3 }])],
    9: [q("She compliments your leadership", [{ text: "Thank her.", points: 3 }])],
    10: [],
  }, noBonusRanks: [5,10], phoneCalls: [
    { date: "May 24", cue: "She asks if you worry about being seen", answers: [{ text: "Say that you sometimes do.", points: 3 }] },
    { date: "June 7", cue: "She says someone should confess their feelings", answers: [{ text: "Agree with her point.", points: 3 }] },
  ] }),

  "p3p-saori": makeGuide({ game: "P3P", route: "FEMC Exclusive", arcana: "Hermit", unlock: "Join either the Library Committee or Health Committee; FEMC-only link.", source: "https://www.rpgsite.net/feature/13705-persona-3-portable-saori-hermit-social-link-choices-guide", noBonusRanks: [1], ranks: {
    2: [q("She asks you to help put books away", [{ text: "Of course.", points: 3 }]), q("She says she sees you having fun in the hall", [{ text: "Tell her she should have come to talk.", points: 3 }])],
    3: [q("She says the day was difficult", [{ text: "Suggest staying a little longer.", points: 3 }]), q("She describes a classmate's behavior", [{ text: "Ask whether she will confront the classmate.", points: 3 }, { text: "Say the classmate is treating her terribly.", points: 2 }])],
    4: [q("She describes being treated poorly", [{ text: "Tell her she is being a doormat.", points: 3 }, { text: "Encourage her to stand up for herself.", points: 2 }]), q("She asks whether her outlook is wrong", [{ text: "Say you understand.", points: 3 }, { text: "Ask how she enjoys that situation.", points: 2 }])],
    5: [q("She apologizes for what you saw", [{ text: "Say you do not mind at all.", points: 3 }])],
    6: [q("She wonders whether her behavior drove people away", [{ text: "Ask what she did.", points: 3 }]), q("She worries that rumors will spread", [{ text: "Tell her to let people talk.", points: 3 }])],
    7: [q("She worries you will lose your reputation", [{ text: "Tell her not to worry about it.", points: 3 }])],
    8: [q("Saori hangs her head", [{ text: "Tell her not to let it get to her.", points: 3 }, { text: "Encourage her to stay strong.", points: 2 }, { text: "Ask whether she is all right.", points: 2 }]), q("She does not want to involve you", [{ text: "Say you do not mind being involved.", points: 3 }])],
    9: [q("She says she does not care how others see her, but wants you to know the truth", [{ text: "Say you believe her.", points: 3 }]), q("She is deciding how to stand up for herself", [{ text: "Say you would punch them.", points: 3 }, { text: "Say you would shut them up.", points: 2 }])],
    10: [q("She wants to start over and stand on her own", [{ text: "Tell her she can do it.", points: 3 }, { text: "Say you will be lonely without her.", points: 3 }])],
  } }),

  "p3p-ryoji": makeGuide({ game: "P3P", route: "FEMC Exclusive", arcana: "Fortune", unlock: "Begins automatically November 9; highly missable—accept his invitations to continue.", source: "https://www.rpgsite.net/feature/13716-persona-3-portable-ryoji-fortune-social-link-choices-guide", special: ["Ryoji is one of the Female Protagonist's romance options. His link is highly missable and the year-end story decision affects the ending."], ranks: {
    2: [], 3: [], 4: [], 5: [], 6: [], 7: [], 8: [], 9: [], 10: [],
  }, noBonusRanks: [1,2,3,4,5,6,7,8,9,10], special: ["The link ranks up automatically on its scheduled hangouts. Dialogue responses do not affect affinity. Accept each invitation (including the November 29 meeting) or the link can freeze.", "At the final December 31 story decision, choose carefully: one answer leads toward the True Ending and the other to the Bad Ending. The game choice, not rank dialogue, determines the outcome."] }),

  "p3p-hidetoshi": makeGuide({ game: "P3P", route: "FEMC · Shared S-Link (FEMC answers)", arcana: "Emperor", unlock: "Begins automatically in early May when you join the Student Council.", source: "https://www.rpgsite.net/feature/13694-persona-3-portable-hidetoshi-emperor-social-link-choices-guide", noBonusRanks: [1], special: ["Hidetoshi has a post-rank-10 confession scene for FEMC, but the guide does not treat it as a standard romance route."], ranks: {
    2: [q("Students want to abolish the school uniform", [{ text: "Call the proposal pointless.", points: 3 }])],
    3: [q("A student glares at Hidetoshi", [{ text: "Tell them they should not fight.", points: 3 }, { text: "Ask whether something happened.", points: 2 }])],
    4: [q("Hidetoshi looks as though he wants to say something", [{ text: "Comment that he has been working hard.", points: null }])],
    5: [q("He asks whether you saw what happened", [{ text: "Say the other students were mean.", points: 3 }])],
    6: [q("He says the meeting has ended and you can leave", [{ text: "Say you will stay longer.", points: 3 }, { text: "Offer to help out too.", points: 3 }])],
    7: [q("He refers to the smoker's punishment", [{ text: "Say the punishment should be strict.", points: 3 }])],
    8: [q("Hidetoshi looks uncomfortable", [{ text: "Say you are not the culprit.", points: 3 }])],
    9: [q("He blames himself for abusing rules and power", [{ text: "Tell him not to blame himself.", points: 3 }])],
    10: [q("He asks how his speech went", [{ text: "Say people were praising him.", points: 3 }]), q("He gives you a keepsake", [{ text: "Thank him.", points: 3 }, { text: "Say you will treasure it.", points: 3 }])],
  } }),

  "p3p-bunkichi-mitsuko": makeGuide({ game: "P3P", route: "FEMC · Shared S-Link (FEMC answers)", arcana: "Hierophant", unlock: "Meet the couple at Bookworms and retrieve the Persimmon Leaf from the school courtyard.", source: "https://www.rpgsite.net/feature/13696-persona-3-portable-bunkichi-mitsuko-hierophant-social-link-choices-unlock-guide", ranks: {
    2: [q("They ask your name", [{ text: "Introduce yourself as a Gekkoukan student.", points: 3 }]), q("They offer you something to eat", [{ text: "Thank them.", points: 3 }]), q("They apologize for their son", [{ text: "Tell them it is okay.", points: 3 }])],
    3: [q("They cannot find an item", [{ text: "Ask what they are looking for.", points: 3 }]), q("They say the wallet is missing", [{ text: "Hope they find it.", points: 3 }, { text: "Offer to help look for it.", points: 3 }])],
    4: [q("Mitsuko has gone to the school", [{ text: "Run after her.", points: 3 }, { text: "Wait here.", points: 3 }])],
    5: [q("Bunkichi apologizes about the persimmon tree", [{ text: "Say it is what he believes in.", points: 3 }]), q("They are upset about the tree being cut down", [{ text: "Encourage them to cheer up.", points: 2 }, { text: "Tell them not to worry.", points: 2 }])],
    6: [q("Mitsuko is upset during the argument", [{ text: "Ask them to stop fighting.", points: 3 }])],
    7: [q("Mitsuko is crying", [{ text: "Ask what is wrong.", points: 3 }, { text: "Address Bunkichi gently.", points: 3 }]), q("The persimmon tree is a memorial", [{ text: "Say you are relieved to hear that.", points: 3 }]), q("Kotone is asked whether she called everyone", [{ text: "Say no.", points: 2 }, { text: "Admit she can say that.", points: 2 }, { text: "Say you have no idea what they mean.", points: 2 }])],
    8: [q("They ask who signed the petition", [{ text: "Guess it was a petitioner.", points: 3 }, { text: "Guess it was a fan of Bunkichi.", points: 3 }]), q("They want to tell their son the good news", [{ text: "Encourage them to go.", points: 3 }])],
    9: [q("Bunkichi worries that his vocabulary is fading", [{ text: "Ask what the writing is for.", points: 3 }, { text: "Ask why he is writing it.", points: 3 }])],
    10: [q("Bunkichi says he told them to cut the persimmon tree down", [{ text: "Ask why.", points: 3 }])],
  } }),

  "p3p-maiko": makeGuide({ game: "P3P", route: "FEMC · Shared S-Link (FEMC answers)", arcana: "Hanged Man", unlock: "Bring Mad Bull and Weird Takoyaki to Naganaki Shrine; earliest start is May 6.", source: "https://www.rpgsite.net/feature/13679-persona-3-portable-maiko-hanged-man-social-link-choices-guide", noBonusRanks: [7], ranks: {
    2: [q("Maiko wonders whether her father will come home for her birthday", [{ text: "Reassure her that he will be there.", points: 3 }])],
    3: [q("Her parents remembered something important", [{ text: "Tell her that is good news.", points: 3 }, { text: "Say of course they love her.", points: 3 }])],
    4: [q("She feels unwanted", [{ text: "Say that is mean.", points: 3 }, { text: "Tell her it is not true.", points: 3 }])],
    5: [q("She decides to run away from home", [{ text: "Tell her to calm down.", points: 3 }]), q("She asks about her health insurance card", [{ text: "Tell her that is good enough.", points: 3 }])],
    6: [q("She decides to run away from home", [{ text: "Calmly tell her to settle down.", points: 3 }]), q("She asks what she needs for the trip", [{ text: "Say that should be enough.", points: 3 }])],
    8: [q("She asks what she should eat", [{ text: "Suggest hamburgers.", points: 3 }]), q("She asks whether she did well", [{ text: "Tell her she was a good girl.", points: 3 }]), q("She asks you to choose", [{ text: "Choose her dad.", points: 3 }])],
    9: [q("She asks whether you will stay friends", [{ text: "Say you will be friends forever.", points: 3 }, { text: "Say you will be sisters forever.", points: 3 }])],
    10: [q("Maiko says 'forever and ever'", [{ text: "Tell her you will not forget.", points: 3 }])],
  } }),

  "p3p-bebe": makeGuide({ game: "P3P", route: "FEMC · Shared S-Link (FEMC answers)", arcana: "Temperance", unlock: "Requires Academics 2 and Bunkichi/Mitsuko Rank 3; translate the note outside Home Economics.", source: "https://www.rpgsite.net/feature/13708-persona-3-portable-bebe-temperance-social-link-choices-unlock-guide", ranks: {
    2: [q("Bebe asks you to show him around", [{ text: "Say you have nothing to show him.", points: 3 }, { text: "Agree to teach him.", points: 2 }]), q("He praises Japanese culture", [{ text: "Agree that Japan is wonderful.", points: 3 }])],
    3: [q("He praises how much you have improved", [{ text: "Thank him.", points: 3 }]), q("He asks what to make", [{ text: "Suggest a kimono.", points: 3 }])],
    4: [q("Bebe is quieter than usual", [{ text: "Tell him he looks down.", points: 3 }])],
    5: [q("He asks whether you want to eat somewhere", [{ text: "Agree.", points: 3 }]), q("He worries his uncle may not let him return", [{ text: "Tell him to stay here.", points: 3 }])],
    6: [q("The sewing machine will not work", [{ text: "Suggest that he rest.", points: 3 }]), q("He proposes an outing", [{ text: "Say that is a great idea.", points: 3 }]), q("He insists on staying in Japan", [{ text: "Tell him you are behind him.", points: 3 }])],
    7: [q("He plans to show his uncle a kimono", [{ text: "Say it is a nice idea.", points: 3 }])],
    8: [q("He believes his uncle will appreciate the kimono", [{ text: "Say his uncle will agree.", points: 3 }])],
    9: [q("He finishes the kimono", [{ text: "Say he did it.", points: 3 }, { text: "Tell him he worked hard.", points: 3 }]), q("He reflects on your time together", [{ text: "Say you will wait for him.", points: 3 }, { text: "Say you will pray for him.", points: 3 }])],
    10: [q("He asks about the finished kimono", [{ text: "Tell him he did it.", points: 3 }, { text: "Tell him he worked hard.", points: 3 }]), q("He talks about the memories you made", [{ text: "Say you will be waiting.", points: 3 }, { text: "Say you will pray for him.", points: 3 }])],
  } }),

  "p3p-tanaka": makeGuide({ game: "P3P", route: "FEMC · Shared S-Link (FEMC answers)", arcana: "Devil", unlock: "Requires Charm 4 and completing the payment sequence; FEMC response wording differs from Male MC.", source: "https://www.rpgsite.net/feature/13706-persona-3-portable-tanaka-devil-social-link-choices-unlock-guide", noBonusRanks: [10], ranks: {
    2: [q("Tanaka stresses the name of a placebo product", [{ text: "Repeat the product name enthusiastically.", points: 3 }, { text: "Stay silent.", points: 2 }]), q("He describes a unique product", [{ text: "React with surprise.", points: 3 }, { text: "Ask whether it is legal.", points: 3 }])],
    3: [q("He asks whether you are interested in stock trading", [{ text: "Say you are interested.", points: 3 }])],
    4: [q("He asks about an imaginary see-through swimsuit", [{ text: "Admit you have wondered about it.", points: 3 }])],
    5: [q("He is distracted thinking about someone's face", [{ text: "Ask who he is thinking about.", points: 3 }]), q("He complains about something being expensive", [{ text: "Say it is all about money.", points: 3 }])],
    6: [q("He mentions an alumni reunion", [{ text: "Say it sounds like fun.", points: 3 }])],
    7: [q("He asks whether you notice a change", [{ text: "Say you kind of noticed.", points: 3 }]), q("He asks which product a supermarket would stock", [{ text: "Choose the organic one.", points: 3 }, { text: "Choose the better-looking one.", points: 2 }])],
    8: [q("Someone thanked him", [{ text: "Say that is good for him.", points: 3 }])],
    9: [q("He talks about a woman who donates to charity", [{ text: "Ask whether he plans to donate.", points: 3 }, { text: "Ask whether he refused.", points: 3 }])],
    10: [],
  } }),

  "p3p-mutatsu": makeGuide({ game: "P3P", route: "FEMC · Shared S-Link (FEMC answers)", arcana: "Tower", unlock: "Complete the Club Escapade drink-order sequence and speak with Mutatsu.", source: "https://www.rpgsite.net/feature/13709-persona-3-portable-mutatsu-tower-social-link-choices-unlock-guide", ranks: {
    2: [q("He asks why you are there", [{ text: "Say it is none of his business.", points: 3 }]), q("He asks how you should address him", [{ text: "Ask how he wants to be addressed.", points: 1 }])],
    3: [q("He asks whether you have friends", [{ text: "Say you have no friends.", points: 3 }])],
    4: [q("He suggests trying a shaved head", [{ text: "Say you have always wanted to try it.", points: 3 }])],
    5: [q("He asks about your money", [{ text: "Say you get by.", points: 2 }]), q("He asks what you want", [{ text: "Say there is nothing you need.", points: 3 }, { text: "Say there is something you want.", points: 2 }])],
    6: [q("He is in bad shape", [{ text: "Tell him he should get home.", points: 3 }]), q("He says he wishes he did not live alone", [{ text: "Ask what about his workers.", points: 2 }])],
    7: [q("He wants to perform a live sutra reading", [{ text: "Tell him he probably should not.", points: 3 }])],
    8: [q("He asks whether his father warned him", [{ text: "Ask about his father.", points: 3 }]), q("He asks what you were doing late at night", [{ text: "Say you were with friends.", points: 3 }, { text: "Say you do not need to tell him.", points: 3 }]), q("He admits he drinks to avoid going home", [{ text: "Say he is running away.", points: 3 }])],
    9: [q("He says he works constantly", [{ text: "Ask whether he can take a break.", points: 3 }, { text: "Say poor men have no leisure.", points: 3 }]), q("He worries he has been drinking too much", [{ text: "Tell him to hang in there.", points: 3 }, { text: "Say it is time to retire.", points: 3 }]), q("He asks what you think", [{ text: "Ask what he means.", points: 3 }, { text: "Ask what you are supposed to think.", points: 3 }])],
    10: [q("He asks what you think of his plan", [{ text: "Tell him it is great.", points: 3 }])],
  } }),

  "p3p-akinari": makeGuide({ game: "P3P", route: "FEMC · Shared S-Link (FEMC answers)", arcana: "Sun", unlock: "Requires Hanged Man Rank 3 and the fountain pen; meet him at Naganaki Shrine on Sunday.", source: "https://www.rpgsite.net/feature/13678-persona-3-portable-akinari-sun-social-link-choices-unlock-guide", noBonusRanks: [1, 10], special: ["After completing Rank 10, revisit Naganaki Shrine in early March for the additional epilogue scene. Its choices do not affect affinity."], ranks: {
    2: [q("He says you are different from other people", [{ text: "Ask what he means.", points: 3 }, { text: "Ask whether he really thinks so.", points: 3 }]), q("He questions what there is to gain from living longer", [{ text: "Say he may be right.", points: 3 }, { text: "Say you do not think that way.", points: 3 }, { text: "Say you never thought about it.", points: 3 }])],
    3: [q("He wonders why this is happening to him", [{ text: "Say you do not know.", points: 3 }]), q("He says talking makes it worse", [{ text: "Say talking makes it hurt more.", points: 3 }])],
    4: [q("He asks whether you read many books", [{ text: "Say you love reading.", points: 3 }]), q("He asks whether you finish books", [{ text: "Say you stop if a book is boring.", points: 3 }])],
    5: [q("He worries his health will not improve", [{ text: "Tell him not to push himself.", points: 3 }])],
    6: [q("He asks what you think of a pink alligator", [{ text: "Say it sounds wonderful.", points: 3 }]), q("He asks about the story", [{ text: "Say it sounds interesting.", points: 3 }])],
    7: [q("He asks about the story he has written", [{ text: "Say it is touching.", points: 3 }, { text: "Say it is gloomy.", points: 3 }])],
    8: [q("Akinari has trouble breathing", [{ text: "Stay at his side.", points: 3 }, { text: "Try to encourage him.", points: 3 }]), q("He describes the medication's limited effect", [{ text: "Say that sounds reckless.", points: 3 }, { text: "Ask why he would do that.", points: 3 }])],
    9: [q("He says he is now free", [{ text: "Ask what he is free from.", points: 3 }, { text: "Ask whether he finished the story.", points: 3 }])],
    10: [],
  } }),
};

export const P3_FEMC_EXCLUSIVE_IDS = new Set([
  "p3p-junpei", "p3p-akihiko", "p3p-koromaru", "p3p-ken",
  "p3p-shinjiro", "p3p-rio", "p3p-saori", "p3p-ryoji",
]);

export const P3_SHARED_FEMC_IDS = new Set([
  "p3p-yukari", "p3p-mitsuru", "p3p-fuuka", "p3p-aigis",
  "p3p-hidetoshi", "p3p-bunkichi-mitsuko", "p3p-maiko",
  "p3p-bebe", "p3p-tanaka", "p3p-mutatsu", "p3p-akinari",
]);
