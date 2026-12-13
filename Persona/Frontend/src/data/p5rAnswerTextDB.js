/**
 * Persona 5 Royal best-answer text guide.
 *
 * Response labels are concise, original paraphrases of the in-game choice text.
 * Option numbers and affinity values identify the corresponding menu response.
 * Values shown assume a Persona matching the Confidant's Arcana is in stock.
 * Only affinity-relevant / best-value responses are listed.
 */
const c = (option, text, points = null, route = null) => ({ option, text, points, ...(route ? { route } : {}) });
const g = (...choices) => ({ choices });
const phone = (...choices) => ({ phone: true, choices });

export const P5R_BEST_ANSWER_TEXT = {
  "p5-ann": {
    2: { conversation: [g(c(1, "Are you feeling better now?", 3), c(2, "She's so strong.", 3)), g(c(2, "You might be right.", 3)), g(c(2, "I couldn't just ignore you.", 3)), g(c(1, "I'll help.", 3), c(2, "Let's find it together.", 3))], phone: phone(c(1, "Of course. You're my teammate.", 2), c(2, "Leave it to me.", 2), c(3, "The no-refills thing again?", 2)) },
    3: { conversation: [g(c(3, "Can we stop yet?", 3)), g(c(2, "Has that happened to you?", 3)), g(c(2, "The freedom sounds nice?", 2))], phone: phone(c(1, "Could be.", 2)) },
    4: { conversation: [g(c(1, "I know what you mean.", 3)), g(c(2, "That's hilarious.", 3)), g(c(1, "Tell me?", 3)), g(c(1, "Good idea.", 3)), g(c(3, "Good luck with that.", 3))], phone: phone(c(1, "I train everyday.", 2), c(3, "I carry Morgana in my bag.", 2)) },
    5: { conversation: [g(c(2, "Give it up.", 2)), g(c(2, "She's amazing, huh...", 2)), g(c(2, "It had grace.", 2))] },
    6: { conversation: [g(c(1, "It seems that way.", 3)), g(c(1, "Comfort her.", 3), c(3, "Show her your strength.", 3))], phone: phone(c(1, "Someone's motivated.", 2), c(2, "I'll cheer you on.", 2)) },
    7: { conversation: [g(c(2, "She admires you.", 2)), g(c(2, "Go get 'em, tiger.", 2))], phone: phone(c(1, "You got this.", 2)) },
    8: { conversation: [g(c(2, "You have some real guts.", 3)), g(c(1, "There's no doubt in my mind.", 3), c(2, "I hope so.", 3), c(3, "Good Luck finding it.", 3)), g(c(1, "So happy to hear that.", 3), c(2, "I'm sure she already knows.", 3))], phone: phone(c(3, "You can ask her yourself.", 2)) },
    "9A": { conversation: [g(c(1, "Hang in there.", 3), c(2, "I believe in you, Ann.", 3)), g(c(2, "You have the others.", null, "friendship"))], phone: phone(c(2, "Promise you are hers", 3)) },
    "9R": { conversation: [g(c(1, "Hang in there.", 3), c(2, "I believe in you, Ann.", 3)), g(c(1, "You have me.", null, "romance"))], phone: phone(c(2, "Promise you are hers", 3)) }
  },
  "p5-ryuji": {
    2: { conversation: [g(c(1, "I'm counting on you.", 3), c(2, "You seem pretty excited.", 3)), g(c(1, "Do you want to go back?", 2), c(2, "Do you regret it?", 2))], phone: phone(c(1, "You're already fast enough.", 2), c(2, "Are your legs okay?", 2), c(3, "It's never too late, man.", 2)) },
    3: { conversation: [g(c(1, "Let's not fight.", 2)), g(c(1, "Calm down, Ryuji.", 3))], phone: phone(c(1, "I can't exactly blame you.", 2)) },
    4: { conversation: [g(c(2, "Are you worried about him?", 3)), g(c(1, "But you're doing great.", 3), c(3, "I know how you feel.", 3))] },
    5: { conversation: [g(c(2, "Protein powder?", 3)), g(c(1, "You seem conflicted.", 2), c(2, "Do you want to rejoin?", 2)), g(c(2, "So he's an asshole?", 3))], phone: phone(c(1, "Don't worry. I gotcha.", 2)) },
    6: { conversation: [g(c(3, "We can train at my place.", 3)), g(c(1, "You guys should trust Nakaoka.", 3), c(2, "There is no time for arguing.", 3)), g(c(1, "Absolutely.", 3), c(2, "More or less.", 3))], phone: phone(c(3, "So he should've punched back?", 2)) },
    7: { conversation: [g(c(2, "Let's talk to Takeishi.", 3)), g(c(1, "I think it's cool, Ryuji.", 3))] },
    8: { conversation: [g(c(1, "Things turned out for the best.", 3), c(2, "You deserved it.", 3)), g(c(1, "All I did was watch.", 3)), g(c(2, "You weren't cool though.", 3))], phone: phone(c(2, "So. Case closed?", 2)) },
    9: { conversation: [g(c(1, "Are you satisfied now?", 3)), g(c(3, "Don't do it.", 3)), g(c(1, "You're right.", 3), c(2, "I never realized that.", 3)), g(c(1, "I agree.", 2))], phone: phone(c(1, "Congratulations.", 2), c(3, "Better watch out for them.", 2)) }
  },
  "p5-makoto": {
    1: { conversation: [g(c(1, "Let's go again sometime.", 3), c(2, "It's a new you.", 3), c(3, "The red-light district next?", 3))] },
    2: { conversation: [g(c(1, "You're very well informed.", 2)), g(c(2, "That was dangerous.", 3))], phone: phone(c(1, "Couldn't agree more.", 3)) },
    3: { conversation: [g(c(1, "You have the wrong idea.", 2)), g(c(2, "You can change.", 3))], phone: phone(c(1, "Sounds like you two get along.", 3)) },
    4: { conversation: [g(c(1, "That's unlike you.", 2)), g(c(1, "Why do you use it?", 3)), g(c(3, "That's an amazing goal.", 3))] },
    5: { conversation: [g(c(3, "He sounds suspicious.", 3)), g(c(1, "I got this.", 3))], phone: phone(c(3, "Try to reach out to her.", 3)) },
    6: { conversation: [g(c(3, "Love comes in many forms.", 3))], phone: phone(c(1, "Tell him you're on a date.", 2)) },
    7: { conversation: [g(c(1, "That's a horrible story.", 3), c(3, "He was a noble man.", 3)), g(c(1, "That's admirable.", 3), c(2, "I'm sure he was happy.", 3)), g(c(1, "Do you have an answer?", 2), c(2, "You can figure that out now.", 2)), g(c(1, "I'm game if you are.", 2), c(2, "Refuse her, please.", 2))], phone: phone(c(3, "It's the role I always hoped for.", 3)) },
    8: { conversation: [g(c(1, "He says that to all the girls.", 2), c(2, "That's how he ropes you in.", 2)), g(c(1, "Absolutely.", 3))] },
    "9A": { conversation: [g(c(1, "Get away from her!", 3), c(2, "Your fight's with me.", 3), c(3, "I'm calling the cops.", 3)), g(c(1, "We should get out of here.", 2)), g(c(2, "That was the right move.", 2)), g(c(1, "I'm a regular here.", 3), c(2, "It's a popular meeting spot.", 3)), g(c(1, "You'll find someone someday.", 3), c(2, "I'll be your study partner.", null, "romance"))], phone: phone(c(1, "No problem at all.", 2), c(2, "No big deal.", 2)) },
    "9R": { conversation: [g(c(1, "Get away from her!", 3), c(2, "Your fight's with me.", 3), c(3, "I'm calling the cops.", 3)), g(c(1, "We should get out of here.", 2)), g(c(2, "That was the right move.", 2)), g(c(1, "I'm a regular here.", 3), c(2, "It's a popular meeting spot.", 3)), g(c(2, "I'll be your study partner.", null, "romance")), g(c(1, "I do.", 3, "romance"))], phone: phone(c(1, "I'd do anything for you.", 2)) }
  },
  "p5-yusuke": {
    1: { conversation: [g(c(3, "I'll be asking a lot.", 3))] },
    2: { conversation: [g(c(1, "It's novel.", 2), c(2, "It's enigmatic.", 2)), g(c(1, "I can't wait.", 3), c(2, "I hope you're right.", 3))], phone: phone(c(1, "You're already doing enough.", 2)) },
    3: { conversation: [g(c(3, "Don't let it bother you.", 2)), g(c(2, "This isn't like you.", 3)), g(c(1, "How exactly?", 2), c(2, "That's the spirit.", 2))], phone: phone(c(1, "That's the spirit.", 2)) },
    4: { conversation: [g(c(2, "Why are we in a boat?", 2), c(3, "I should bring a girl here.", 2)), g(c(1, "Love comes in all forms.", 3))], phone: phone(c(1, "Don't get discouraged.", 2)) },
    5: { conversation: [g(c(3, "Do you want me to strip?", 3)), g(c(1, "I'm sure you will.", 3), c(2, "It doesn't look like it.", 3))], phone: phone(c(3, "There's still hope.", 2)) },
    6: { conversation: [g(c(1, "It feels nostalgic.", 2)), g(c(1, "Maybe he was sympathetic.", 3), c(3, "I couldn't possibly tell you.", 3))], phone: phone(c(1, "He had a certain dignity.", 2)) },
    7: { conversation: [g(c(2, "What do you mean?", 2)), g(c(1, "The truth is within you.", 3))], phone: phone(c(1, "Calm down.", 2), c(2, "It's not a crime to enjoy sushi.", 2)) },
    8: { conversation: [g(c(3, "It has to be Ann.", 2)), g(c(3, "You've really grown, Yusuke.", 3))] },
    9: { conversation: [g(c(1, "Her love for her son.", 3), c(2, "The pain of separation.", 3)), g(c(1, "You've really changed, Yusuke.", 3))] }
  },
  "p5-futaba": {
    2: { conversation: [g(c(2, "That's a great idea.", 2)), g(c(1, "If we work together.", 3))], phone: phone(c(1, "I bet it will.", 2)) },
    3: { conversation: [g(c(3, "I was about to come find you.", 3)), g(c(1, "Good to see you again.", 3))], phone: phone(c(3, "We'll both do our best.", 2)) },
    4: { conversation: [g(c(2, "Let's do this together.", 3)), g(c(3, "I think it's cute.", 3))], phone: phone(c(3, "I'll help you anytime.", 3)) },
    5: { conversation: [g(c(1, "I think you're right.", 3)), g(c(3, "He's the protagonist.", 3))], phone: phone(c(1, "You did great.", 3)) },
    6: { conversation: [g(c(2, "That must have been a shock.", 3)), g(c(1, "You didn't know any better.", 2))], phone: phone(c(1, "Are you running away again?", 2)) },
    7: { conversation: [g(c(1, "What horrible parents.", 2), c(2, "We have to put a stop to this.", 2)), g(c(1, "I'll do it, for you.", 3), c(2, "We'll show them the truth.", 3))] },
    8: { conversation: [g(c(1, "That's incredible.", 3), c(2, "I'm glad to hear that.", 3)), g(c(1, "You worked really hard, too.", 3))], phone: phone(c(1, "Congrats.", 2), c(3, "Want more pats?", 2)) },
    "9A": { conversation: [g(c(1, "You've really matured.", 3)), g(c(2, "Are you OK, Futaba?", 3)), g(c(1, "If you want.", 2)), g(c(1, "Because we're teammates.", null, "friendship"))], phone: phone(c(1, "A true friend.", 2)) },
    "9R": { conversation: [g(c(1, "You've really matured.", 3)), g(c(2, "Are you OK, Futaba?", 3)), g(c(1, "If you want.", 2)), g(c(2, "Because I love you.", null, "romance"))], phone: phone(c(1, "Any", null)) }
  },
  "p5-haru": {
    1: { conversation: [g(c(1, "Sounds good.", 3), c(2, "That was our deal.", 3), c(3, "Thanks. I'm counting on you.", 3))] },
    2: { conversation: [g(c(1, "Are you opening a cafe?", 3), c(2, "You like coffee?", 3)), g(c(2, "He sounds suspicious.", 3)), g(c(1, "This is a complex issue.", 3))], phone: phone(c(1, "Any choice", 3), c(2, "Any choice", 3), c(3, "Any choice", 3)) },
    3: { conversation: [g(c(2, "They won't find out.", 3), c(3, "It'll be okay, I promise.", 3)), g(c(1, "I don't want to go with you.", 2)), g(c(2, "Not yet.", 3), c(3, "Too many times to count.", 3))], phone: phone(c(1, "Smart Response.", 3)) },
    4: { conversation: [g(c(3, "It must be amazing.", 3)), g(c(1, "I can't let you do that.", 3), c(3, "Cheers.", 3)), g(c(1, "You mean... poop!?", 3), c(2, "I can taste the elephant.", 3), c(3, "Excuse me while I vomit.", 3)), g(c(1, "Let's ask him.", 3)), g(c(1, "I'm not really sure.", 3))], phone: phone(c(3, "Let's get coffee again sometime.", 3)) },
    5: { conversation: [g(c(2, "Somebody's telling the truth.", 3)), g(c(3, "There has to be another way.", 3)), g(c(3, "I don't think so.", 3))], phone: phone(c(3, "Pinch yourself.", 3)) },
    6: { conversation: [g(c(1, "That's fascinating.", 3), c(3, "Can you make some for me?", 3)), g(c(1, "I had no idea.", 3)), g(c(2, "That would be bad.", 3), c(3, "Black like coffee?", 3)), g(c(2, "Be strong, Haru.", 3))], phone: phone(c(1, "You can talk to me anytime.", 3)) },
    7: { conversation: [g(c(3, "What do you want to do?", 3)), g(c(1, "What does Takakura-san think?", 3), c(2, "There has to be a way.", 3), c(3, "You should tell him that.", 3)), g(c(1, "That's the spirit.", 3), c(2, "You can do it, Haru.", 3))], phone: phone(c(2, "I'll always have your back.", 3)) },
    8: { conversation: [g(c(1, "The soil?", 3)), g(c(1, "It'll help him understand you.", 3), c(2, "He's going to love it.", 3)), g(c(1, "I'll be cheering for you.", 3), c(2, "You're amazing, Haru.", 3))], phone: phone(c(3, "I want some too.", 3)) },
    "9A": { conversation: [g(c(1, "I'm sure you'll do great.", 3), c(3, "Give it all you've got, Haru.", 3)), g(c(1, "You're very welcome.", 3), c(2, "You did amazing.", 3)), g(c(1, "He saw us as good friends.", null, "friendship"))], phone: phone(c(1, "You sound so happy.", 3)) },
    "9R": { conversation: [g(c(1, "I'm sure you'll do great.", 3), c(3, "Give it all you've got, Haru.", 3)), g(c(1, "You're very welcome.", 3), c(2, "You did amazing.", 3)), g(c(2, "I like you too, Haru.", null, "romance"))], phone: phone(c(2, "I wanted to hear your voice.", 3), c(3, "I miss you.", 3)) }
  },
  "p5-yoshizawa": {
    2: { conversation: [g(c(1, "We're just getting started.", 2), c(3, "I'm so done with this.", 2)), g(c(1, "Next time, then.", 2))], phone: phone(c(1, "Impressive.", 2)) },
    3: { conversation: [g(c(1, "Making Bento?", 3)), g(c(1, "I'm touched!", 2), c(2, "It looks delicious.", 2)), g(c(1, "Is that all for you?", 3)), g(c(2, "It's definitely unique.", 2)), g(c(1, "You could try again sometime?", 3), c(3, "Just keep at it.", 3))] },
    4: { conversation: [g(c(2, "You're looking to buy?", 2)), g(c(1, "A pretty modern look.", 3)), g(c(1, "Of course.", 2)), g(c(1, "Good choice.", 2)), g(c(1, "Everyone deals with that.", 2))], phone: phone(c(1, "I'm glad to hear that.", 2)) },
    5: { conversation: [g(c(1, "It's a surprise, yeah.", 2)), g(c(2, "Go ahead. I'll watch.", 3)), g(c(2, "I saw!", 3), c(1, "Congratulations.", 3)), g(c(1, "That's important.", 3))], phone: phone(c(1, "Swimming", 3), c(3, "Gymnastics.", 3)) },
    6: { conversation: [], phone: phone(c(2, "You have to face it.", 2), c(3, "So what if it is?", 2)) },
    7: { conversation: [g(c(1, "You okay?", 2)), g(c(1, "That isn't true.", 3)), g(c(1, "Of course.", 3), c(3, "Another love confession?", 3))], phone: phone(c(3, "I love a good challenge.", 2)) },
    8: { conversation: [g(c(1, "Walk up to Sumire", 3)), g(c(2, "I'm here for you.", 3)), g(c(3, "I'm in love.", 3)), g(c(2, "Sounds like progress.", 3))], phone: phone(c(2, "The resale shop.", 2), c(3, "Online.", 2)) },
    "9A": { conversation: [g(c(1, "It's no problem.", 3), c(2, "We'll call it holiday hours.", 3)), g(c(1, "Definitely.", 3), c(2, "Of course.", 3)), g(c(1, "Of course I do.", 3)), g(c(1, "I know you did.", 3), c(2, "You're not worthless.", 3), c(3, "This is a new beginning.", 3)), g(c(3, "Go ahead.", 3)), g(c(1, "Let's stay friends, okay?", null, "friendship"))], phone: phone(c(1, "I'm glad to hear that.", 2)) },
    "9R": { conversation: [g(c(1, "It's no problem.", 3), c(2, "We'll call it holiday hours.", 3)), g(c(1, "Definitely.", 3), c(2, "Of course.", 3)), g(c(1, "Of course I do.", 3)), g(c(1, "I know you did.", 3), c(2, "You're not worthless.", 3), c(3, "This is a new beginning.", 3)), g(c(3, "Go ahead.", 3)), g(c(2, "I love you too.", null, "romance"))], phone: phone(c(1, "Get used to it.", 3)) },
    "10A": { conversation: [g(c(1, "You did all the work.", 3), c(2, "We're not done yet.", 3), c(3, "It's been my pleasure.", 3)), g(c(1, "Bring it on.", 3))] },
    "10R": { conversation: [g(c(3, "Is it someone you love?", 3)), g(c(1, "I'm counting on you.", 3), c(2, "Don't get ahead of yourself.", 3), c(3, "We're our world's champions.", 3))] }
  },
  "p5-akechi": {
    2: { conversation: [g(c(1, "You always seem so busy.", 2)), g(c(1, "Shoot very carefully.", 2), c(2, "I'll go for a power shot.", 2)), g(c(3, "I see a lot of things.", 3))], phone: phone(c(3, "As rivals?", 2)) },
    3: { conversation: [g(c(1, "Should've figured.", 3))], phone: phone(c(2, "Wasn't it fun?", 2)) },
    4: { conversation: [g(c(3, "Now this is my kind of club.", 3)), g(c(1, "Any recommendations?", 3)), g(c(1, "It's a great place.", 2)), g(c(1, "Pretty frequently.", 3), c(2, "I can use a microwave…", 3))], phone: phone(c(2, "I kinda get it.", 2)) },
    5: { conversation: [g(c(1, "Are you used to gunplay?", 2)), g(c(1, "You wanted to be a hero?", 3))], phone: phone(c(1, "You did fine.", 2), c(2, "You've still got a long way to go.", 2), c(3, "You were getting cocky.", 2)) },
    6: { conversation: [g(c(3, "A while, huh?", 3)), g(c(2, "...You've been through a lot.", 2)), g(c(1, "This is nothing.", 3), c(2, "I'll stay until you're ready.", 3)), g(c(1, "Same.", 3)), g(c(1, "Because we get along.", 2), c(2, "Because we're similar.", 2)), g(c(1, "I think you're right.", 3))], phone: phone(c(3, "My bad, I guess.", 2)) },
    7: { conversation: [g(c(1, "That's why it's so fun.", 3)), g(c(2, "I couldn't let myself lose.", 3)), g(c(3, "You're my rival.", null))], phone: phone(c(3, "We're rivals, aren't we?", null)) },
    8: { conversation: [g(c(1, "I definitely wouldn't lose.", 3)), g(c(2, "Really hate losing, don't you?", 2)), g(c(1, "I accept", null))] }
  },
  "p5-kawakami": {
    1: { conversation: [g(c(1, "Yeah, I get it.", 3))] },
    2: { conversation: [g(c(1, "It does.", 2)), g(c(2, "Absolutely not!", 2))], phone: phone(c(1, "You have the wrong number.", 2), c(2, "Uh, what the hell?", 2), c(3, "Is this the hard sell?", 2)) },
    3: { conversation: [g(c(1, "Yeah, they do.", 2), c(2, "Do some real cooking.", 2)), g(c(2, "I'll request you more often.", 3))], phone: phone(c(1, "Thanks.", 2)) },
    4: { conversation: [g(c(1, "How rude.", 2)), g(c(3, "You need to love yourself.", 3))] },
    5: { conversation: [g(c(1, "It's fun.", 2), c(3, "Who's the Master here?", 2)), g(c(1, "How terrible...", 2), c(3, "So, did you stop?", 2))], phone: phone(c(3, "You want some?", 2)) },
    6: { conversation: [g(c(2, "Want to rest a bit?", 2)), g(c(1, "Are you alright?", 3), c(3, "You should go home.", 3))], phone: phone(c(3, "How are you feeling, though?", 2)) },
    7: { conversation: [g(c(3, "Don't pay them.", 3)), g(c(3, "Think this through more.", 3))] },
    8: { conversation: [g(c(3, "Is this what you really want?", 3)), g(c(2, "If that's what you've decided.", 3)), g(c(1, "Be confident in your answer.", 3), c(2, "That's the right choice.", 3), c(3, "You're asking a student?", 3)), g(c(1, "I want to protect you.", 3), c(2, "That's reassuring.", 3))], phone: phone(c(1, "You're welcome.", 2)) },
    "9A": { conversation: [g(c(1, "Nonsense.", 3)), g(c(1, "What a bummer.", 3), c(2, "Thank you for your service.", 3)), g(c(1, "Not really.", 2)), g(c(1, "Got it.", 2)), g(c(1, "I'm a master, you're a maid.", null))], phone: phone(c(1, "You can do it.", 2)) },
    "9R": { conversation: [g(c(1, "Nonsense.", 3)), g(c(1, "What a bummer.", 3), c(2, "Thank you for your service.", 3)), g(c(2, "I want to keep seeing you.", 2)), g(c(2, "I mean what I say.", 2)), g(c(2, "I'm a man, you're a woman.", null))], phone: phone(c(1, "You can do it.", 2)) }
  },
  "p5-takemi": {
    1: { conversation: [g(c(2, "Please go easy on me.", 3))] },
    2: { conversation: [g(c(1, "I have a bad heart.", 2)), g(c(1, "I agree.", 2))], phone: phone(c(1, "I'm totally fine.", 2), c(3, "I think I have superpowers.", 2)) },
    3: { conversation: [g(c(1, "I don't mind.", 2), c(2, "I need the medicine.", 2))], phone: phone(c(1, "Of course not.", 2)) },
    4: { conversation: [g(c(2, "Dr. Takemi will help.", 2)), g(c(1, "You seem happy.", 3))], phone: phone(c(1, "I'll reflect on my mistakes", 2)) },
    5: { conversation: [g(c(1, "That's good.", 3))], phone: phone(c(1, "About Miwa-chan?", 2)) },
    6: { conversation: [g(c(2, "It suits you.", 3))], phone: phone(c(1, "You can count on me.", null), c(3, "Anything for you.", 2)) },
    7: { conversation: [g(c(1, "This is harrassment.", 2), c(2, "She's a great doctor.", 2), c(3, "Please be quiet.", 2)), g(c(1, "Just rest for today.", 2), c(2, "Anything I can do?", 2)), g(c(2, "We all do sometimes.", 3))] },
    8: { conversation: [g(c(3, "I'm your ally.", 2)), g(c(2, "Let's get to work, doctor.", 3), c(3, "It's not over yet.", 3)), g(c(3, "It's for you.", 3), c(1, "It's for Miwa-chan.", 3))], phone: phone(c(1, "I'll be cheering you on.", 2), c(3, "Anything else I can do?", 2)) },
    "9A": { conversation: [g(c(3, "It was rough.", 3)), g(c(2, "It was for my exams.", null, "friendship"))], phone: phone(c(2, "I'm glad we saw it through.", 2)) },
    "9R": { conversation: [g(c(3, "It was rough.", 3)), g(c(1, "I wanted to see you", null, "romance")), g(c(1, "I love you.", 2, "romance")), g(c(1, "It isn't a joke.", 3, "romance"))], phone: phone(c(2, "So did you.", 2)) }
  },
  "p5-ohya": {
    2: { conversation: [g(c(3, "Mishima might...", 2)), g(c(2, "It's for the article.", 2))] },
    3: { conversation: [g(c(3, "You shouldn't make assumptions.", 2)), g(c(3, "Was she falsely accused?", 2))] },
    4: { conversation: [g(c(1, "Of course we are.", 2), c(2, "Don't tell anybody.", 2))], phone: phone(c(1, "Leave it to me.", 2), c(2, "That was our deal.", 2)) },
    5: { conversation: [g(c(2, "That's unforgivable.", 3))], phone: phone(c(1, "I don't mind it.", 2)) },
    6: { conversation: [g(c(1, "He must not like you.", 2)), g(c(2, "You should trust in her.", 2)), g(c(1, "That's the spirit.", 2), c(2, "You're a great journalist.", 2))], phone: phone(c(3, "I'll dig up some more for you.", 2)) },
    7: { conversation: [g(c(3, "Let's think of another way.", 3), c(2, "Don't let him provoke you.", 3)), g(c(2, "You're charming as you are.", 3))], phone: phone(c(1, "That's the spirit.", 2)) },
    8: { conversation: [g(c(2, "You seem tired.", 2)), g(c(1, "That's not like you.", 3), c(2, "You need to pursue the truth.", 3), c(3, "I'll go with you.", 3))], phone: phone(c(1, "Good luck.", 2), c(2, "Be careful.", 2)) },
    "9A": { conversation: [g(c(2, "You're not giving up, are you?", 2)), g(c(1, "I can't leave you.", 3), c(2, "I want to help.", 3)), g(c(2, "I didn't take it seriously.", null, "friendship"))] },
    "9R": { conversation: [g(c(2, "You're not giving up, are you?", 2)), g(c(1, "I can't leave you.", 3), c(2, "I want to help.", 3)), g(c(1, "I took it seriously.", null, "romance")), g(c(1, "I love you, Ichiko.", null, "romance"))], phone: phone(c(1, "I wanted to hear your voice.", 2), c(2, "Please don't dump me.", 2)) }
  },
  "p5-shinya": {
    1: { conversation: [g(c(1, "Call me when it's game time.", 3))] },
    2: { conversation: [g(c(1, "Don't compare me to you.", 3)), g(c(2, "What a rude employee.", 2)), g(c(3, "Do you admire them?", 2)), g(c(1, "So do I.", 3), c(2, "I'll let them know.", 3))], phone: phone(c(1, "I'll work hard.", 2), c(2, "So then I can beat you?", 2)) },
    3: { conversation: [g(c(2, "That's the spirit.", 2))], phone: phone(c(1, "Sure.", 2)) },
    4: { conversation: [g(c(1, "Dr. Takemi will help.", 2)), g(c(1, "You seem happy.", 3))] },
    5: { conversation: [g(c(1, "Yeah, you tell him!", 2)), g(c(2, "Get your revenge.", 2))], phone: phone(c(1, "I'll be cheering you on.", 2), c(2, "Think you can take him?", 2)) },
    6: { conversation: [g(c(3, "I believe in you.", 3)), g(c(4, "Not at all.", 3))], phone: phone(c(1, "Of course I won't.", 2)) },
    7: { conversation: [] },
    8: { conversation: [g(c(1, "No, she's not.", 2), c(2, "Is that what you think?", 2)), g(c(1, "I believe in them", 3))] },
    9: { conversation: [g(c(1, "I'm glad to hear that.", 3)), g(c(1, "It means you've matured.", 3), c(2, "No, that makes sense.", 3)), g(c(3, "He wants to win at all costs.", null))], phone: phone(c(1, "Any choice", 2), c(2, "Any choice", 2), c(3, "Any choice", 2)) }
  },
  "p5-sojiro": {
    1: { conversation: [g(c(1, "Got it.", 3))] },
    2: { conversation: [g(c(1, "Making coffee.", 2)), g(c(2, "That guy seemed suspicious.", 2)), g(c(1, "I want the ladies to love me.", 2))], phone: phone(c(1, "Got it.", 2)) },
    3: { conversation: [g(c(1, "Medium-fine.", 2)), g(c(2, "Is it trouble?", 2))], phone: phone(c(1, "I'm ready to work.", 2), c(3, "Thank you in advance.", 2)) },
    4: { conversation: [g(c(1, "Tell me more.", 3)), g(c(2, "Call Sojiro's phone.", 3))], phone: phone(c(1, "Understood.", 2)) },
    5: { conversation: [g(c(3, "I think I'm addicted!", 3)), g(c(2, "She wasn't normal, huh?", 3)), g(c(1, "It really paid off in the end.", 2))], phone: phone(c(2, "She needs a balanced diet.", 2)) },
    6: { conversation: [g(c(3, "To each his own.", 2)), g(c(3, "Shut your mouth.", 3)), g(c(1, "Saving Futaba was no mistake.", 2))], phone: phone(c(3, "If I can help somehow...", 2)) },
    7: { conversation: [g(c(1, "You might be right.", 2))], phone: phone(c(3, "Feel like a real dad now?", 2)) },
    8: { conversation: [g(c(2, "Something with curry.", 3)), g(c(2, "I was just protecting Futaba.", 3))] },
    9: { conversation: [g(c(1, "It's great.", 3)), g(c(2, "You have a great daughter.", 3), c(3, "Congrats.", 3))], phone: phone(c(1, "You did great.", 3), c(2, "Futaba did great.", 3), c(3, "You two were already family.", 3)) }
  },
  "p5-hifumi": {
    1: { conversation: [g(c(3, "Lucky me.", 3))] },
    2: { conversation: [g(c(1, "That's interesting.", 2)), g(c(3, "But you don't want to, right?", 2))] },
    3: { conversation: [g(c(1, "Describes you perfectly.", 2)), g(c(2, "Having a difficult time?", 2))], phone: phone(c(1, "Bring it on.", 2)) },
    4: { conversation: [g(c(1, "I didn't mind.", 2), c(3, "Must've been the katsu curry.", 2)), g(c(2, "They're cool.", 2))], phone: phone(c(1, "I'd love to.", 2), c(3, "Where shall we go next?", 2)) },
    5: { conversation: [g(c(2, "She's scary.", 2)), g(c(2, "You should stop then.", 2))], phone: phone(c(2, "You've got a lot to deal with.", 2)) },
    6: { conversation: [g(c(2, "Is that frustrating?", 2)), g(c(3, "Do what you love.", 2), c(1, "Do you still like shogi?", 2))], phone: phone(c(2, "You're imagining things.", 2)) },
    7: { conversation: [g(c(3, "It may all come down to luck.", 3)), g(c(2, "I believe in you.", 3))] },
    8: { conversation: [g(c(1, "That won't work.", 2)), g(c(3, "I'm glad her heart changed.", 3))] },
    "9A": { conversation: [g(c(1, "Give it all you got.", 2)), g(c(3, "A very queenly decision.", 3)), g(c(1, "I want to become stronger.", null, "friendship"))], phone: phone(c(1, "Any choice", 2), c(2, "Any choice", 2), c(3, "Any choice", 2)) },
    "9R": { conversation: [g(c(1, "Give it all you got.", 2)), g(c(3, "A very queenly decision.", 3)), g(c(2, "I want to stay by your side.", null, "romance")), g(c(1, "I want us to date.", null, "romance"))], phone: phone(c(1, "Any choice", 2), c(2, "Any choice", 2), c(3, "Any choice", 2)) }
  },
  "p5-yoshida": {
    1: { conversation: [g(c(3, "Let me write this down.", 3))] },
    2: { conversation: [g(c(2, "I want to improve my speech.", 2)), g(c(1, "One with conviction.", 2), c(3, "I don't know yet.", 2)), g(c(1, "That was helpful.", 2))], phone: phone(c(1, "It was helpful.", 2), c(2, "Somewhat.", 2), c(3, "It changed my whole outlook.", 2)) },
    3: { conversation: [g(c(1, "His message.", 2), c(2, "His speaking skills.", 2))], phone: phone(c(3, "You think I'll ever find it?", 2)) },
    4: { conversation: [g(c(1, "I couldn't help myself.", 2))], phone: phone(c(1, "I will.", 2), c(3, "Can't forget your roots.", 2)) },
    5: { conversation: [g(c(3, "That media doesn't matter.", 3), c(1, "I think so.", 2))] },
    6: { conversation: [g(c(3, "I don't really care.", 3), c(1, "I'm for them.", 2)), g(c(1, "I'd decline.", 3), c(3, "I'd leave it to chance.", 2))], phone: phone(c(1, "I'll keep that in mind.", 2), c(3, "You make quite a case.", 2)) },
    7: { conversation: [g(c(1, "You should decline.", 2))] },
    8: { conversation: [g(c(3, "That's a difficult decision.", 2)), g(c(1, "Stick to your beliefs.", 3))], phone: phone(c(1, "I'll never forget that.", 2), c(2, "It's tougher than it seems.", 2)) },
    9: { conversation: [g(c(1, "Do your best.", 3), c(3, "I'm getting nervous.", 2)), g(c(2, "You had a change of heart.", 2))] }
  },
  "p5-chihaya": {
    1: { conversation: [g(c(1, "I'll be there.", 3))] },
    2: { conversation: [g(c(3, "Encourage her.", 3)), g(c(2, "Overturn your fate.", 3)), g(c(2, "Open your mind to change.", 2))], phone: phone(c(1, "Of course I am.", 2)) },
    3: { conversation: [g(c(2, "Follow his heart.", 3)), g(c(1, "Thieves may steal her away.", 3))] },
    4: { conversation: [g(c(3, "Trust in yourself.", 3))], phone: phone(c(2, "I didn't do much.", 2)) },
    5: { conversation: [g(c(1, "You're such a hard worker.", 3))] },
    6: { conversation: [g(c(3, "You're just Chihaya to me.", 3))], phone: phone(c(2, "Be honest with yourself.", 2)) },
    7: { conversation: [g(c(3, "I don't think so.", 3))], phone: phone(c(2, "Are you gonna be okay?", 2), c(3, "Be careful.", 2)) },
    8: { conversation: [g(c(2, "I know.", 3)), g(c(1, "I'm glad to hear that.", 3), c(2, "That's some good luck.", 3), c(3, "It's because you're strong.", 3)), g(c(2, "Hell yeah, I am.", 3))], phone: phone(c(2, "It was all your own will.", 2)) },
    "9A": { conversation: [g(c(2, "Well, fate can be changed.", 3)), g(c(1, "I like having my fortune read.", null, "friendship"))], phone: phone(c(1, "I'm planning on it.", 2)) },
    "9R": { conversation: [g(c(2, "Well, fate can be changed.", 3)), g(c(2, "So I can be with you.", null, "romance"))], phone: phone(c(1, "I wanted to hear your voice too.", 2)) }
  },
  "p5-iwai": {
    1: { conversation: [g(c(3, "So what's my first job?", 3))] },
    2: { conversation: [g(c(3, "How's your cold?", 2), c(2, "What should I do now?", 2))] },
    3: { conversation: [g(c(1, "I always knew you were a thug.", 3)), g(c(3, "We made a deal, didn't we?", 3))] },
    4: { conversation: [g(c(3, "Where's my reward?", 3))], phone: phone(c(1, "I agree.", 2)) },
    5: { conversation: [g(c(2, "You're pathetic.", 3)), g(c(3, "I'll stick around for the guns.", 3))], phone: phone(c(1, "You're right.", 2)) },
    6: { conversation: [g(c(2, "Girls.", 3), c(3, "That's a secret.", 3)), g(c(3, "You should buy is something.", 3))], phone: phone(c(1, "He's my age, so it comes easier.", 2), c(2, "All I did was listen to him.", 2)) },
    7: { conversation: [g(c(2, "Absolutely.", 3)), g(c(2, "He's clever.", 3))], phone: phone(c(1, "Bring it on.", 2)) },
    8: { conversation: [g(c(2, "I did it all for Iwai.", 3)), g(c(1, "I will.", 2), c(2, "I want to help.", 2)), g(c(2, "I dunno.", 2)), g(c(2, "I guess I could consider it.", 3), c(3, "If you pay me well.", 3))], phone: phone(c(1, "Understood.", 2)) },
    9: { conversation: [g(c(3, "Are you sure he's alive?", 3)), g(c(1, "Tell him the truth.", 3), c(3, "You need to trust your son.", 3)), g(c(3, "He's a cool kid, huh?", 3), c(1, "Karou is really strong willed.", 3))], phone: phone(c(1, "Like father, like son.", 2), c(2, "Gecko bonds go beyond blood.", 2)) }
  },
  "p5-mishima": {
    2: { conversation: [g(c(1, "You've done good, kid.", 3)), g(c(2, "Sounds cool.", 3))], phone: phone(c(1, "Nice hustle, image manager.", 2)) },
    3: { conversation: [g(c(2, "Great idea.", 3)), g(c(2, "We're part of... the Phandom?", 2), c(3, "Let's tell the truth.", 2)), g(c(1, "It's not your fault.", 2))], phone: phone(c(1, "Of course.", 2), c(2, "Really?", 2), c(3, "You'll get it right next time.", 2)) },
    4: { conversation: [g(c(1, "Steak sounds good.", 3)), g(c(1, "You're amazing.", 2))], phone: phone(c(1, "Yup.", 2), c(3, "You'll get better ideas.", 2)) },
    5: { conversation: [g(c(3, "Is it for me?", 3)), g(c(1, "That's a good idea.", 2))], phone: phone(c(1, "All right.", 2)) },
    6: { conversation: [g(c(1, "Just tell me already.", 2), c(3, "You sure are fired up...", 2)), g(c(2, "Rumors are wrong all the time...", 2), c(3, "It's none of our business.", 2)), g(c(2, "Absolutely. Nice job.", 2))] },
    7: { conversation: [g(c(2, "You're so reliable.", 3)), g(c(1, "Sounds pretty twisted.", 2), c(2, "You need to chill.", 2)), g(c(3, "Maybe the Phansite?", 3))], phone: phone(c(1, "Kind of worrying.", 2), c(3, "It's your time to shine.", 2)) },
    8: { conversation: [g(c(1, "I'm not leaving.", 3)), g(c(1, "You're just gonna take that?", 2), c(2, "Believe in yourself.", 2), c(3, "They're the real losers.", 2)), g(c(3, "Wait, that was all an act?", 3), c(2, "You were super cool.", 3))], phone: phone(c(1, "You'll be fine.", 2), c(3, "You've got this man.", 2)) },
    9: { conversation: [g(c(2, "You showed some real courage.", 3), c(3, "I'm glad you're still alive.", 2))], phone: phone(c(1, "The sparkle in your eyes.", 2)) }
  },
  "p5-maruki": {
    2: { conversation: [g(c(1, "We made a deal.", 2), c(2, "I’m a little nervous.", 2)), g(c(1, "But it all sounds right.", 3)), g(c(1, "Well, okay.", 2))] },
    3: { conversation: [g(c(1, "So they have, huh?", 2), c(3, "Thanks to you, probably.", 2)), g(c(1, "Of course.", 2), c(2, "Yeah, for our deal.", 2)), g(c(1, "That one seems necessary.", 2), c(2, "It’s a seed for new loves.", null)), g(c(1, "Did that help?", 2), c(2, "Don't worry about it.", 2))], phone: phone(c(1, "Good work over there.", 2)) },
    4: { conversation: [g(c(1, "I know, right…?", 3), c(3, "Talk about a reward.", 2)), g(c(3, "Is that what you’re researching?", 3), c(1, "That’d be great.", 2)), g(c(1, "That's a grand plan.", 2), c(2, "You're so kind.", 2)), g(c(1, "That sounds fun.", 3))], phone: phone(c(1, "I feel completely fine.", 2), c(2, "It’s part of our deal, so...", 2)) },
    5: { conversation: [g(c(1, "This looks great", 3), c(3, "I could just take cash...", 2)), g(c(3, "You know, you’re right.", 3), c(2, "They're getting paid.", 2)), g(c(1, "My senses lied to me!", 2), c(2, "Hey, as long as it tastes good.", 2)), g(c(2, "I guess so.", 2))], phone: phone(c(1, "I really don’t mind.", 2), c(3, "It was thought-provoking.", 2)) },
    6: { conversation: [g(c(2, "Another cup?", 2), c(2, "We’ve got curry too.", 2)), g(c(1, "I can do that.", 3), c(2, "It's a deal.", 2)), g(c(3, "So give up.", 2))], phone: phone(c(1, "Calm down.", 2), c(2, "What’s going on.", 2)) },
    7: { conversation: [g(c(1, "You really are dedicated.", 3), c(3, "Are you a fan?", 2)), g(c(1, "No idea.", 3), c(2, "As in, removing them?", 3)), g(c(1, "The change of heart...", null)), g(c(2, "Sounds pretty far-fetched.", 3), c(3, "It's intriguing.", 3))] },
    8: { conversation: [g(c(2, "What do you mean?", 3), c(1, "I’m good on cookies, thanks.", 2)), g(c(1, "Ooh, really?", 3), c(2, "Can you afford that?", 2), c(3, "Sorry, I prefer sushi.", 2)), g(c(1, "Thanks for the food!", 3), c(3, "This is quite the spread.", 2)), g(c(3, "We’ve made a deal.", 3), c(1, "I’m a student.", 2)), g(c(1, "Congratulations.", 3), c(2, "Way to go.", 3)), g(c(1, "I sure do.", 2), c(2, "Let’s celebrate.", 2))], phone: phone(c(1, "He’s a good friend.", 2)) },
    9: { conversation: [g(c(1, "Kind of sad...", 3), c(2, "Is our deal over?", 2), c(3, "Well… take care of yourself.", 2))] }
  }
};

export const P5R_ANSWER_TEXT_NOTES = {
  wording: "Choice text is paraphrased for this website; each option number identifies the matching in-game menu position.",
  points: "Point values assume a Persona matching the Confidant's Arcana is in the player's stock. Without it, some values are lower.",
  coverage: "The guide lists affinity-relevant answers for the main Confidant scenes and Royal phone follow-ups. Story-only ranks, automatic ranks, and special non-dialogue progression are explicitly identified. Lower-value alternatives are shown where useful to distinguish the best answer.",
  phone: "Phone answers are Royal-specific and are kept separate from the main hangout choices."
};
