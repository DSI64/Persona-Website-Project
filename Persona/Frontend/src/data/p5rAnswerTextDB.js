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
    2: { conversation: [g(c(1, "Check whether she is feeling better", 3), c(2, "Recognize how strong she is", 3)), g(c(2, "Acknowledge that she may be right", 3)), g(c(2, "Say you could not ignore her", 3)), g(c(1, "Offer to help", 3), c(2, "Suggest finding the answer together", 3))], phone: phone(c(1, "Reassure her that you are teammates", 2), c(2, "Tell her to leave it to you", 2), c(3, "Lightly tease her about the refill issue", 2)) },
    3: { conversation: [g(c(3, "Ask whether the conversation can end", 3)), g(c(2, "Ask whether she has experienced that herself", 3)), g(c(2, "Say the freedom sounds appealing", 2))], phone: phone(c(1, "Say that it is possible", 2)) },
    4: { conversation: [g(c(1, "Say you understand what she means", 3)), g(c(2, "Find the insult amusing", 3)), g(c(1, "Ask her to explain the idea", 3)), g(c(1, "Approve of her plan to learn from them", 3)), g(c(3, "Wish her luck with the goal", 3))], phone: phone(c(1, "Mention carrying Morgana in your bag", 2), c(3, "Say you train regularly", 2)) },
    5: { conversation: [g(c(2, "Tell her to let the idea go", 2)), g(c(2, "Admit the other model is impressive", 2)), g(c(2, "Praise the elegance of the performance", 2))] },
    6: { conversation: [g(c(1, "Agree that laughter can help", 3)), g(c(1, "Suggest comforting Shiho", 3), c(3, "Suggest showing Shiho her strength", 3))], phone: phone(c(1, "Point out her motivation", 2), c(2, "Promise to cheer her on", 2)) },
    7: { conversation: [g(c(2, "Say that Shiho admires her", 2)), g(c(2, "Encourage her to go for it", 2))], phone: phone(c(1, "Tell her she can do it", 2)) },
    8: { conversation: [g(c(2, "Praise her determination", 3)), g(c(1, "Express confidence in her future", 3), c(2, "Say you hope it works out", 3), c(3, "Wish her luck finding the right place", 3)), g(c(1, "Say you are glad to hear that", 3), c(2, "Say Shiho surely understands already", 3))], phone: phone(c(3, "Tell her to ask Shiho directly", 2)) },
    "9A": { conversation: [g(c(1, "Tell her to hang in there", 3), c(2, "Say you believe in her", 3)), g(c(2, "Point to the support of the whole team", null, "friendship"))] },
    "9R": { conversation: [g(c(1, "Tell her to hang in there", 3), c(2, "Say you believe in her", 3)), g(c(1, "Tell her she has you", null, "romance"))], phone: phone(c(2, "Promise you are hers", 3)) }
  },
  "p5-ryuji": {
    2: { conversation: [g(c(1, "Say you are counting on him", 3), c(2, "Notice how excited he is", 3)), g(c(1, "Ask whether he wants to go back", 2), c(2, "Ask if he regrets it", 2))], phone: phone(c(1, "Tell him he is already fast enough", 2), c(2, "Ask whether his legs are okay", 2), c(3, "Tell him it is not too late", 2)) },
    3: { conversation: [g(c(1, "Suggest avoiding a fight", 2)), g(c(1, "Tell him to calm down", 3))], phone: phone(c(1, "Say you cannot really blame him", 2)) },
    4: { conversation: [g(c(2, "Ask whether he is worried about the other student", 3)), g(c(1, "Say you understand how he feels", 3), c(3, "Tell him he is doing well", 3))] },
    5: { conversation: [g(c(2, "Guess that he brought protein powder", 3)), g(c(1, "Say he seems conflicted", 2), c(2, "Ask whether he wants to rejoin", 2)), g(c(2, "Call the advisor a jerk", 3))], phone: phone(c(1, "Reassure him you have his back", 2)) },
    6: { conversation: [g(c(3, "Suggest training at your place", 3)), g(c(1, "Tell them to trust Nakaoka", 3), c(2, "Say there is no time to argue", 3)), g(c(1, "Agree completely", 3), c(2, "Say you mostly understand", 3))], phone: phone(c(3, "Ask whether the other person should have fought back", 2)) },
    7: { conversation: [g(c(2, "Suggest talking to Takeishi", 3)), g(c(1, "Tell him you think it is cool", 3))] },
    8: { conversation: [g(c(1, "Say things worked out well", 3), c(2, "Say he deserved the outcome", 3)), g(c(1, "Say you only watched", 3)), g(c(2, "Tease him about not being cool", 3))], phone: phone(c(2, "Ask whether the case is closed", 2)) },
    9: { conversation: [g(c(1, "Ask whether he is satisfied now", 3)), g(c(3, "Tell him not to rejoin", 3)), g(c(1, "Agree with his conclusion", 3), c(2, "Say you had not realized it", 3)), g(c(1, "Say you agree", 2))], phone: phone(c(1, "Congratulate him", 2), c(3, "Tell him to watch out for the team", 2)) }
  },
  "p5-makoto": {
    1: { conversation: [g(c(1, "Suggest meeting up again", 3), c(2, "Say she has changed", 3), c(3, "Joke about visiting the red-light district next", 3))] },
    2: { conversation: [g(c(1, "Say she is well-informed", 2)), g(c(2, "Point out that the situation was dangerous", 3))], phone: phone(c(1, "Agree with her about practical experience", 3)) },
    3: { conversation: [g(c(1, "Tell her she misunderstood", 2)), g(c(2, "Say she can change", 3))], phone: phone(c(1, "Say the two of them seem to get along", 3)) },
    4: { conversation: [g(c(1, "Say the low score is unlike her", 2)), g(c(1, "Ask why she uses that item", 3)), g(c(3, "Praise her goal", 3))] },
    5: { conversation: [g(c(3, "Say the date sounds suspicious", 3)), g(c(1, "Say you can handle the boyfriend role", 3))], phone: phone(c(3, "Encourage her to reach out", 3)) },
    6: { conversation: [g(c(3, "Say love takes different forms", 3))], phone: phone(c(1, "Tell her to say she is on a date", 2)) },
    7: { conversation: [g(c(1, "Call her father's story terrible", 3), c(3, "Honor her father as a noble man", 3)), g(c(1, "Say his goal was admirable", 3), c(2, "Say he must have been happy", 3)), g(c(1, "Ask if she has an answer", 2), c(2, "Say she can work it out now", 2)), g(c(1, "Accept the double-wedding idea", 2), c(2, "Ask her to refuse", 2))], phone: phone(c(3, "Say the role is what you always wanted", 3)) },
    8: { conversation: [g(c(1, "Say he uses that line on everyone", 2), c(2, "Say that is how he manipulates people", 2)), g(c(1, "Agree to help", 3))] },
    "9A": { conversation: [g(c(1, "Tell the aggressor to leave her alone", 3), c(2, "Say the fight is with you", 3), c(3, "Threaten to call the police", 3)), g(c(1, "Suggest leaving together", 2)), g(c(2, "Say the intervention was right", 2)), g(c(1, "Say you know the place well", 3), c(2, "Say it is a popular meeting spot", 3)), g(c(1, "Tell her she will find someone", 3), c(2, "Offer to be her study partner", null, "romance"))], phone: phone(c(1, "Say there is no problem", 2), c(2, "Say it is no big deal", 2)) },
    "9R": { conversation: [g(c(1, "Tell the aggressor to leave her alone", 3), c(2, "Say the fight is with you", 3), c(3, "Threaten to call the police", 3)), g(c(1, "Suggest leaving together", 2)), g(c(2, "Say the intervention was right", 2)), g(c(1, "Say you know the place well", 3), c(2, "Say it is a popular meeting spot", 3)), g(c(2, "Say you will be her study partner", null, "romance")), g(c(1, "Tell her you do like her", 3, "romance"))], phone: phone(c(1, "Say you would do anything for her", 2)) }
  },
  "p5-yusuke": {
    1: { conversation: [g(c(3, "Say you will ask a lot of him", 3))] },
    2: { conversation: [g(c(1, "Call the work original", 2), c(2, "Describe it as mysterious", 2)), g(c(1, "Say you are looking forward to it", 3), c(2, "Say you hope he is right", 3))], phone: phone(c(1, "Tell him he is already doing enough", 2)) },
    3: { conversation: [g(c(3, "Tell him not to be bothered", 2)), g(c(2, "Say this is not like him", 3)), g(c(1, "Ask how he plans to improve", 2), c(2, "Encourage his determination", 2))], phone: phone(c(1, "Encourage him to keep going", 2)) },
    4: { conversation: [g(c(2, "Ask why they are rowing", 2), c(3, "Joke about bringing a date", 2)), g(c(1, "Say love has many forms", 3))], phone: phone(c(1, "Tell him not to be discouraged", 2)) },
    5: { conversation: [g(c(3, "Offer to pose without clothes", 3)), g(c(1, "Say he will surely capture the truth", 3), c(2, "Say the goal is within reach", 3))], phone: phone(c(3, "Tell him there is still hope", 2)) },
    6: { conversation: [g(c(1, "Say the place feels nostalgic", 2)), g(c(1, "Suggest his mentor felt sympathy", 3), c(3, "Admit you cannot know his motive", 3))], phone: phone(c(1, "Say the mentor had dignity", 2)) },
    7: { conversation: [g(c(2, "Ask what the plan means", 2)), g(c(1, "Say the truth is inside him", 3))], phone: phone(c(1, "Tell him to calm down", 2), c(2, "Say enjoying sushi is fine", 2)) },
    8: { conversation: [g(c(3, "Suggest Ann as the subject", 2)), g(c(3, "Praise how much he has grown", 3))] },
    9: { conversation: [g(c(1, "Say his mother painted out of love for him", 3), c(2, "Point to the pain of separation", 3)), g(c(1, "Say he has changed", 3))] }
  },
  "p5-futaba": {
    2: { conversation: [g(c(2, "Say online classes sound like a good plan", 2)), g(c(1, "Offer to work together", 3))], phone: phone(c(1, "Say it will make Sojiro happy", 2)) },
    3: { conversation: [g(c(3, "Say you were about to look for her", 3)), g(c(1, "Say it is good to see her again", 3))], phone: phone(c(3, "Say you will both try your best", 2)) },
    4: { conversation: [g(c(2, "Suggest doing it together", 3)), g(c(3, "Say her habit is cute", 3))], phone: phone(c(3, "Promise to help whenever she needs it", 3)) },
    5: { conversation: [g(c(1, "Agree with her luck theory", 3)), g(c(3, "Call her the protagonist", 3))], phone: phone(c(1, "Tell her she did great", 3)) },
    6: { conversation: [g(c(2, "Say that must have shocked her", 3)), g(c(1, "Reassure her she did not know better", 2))], phone: phone(c(1, "Ask whether she is running away again", 2)) },
    7: { conversation: [g(c(1, "Condemn the parents", 2), c(2, "Say they must be stopped", 2)), g(c(1, "Promise to help for her sake", 3), c(2, "Offer to expose the truth together", 3))] },
    8: { conversation: [g(c(1, "Say the reconciliation is amazing", 3), c(2, "Say you are glad to hear it", 3)), g(c(1, "Credit her hard work too", 3))], phone: phone(c(1, "Congratulate her", 2), c(3, "Offer more head pats", 2)) },
    "9A": { conversation: [g(c(1, "Say she has matured", 3)), g(c(2, "Check whether she is okay", 3)), g(c(1, "Say the promise is up to her", 2)), g(c(1, "Say you are teammates", null, "friendship"))], phone: phone(c(1, "Reassure her that she is a true friend", 2)) },
    "9R": { conversation: [g(c(1, "Say she has matured", 3)), g(c(2, "Check whether she is okay", 3)), g(c(1, "Say the promise is up to her", 2)), g(c(2, "Tell her you love her", null, "romance"))], phone: phone(c(1, "Any response works on the romance route", null)) }
  },
  "p5-haru": {
    1: { conversation: [g(c(1, "Say that sounds good", 3), c(2, "Remind her of the agreement", 3), c(3, "Say you are counting on her", 3))] },
    2: { conversation: [g(c(1, "Ask if she is opening a cafe", 3), c(2, "Ask whether she likes coffee", 3)), g(c(2, "Say the person seems suspicious", 3)), g(c(1, "Call it a complicated issue", 3))], phone: phone(c(1, "Any response is equally good", 3), c(2, "Any response is equally good", 3), c(3, "Any response is equally good", 3)) },
    3: { conversation: [g(c(2, "Promise everything will be okay", 3), c(3, "Say they will not discover it", 3)), g(c(1, "Say you do not want to go", 2)), g(c(2, "Say not yet", 3), c(3, "Say it has happened many times", 3))], phone: phone(c(1, "Give a clever response", 3)) },
    4: { conversation: [g(c(3, "Say the opportunity must be amazing", 3)), g(c(1, "Say you cannot let her do that", 3), c(3, "Offer a toast", 3)), g(c(1, "React with surprise to the strange taste", 3), c(2, "Say you can taste the unusual ingredient", 3), c(3, "React dramatically", 3)), g(c(1, "Suggest asking him", 3)), g(c(1, "Admit you are unsure", 3))], phone: phone(c(3, "Suggest getting coffee again", 3)) },
    5: { conversation: [g(c(2, "Say someone is being truthful", 3)), g(c(3, "Say another solution must exist", 3)), g(c(3, "Say you do not think so", 3))], phone: phone(c(3, "Suggest pinching herself", 3)) },
    6: { conversation: [g(c(1, "Say the idea is fascinating", 3), c(3, "Ask her to make some for you", 3)), g(c(1, "Say you had no idea", 3)), g(c(2, "Say that would be bad", 3), c(3, "Make the coffee comparison", 3)), g(c(2, "Encourage her to stay strong", 3))], phone: phone(c(1, "Tell her she can talk to you anytime", 3)) },
    7: { conversation: [g(c(3, "Ask what she wants to do", 3)), g(c(1, "Ask what her father thinks", 3), c(2, "Say there must be a way", 3), c(3, "Encourage her to tell him", 3)), g(c(1, "Encourage her spirit", 3), c(2, "Say she can do it", 3))], phone: phone(c(2, "Promise to support her", 3)) },
    8: { conversation: [g(c(1, "Ask whether she means the soil", 3)), g(c(1, "Say the gift will help him understand", 3), c(2, "Say he will love it", 3)), g(c(1, "Say you will cheer her on", 3), c(2, "Praise her", 3))], phone: phone(c(3, "Say you want some too", 3)) },
    "9A": { conversation: [g(c(1, "Say she will do great", 3), c(3, "Tell her to give it everything", 3)), g(c(1, "Say she is welcome", 3), c(2, "Praise what she accomplished", 3)), g(c(1, "Say he saw them as friends", null, "friendship"))], phone: phone(c(1, "Say she sounds happy", 3)) },
    "9R": { conversation: [g(c(1, "Say she will do great", 3), c(3, "Tell her to give it everything", 3)), g(c(1, "Say she is welcome", 3), c(2, "Praise what she accomplished", 3)), g(c(2, "Return her feelings", null, "romance"))], phone: phone(c(2, "Say you wanted to hear her voice", 3), c(3, "Say you miss her", 3)) }
  },
  "p5-yoshizawa": {
    2: { conversation: [g(c(1, "Say the two of you are only getting started", 2), c(3, "Admit you are exhausted", 2)), g(c(1, "Suggest trying again another time", 2))], phone: phone(c(1, "Tell her you are impressed", 2)) },
    3: { conversation: [g(c(1, "Guess she prepared a lunch box", 3)), g(c(1, "Say you are touched", 2), c(2, "Say it looks delicious", 2)), g(c(1, "Ask whether the meal is all for her", 3)), g(c(2, "Call her choice unique", 2)), g(c(1, "Suggest she try again", 3), c(3, "Encourage her to keep practicing", 3))] },
    4: { conversation: [g(c(1, "Ask whether she is shopping for something", 2)), g(c(1, "Praise the modern style", 3)), g(c(1, "Agree to keep looking around", 2)), g(c(1, "Approve of her choice", 2)), g(c(1, "Say everyone feels that way sometimes", 2))], phone: phone(c(1, "Say you are glad to hear it", 2)) },
    5: { conversation: [g(c(1, "Say meeting at the batting center was a surprise", 2)), g(c(2, "Tell her to go ahead while you watch", 3)), g(c(2, "Say you saw her hit the ball", 3), c(1, "Congratulate her", 3)), g(c(1, "Say working hard for someone matters", 3))], phone: phone(c(1, "Suggest swimming", 3), c(3, "Suggest gymnastics", 3)) },
    6: { conversation: [], phone: phone(c(2, "Say she has to face the truth", 2), c(3, "Say that is not a problem", 2)) },
    7: { conversation: [g(c(1, "Ask whether she is okay", 2)), g(c(1, "Reassure her that she is not worthless", 3)), g(c(1, "Agree to go out with her again", 3), c(3, "Tease her about another confession", 3))], phone: phone(c(3, "Say you enjoy a good challenge", 2)) },
    8: { conversation: [g(c(1, "Approach Sumire", 3)), g(c(2, "Tell her you are there for her", 3)), g(c(3, "Say you are in love", 3)), g(c(2, "Say it sounds like progress", 3))], phone: phone(c(2, "Say you shop at resale stores", 2), c(3, "Say you shop online", 2)) },
    "9A": { conversation: [g(c(1, "Say there is no trouble at all", 3), c(2, "Call it holiday hours", 3)), g(c(1, "Say definitely", 3), c(2, "Say of course", 3)), g(c(1, "Say you remember", 3)), g(c(1, "Say you know she helped", 3), c(2, "Reassure her she is not worthless", 3), c(3, "Call this a new beginning", 3)), g(c(3, "Tell her to go ahead", 3)), g(c(1, "Choose to stay friends", null, "friendship"))], phone: phone(c(1, "Say you are glad she feels that way", 2)) },
    "9R": { conversation: [g(c(1, "Say there is no trouble at all", 3), c(2, "Call it holiday hours", 3)), g(c(1, "Say definitely", 3), c(2, "Say of course", 3)), g(c(1, "Say you remember", 3)), g(c(1, "Say you know she helped", 3), c(2, "Reassure her she is not worthless", 3), c(3, "Call this a new beginning", 3)), g(c(3, "Tell her to go ahead", 3)), g(c(2, "Return her feelings", null, "romance"))], phone: phone(c(1, "Tell her to get used to your affection", 3)) },
    "10A": { conversation: [g(c(1, "Say she did all the hard work", 3), c(2, "Say the two of you are not finished yet", 3), c(3, "Say it has been your pleasure", 3)), g(c(1, "Accept the challenge together", 3))] },
    "10R": { conversation: [g(c(3, "Ask whether the person she loves is you", 3)), g(c(1, "Say you are counting on her", 3), c(2, "Tell her not to get ahead of herself", 3), c(3, "Say the two of you are champions", 3))] }
  },
  "p5-akechi": {
    2: { conversation: [g(c(1, "Notice how busy he always is", 2)), g(c(1, "Tell him to aim carefully", 2), c(2, "Recommend a power shot", 2)), g(c(3, "Say you notice a lot", 3))], phone: phone(c(3, "Suggest meeting as rivals", 2)) },
    3: { conversation: [g(c(1, "Say you should have expected it", 3))], phone: phone(c(2, "Say the match was fun", 2)) },
    4: { conversation: [g(c(3, "Say this is your kind of club", 3)), g(c(1, "Ask for a recommendation", 3)), g(c(1, "Say it is a great place", 2)), g(c(1, "Say you cook fairly often", 3), c(2, "Say you can manage a microwave", 3))], phone: phone(c(2, "Say you understand the feeling", 2)) },
    5: { conversation: [g(c(1, "Ask if he is used to gunplay", 2)), g(c(1, "Ask if he wanted to be a hero", 3))], phone: phone(c(1, "Say he did fine", 2), c(2, "Say he still has room to improve", 2), c(3, "Tease him for getting cocky", 2)) },
    6: { conversation: [g(c(3, "Comment on how long it has been", 3)), g(c(2, "Acknowledge how much he endured", 2)), g(c(1, "Say you are fine", 3), c(2, "Offer to wait with her", 3)), g(c(1, "Say you feel the same", 3)), g(c(1, "Say you get along", 2), c(2, "Say you are similar", 2)), g(c(1, "Agree with him", 3))], phone: phone(c(3, "Apologize for your behavior", 2)) },
    7: { conversation: [g(c(1, "Say that is what makes it fun", 3)), g(c(2, "Say you could not let yourself lose", 3)), g(c(3, "Call him your rival", null))], phone: phone(c(3, "Say you are rivals", null)) },
    8: { conversation: [g(c(1, "Say you definitely would not lose", 3)), g(c(2, "Point out that he hates losing", 2)), g(c(1, "Accept the duel", null))] }
  },
  "p5-kawakami": {
    1: { conversation: [g(c(1, "Agree to keep the secret", 3))] },
    2: { conversation: [g(c(1, "Say it does bother you", 2)), g(c(2, "Reassure her you have no ulterior motive", 2))], phone: phone(c(1, "Say she has the wrong number", 2), c(2, "React with surprise", 2), c(3, "Ask if this is a sales pitch", 2)) },
    3: { conversation: [g(c(1, "Agree the premium noodles are better", 2), c(2, "Tell her to cook properly", 2)), g(c(2, "Say you will request her more often", 3))], phone: phone(c(1, "Thank her", 2)) },
    4: { conversation: [g(c(1, "Call the comment rude", 2)), g(c(3, "Encourage her to value herself", 3))] },
    5: { conversation: [g(c(1, "Say you enjoy it", 2), c(3, "Ask who is really in charge", 2)), g(c(1, "Say that treatment is terrible", 2), c(3, "Ask whether she stopped tutoring", 2))], phone: phone(c(3, "Offer to share your curry", 2)) },
    6: { conversation: [g(c(2, "Suggest she take a rest", 2)), g(c(1, "Ask if she is okay", 3), c(3, "Tell her to go home", 3))], phone: phone(c(3, "Ask how she is feeling", 2)) },
    7: { conversation: [g(c(3, "Tell her not to pay them", 3)), g(c(3, "Ask her to think it through more", 3))] },
    8: { conversation: [g(c(3, "Ask whether this is truly what she wants", 3)), g(c(2, "Support her decision", 3)), g(c(1, "Tell her to be confident", 3), c(2, "Say it is the right choice", 3), c(3, "Say all answers are fair here", 3)), g(c(1, "Say you want to protect her", 3), c(2, "Say that is reassuring", 3))], phone: phone(c(1, "Tell her she is welcome", 2)) },
    "9A": { conversation: [g(c(1, "Tell her not to worry about age", 3)), g(c(1, "Say it is a shame", 3), c(2, "Thank her for her service", 3)), g(c(1, "Say you will be fine", 2)), g(c(1, "Acknowledge her boundary", 2)), g(c(1, "Keep the relationship professional", null))], phone: phone(c(1, "Encourage her and say she can do it", 2)) },
    "9R": { conversation: [g(c(1, "Tell her not to worry about age", 3)), g(c(1, "Say it is a shame", 3), c(2, "Thank her for her service", 3)), g(c(2, "Say you want to keep seeing her", 2)), g(c(2, "Say you mean what you say", 2)), g(c(2, "Affirm your feelings", null))], phone: phone(c(1, "Encourage her", 2)) }
  },
  "p5-takemi": {
    1: { conversation: [g(c(2, "Ask her to go easy on you", 3))] },
    2: { conversation: [g(c(1, "Say you have a heart problem", 2)), g(c(1, "Agree with her frustration", 2))], phone: phone(c(1, "Say you are completely fine", 2), c(3, "Joke about having superpowers", 2)) },
    3: { conversation: [g(c(1, "Say you do not mind", 2), c(2, "Say you need the medicine", 2))], phone: phone(c(1, "Promise you have not told anyone", 2)) },
    4: { conversation: [g(c(2, "Say Dr. Takemi will help", 2)), g(c(1, "Say she seems happy", 3))], phone: phone(c(1, "Say you will reflect on the mistake", 2)) },
    5: { conversation: [g(c(1, "Say the result is good", 3))], phone: phone(c(1, "Ask if she means Miwa", 2)) },
    6: { conversation: [g(c(2, "Say the role suits her", 3))], phone: phone(c(1, "Say she can count on you", 2), c(3, "Say you would do anything for her", 2)) },
    7: { conversation: [g(c(1, "Call the treatment harassment", 2), c(2, "Praise her as a doctor", 2), c(3, "Ask them to be quiet", 2)), g(c(1, "Tell her to rest today", 2), c(2, "Offer help", 2)), g(c(2, "Say everyone has moments like that", 3))] },
    8: { conversation: [g(c(3, "Say you are on her side", 2)), g(c(2, "Suggest getting back to work", 3), c(3, "Say it is not over yet", 3)), g(c(3, "Say the gift is for her", 3), c(1, "Say it is for Miwa", 3))], phone: phone(c(1, "Promise to cheer her on", 2), c(3, "Ask what else you can do", 2)) },
    "9A": { conversation: [g(c(3, "Say the trials were difficult", 3)), g(c(2, "Say the visits were for exams", null, "friendship"))], phone: phone(c(2, "Say you are glad you saw it through", 2)) },
    "9R": { conversation: [g(c(3, "Say the trials were difficult", 3)), g(c(1, "Admit you wanted to see her", null, "romance")), g(c(1, "Tell her you love her", 2, "romance")), g(c(1, "Say you are serious", 3, "romance"))], phone: phone(c(2, "Say she caught something too", 2)) }
  },
  "p5-ohya": {
    2: { conversation: [g(c(3, "Suggest Mishima may have information", 2)), g(c(2, "Say you are there for the article", 2))] },
    3: { conversation: [g(c(3, "Warn her not to jump to conclusions", 2)), g(c(3, "Ask whether the woman was falsely accused", 2))] },
    4: { conversation: [g(c(1, "Play along with the couple act", 2), c(2, "Ask her to keep it quiet", 2))], phone: phone(c(1, "Say she should leave the article to you", 2), c(2, "Remind her of the agreement", 2)) },
    5: { conversation: [g(c(2, "Call the accusation unforgivable", 3))], phone: phone(c(1, "Say you do not mind", 2)) },
    6: { conversation: [g(c(1, "Say the editor may dislike her", 2)), g(c(2, "Tell her to trust Kayo", 2)), g(c(1, "Encourage her determination", 2), c(2, "Praise her journalism", 2))], phone: phone(c(3, "Offer to gather more information", 2)) },
    7: { conversation: [g(c(3, "Suggest another way forward", 3), c(2, "Tell her not to be provoked", 3)), g(c(2, "Say she is charming already", 3))], phone: phone(c(1, "Encourage her to keep going", 2)) },
    8: { conversation: [g(c(2, "Say she looks tired", 2)), g(c(1, "Say this is unlike her", 3), c(2, "Urge her to pursue the truth", 3), c(3, "Offer to go with her", 3))], phone: phone(c(1, "Wish her luck", 2), c(2, "Tell her to be careful", 2)) },
    "9A": { conversation: [g(c(2, "Ask whether she is giving up", 2)), g(c(1, "Say you cannot leave her", 3), c(2, "Say you want to help", 3)), g(c(2, "Say the act was only for show", null, "friendship"))] },
    "9R": { conversation: [g(c(2, "Ask whether she is giving up", 2)), g(c(1, "Say you cannot leave her", 3), c(2, "Say you want to help", 3)), g(c(1, "Say you took the couple act seriously", null, "romance")), g(c(1, "Tell her you love her", null, "romance"))], phone: phone(c(1, "Say you wanted to hear her voice", 2), c(2, "Ask her not to leave you", 2)) }
  },
  "p5-shinya": {
    1: { conversation: [g(c(1, "Tell him to call when the game begins", 3))] },
    2: { conversation: [g(c(1, "Tell him not to compare you", 3)), g(c(2, "Criticize the rude employee", 2)), g(c(3, "Ask whether he admires them", 2)), g(c(1, "Say you feel the same", 3), c(2, "Offer to pass along the message", 3))], phone: phone(c(1, "Say you will work hard", 2), c(2, "Ask if that means you can beat him", 2)) },
    3: { conversation: [g(c(2, "Encourage him", 2))], phone: phone(c(1, "Say sure", 2)) },
    4: { conversation: [g(c(1, "Suggest Dr. Takemi can help", 2)), g(c(1, "Say he seems happy", 3))] },
    5: { conversation: [g(c(1, "Cheer him on", 2)), g(c(2, "Encourage him to get revenge", 2))], phone: phone(c(1, "Promise to cheer him on", 2), c(2, "Ask whether he can win", 2)) },
    6: { conversation: [g(c(3, "Say you believe in him", 3)), g(c(4, "Say not at all", 3))], phone: phone(c(1, "Promise not to tell", 2)) },
    7: { conversation: [] },
    8: { conversation: [g(c(1, "Say she is not like that", 2), c(2, "Ask if that is really what he thinks", 2)), g(c(1, "Say you believe in them", 3))] },
    9: { conversation: [g(c(1, "Say you are glad to hear it", 3)), g(c(1, "Say he has matured", 3), c(2, "Say it makes sense", 3)), g(c(3, "Say he wants to win at any cost", null))], phone: phone(c(1, "Any answer is fine", 2), c(2, "Any answer is fine", 2), c(3, "Any answer is fine", 2)) }
  },
  "p5-sojiro": {
    1: { conversation: [g(c(1, "Say you understand", 3))] },
    2: { conversation: [g(c(1, "Say you are making coffee", 2)), g(c(2, "Say the visitor seemed suspicious", 2)), g(c(1, "Joke that you want people to like you", 2))], phone: phone(c(1, "Say you understand", 2)) },
    3: { conversation: [g(c(1, "Answer with a medium-fine grind", 2)), g(c(2, "Ask whether something is wrong", 2))], phone: phone(c(1, "Say you are ready to work", 2), c(3, "Thank him in advance", 2)) },
    4: { conversation: [g(c(1, "Ask him to tell you more", 3)), g(c(2, "Call Sojiro's phone", 3))], phone: phone(c(1, "Say understood", 2)) },
    5: { conversation: [g(c(3, "Admit you are hooked", 3)), g(c(2, "Say she was unusual", 3)), g(c(1, "Say the recipe paid off", 2))], phone: phone(c(2, "Say Futaba needs balanced meals", 2)) },
    6: { conversation: [g(c(3, "Say everyone has their own way", 2)), g(c(3, "Tell the visitor to be quiet", 3)), g(c(1, "Say saving Futaba was right", 2))], phone: phone(c(3, "Offer to help if needed", 2)) },
    7: { conversation: [g(c(1, "Say he may be right", 2))], phone: phone(c(3, "Ask whether he feels like a real father", 2)) },
    8: { conversation: [g(c(2, "Suggest adding a curry dish", 3)), g(c(2, "Say you were protecting Futaba", 3))] },
    9: { conversation: [g(c(1, "Say living there is great", 3)), g(c(2, "Say he has a wonderful daughter", 3), c(3, "Congratulate him", 3))], phone: phone(c(1, "Praise Sojiro", 3), c(2, "Praise Futaba", 3), c(3, "Say they were already family", 3)) }
  },
  "p5-hifumi": {
    1: { conversation: [g(c(3, "Say you are lucky", 3))] },
    2: { conversation: [g(c(1, "Say the role sounds interesting", 2)), g(c(3, "Ask if she really wants to do it", 2))] },
    3: { conversation: [g(c(1, "Say the title describes her", 2)), g(c(2, "Ask whether she is having difficulty", 2))], phone: phone(c(1, "Accept the challenge", 2)) },
    4: { conversation: [g(c(1, "Say you did not mind", 2), c(3, "Blame the curry", 2)), g(c(2, "Say they are cool", 2))], phone: phone(c(1, "Say you would love to", 2), c(3, "Ask where to go next", 2)) },
    5: { conversation: [g(c(2, "Say the senior is scary", 2)), g(c(2, "Suggest she stop if it is too difficult", 2))], phone: phone(c(2, "Say she has a lot to handle", 2)) },
    6: { conversation: [g(c(2, "Ask if the interviews frustrate her", 2)), g(c(3, "Encourage her to do what she loves", 2), c(1, "Ask if she still enjoys shogi", 2))], phone: phone(c(2, "Say she is imagining things", 2)) },
    7: { conversation: [g(c(3, "Say it may come down to luck", 3)), g(c(2, "Say you believe in her", 3))] },
    8: { conversation: [g(c(1, "Say that strategy will not work", 2)), g(c(3, "Say you are glad her mother's heart changed", 3))] },
    "9A": { conversation: [g(c(1, "Encourage her to give it her all", 2)), g(c(3, "Call it a queenly decision", 3)), g(c(1, "Say you want to become stronger", null, "friendship"))], phone: phone(c(1, "Any response is fine", 2), c(2, "Any response is fine", 2), c(3, "Any response is fine", 2)) },
    "9R": { conversation: [g(c(1, "Encourage her to give it her all", 2)), g(c(3, "Call it a queenly decision", 3)), g(c(2, "Say you want to stay by her side", null, "romance")), g(c(1, "Say you want to date", null, "romance"))], phone: phone(c(1, "Any response is fine", 2), c(2, "Any response is fine", 2), c(3, "Any response is fine", 2)) }
  },
  "p5-yoshida": {
    1: { conversation: [g(c(3, "Offer to write down the schedule", 3))] },
    2: { conversation: [g(c(2, "Say you want to improve your public speaking", 2)), g(c(1, "Say you want to be a politician with firm principles", 2), c(3, "Admit you have not decided yet", 2)), g(c(1, "Say his advice was useful", 2))], phone: phone(c(1, "Say the speech helped", 2), c(2, "Say it helped somewhat", 2), c(3, "Say it changed your outlook", 2)) },
    3: { conversation: [g(c(1, "Say his message caught your attention", 2), c(2, "Praise his speaking ability", 2))], phone: phone(c(3, "Ask whether you will find your own conviction", 2)) },
    4: { conversation: [g(c(1, "Say you could not help reacting", 2))], phone: phone(c(1, "Say you will remember it", 2), c(3, "Say you will remember your roots", 2)) },
    5: { conversation: [g(c(3, "Say the media coverage does not matter", 3), c(1, "Say you think he has regained confidence", 2))] },
    6: { conversation: [g(c(3, "Say you do not really care", 3), c(1, "Say you support the idea", 2)), g(c(1, "Say you would decline the offer", 3), c(3, "Say you would leave it to chance", 2))], phone: phone(c(1, "Say you will keep his advice in mind", 2), c(3, "Say he makes a convincing argument", 2)) },
    7: { conversation: [g(c(1, "Advise him to turn down the offer", 2))] },
    8: { conversation: [g(c(3, "Say it is a difficult choice", 2)), g(c(1, "Tell him to hold on to his beliefs", 3))], phone: phone(c(1, "Promise not to forget what matters", 2), c(2, "Admit it is harder than it sounds", 2)) },
    9: { conversation: [g(c(1, "Encourage him to do his best", 3), c(3, "Admit that you are nervous for him", 2)), g(c(2, "Say his heart has changed", 2))] }
  },
  "p5-chihaya": {
    1: { conversation: [g(c(1, "Promise you will be there", 3))] },
    2: { conversation: [g(c(3, "Encourage the woman to stand up for herself", 3)), g(c(2, "Tell her to challenge her fate", 3)), g(c(2, "Tell her to open herself to change", 2))], phone: phone(c(1, "Confirm you are at home", 2)) },
    3: { conversation: [g(c(2, "Tell him to follow his heart", 3)), g(c(1, "Warn that thieves may take her away", 3))] },
    4: { conversation: [g(c(3, "Tell her to trust herself", 3))], phone: phone(c(2, "Say you did not do much", 2)) },
    5: { conversation: [g(c(1, "Praise her hard work", 3))] },
    6: { conversation: [g(c(3, "Say she is simply Chihaya", 3))], phone: phone(c(2, "Tell her to be honest with herself", 2)) },
    7: { conversation: [g(c(3, "Say you do not think she is terrible", 3))], phone: phone(c(2, "Ask whether she will be okay", 2), c(3, "Tell her to be careful", 2)) },
    8: { conversation: [g(c(2, "Say you already knew", 3)), g(c(1, "Say you are glad to hear it", 3), c(2, "Say she has good fortune", 3), c(3, "Say she is strong", 3)), g(c(2, "Say you are interested in older women", 3))], phone: phone(c(2, "Say her choices were her own", 2)) },
    "9A": { conversation: [g(c(2, "Say fate can still be changed", 3)), g(c(1, "Say you like having your fortune read", null, "friendship"))], phone: phone(c(1, "Say you are planning to do so", 2)) },
    "9R": { conversation: [g(c(2, "Say fate can still be changed", 3)), g(c(2, "Say you visit so you can be with her", null, "romance"))], phone: phone(c(1, "Say you wanted to hear her voice too", 2)) }
  },
  "p5-iwai": {
    1: { conversation: [g(c(3, "Ask what your first job will be", 3))] },
    2: { conversation: [g(c(3, "Ask how his cold is", 2), c(2, "Ask what you should do next", 2))] },
    3: { conversation: [g(c(1, "Say you always knew he was tough", 3)), g(c(3, "Remind him you made a deal", 3))] },
    4: { conversation: [g(c(3, "Ask where your reward is", 3))], phone: phone(c(1, "Agree with his concern", 2)) },
    5: { conversation: [g(c(2, "Call him pathetic", 3)), g(c(3, "Say you will stick around for the shop", 3))], phone: phone(c(1, "Agree with his reasoning", 2)) },
    6: { conversation: [g(c(2, "Say you were talking about girls", 3), c(3, "Keep it secret", 3)), g(c(3, "Suggest he should buy something", 3))], phone: phone(c(1, "Say talking comes easily because he is your age", 2), c(2, "Say you just listened", 2)) },
    7: { conversation: [g(c(2, "Agree that something seems wrong", 3)), g(c(2, "Call the other man clever", 3))], phone: phone(c(1, "Say you are ready", 2)) },
    8: { conversation: [g(c(2, "Say you did it all for Iwai", 3)), g(c(1, "Say you will forget it", 2), c(2, "Say you want to help", 2)), g(c(2, "Say you do not know", 2)), g(c(2, "Say you could consider it", 3), c(3, "Ask to be paid well", 3))], phone: phone(c(1, "Say understood", 2)) },
    9: { conversation: [g(c(3, "Ask whether he is sure the man is alive", 3)), g(c(1, "Tell him to be honest with his son", 3), c(3, "Tell him to trust his son", 3)), g(c(3, "Say his son is a cool kid", 3), c(1, "Praise the son's strong will", 3))], phone: phone(c(1, "Say like father, like son", 2), c(2, "Say family bonds go beyond blood", 2)) }
  },
  "p5-mishima": {
    2: { conversation: [g(c(1, "Tell him he has done a good job", 3)), g(c(2, "Say the role sounds cool", 3))], phone: phone(c(1, "Praise his hard work", 2)) },
    3: { conversation: [g(c(2, "Say the idea is good", 3)), g(c(2, "Say you are part of the fan community", 2), c(3, "Suggest telling the truth", 2)), g(c(1, "Say it is not his fault", 2))], phone: phone(c(1, "Say of course", 2), c(2, "Ask if he is serious", 2), c(3, "Encourage him to get it right next time", 2)) },
    4: { conversation: [g(c(1, "Choose steak", 3)), g(c(1, "Tell him he is amazing", 2))], phone: phone(c(1, "Agree", 2), c(3, "Say he will have better ideas", 2)) },
    5: { conversation: [g(c(3, "Ask whether the expensive item is for you", 3)), g(c(1, "Say self-protection is sensible", 2))], phone: phone(c(1, "Agree with his plan", 2)) },
    6: { conversation: [g(c(1, "Ask him to explain", 2), c(3, "Say he is excited", 2)), g(c(2, "Point out that rumors can be wrong", 2), c(3, "Say it is not your business", 2)), g(c(2, "Praise his work", 2))] },
    7: { conversation: [g(c(2, "Say he is reliable", 3)), g(c(1, "Say the plan sounds twisted", 2), c(2, "Tell him to calm down", 2)), g(c(3, "Suggest using the fan site", 3))], phone: phone(c(1, "Say the situation is worrying", 2), c(3, "Tell him this is his time to shine", 2)) },
    8: { conversation: [g(c(1, "Say you are not leaving", 3)), g(c(1, "Ask whether he will accept that", 2), c(2, "Tell him to believe in himself", 2), c(3, "Say the others are the real losers", 2)), g(c(3, "Ask whether the whole thing was an act", 3), c(2, "Say he looked cool", 3))], phone: phone(c(1, "Reassure him he will be fine", 2), c(3, "Tell him he has got this", 2)) },
    9: { conversation: [g(c(2, "Recognize how courageous he was", 3), c(3, "Say you are glad he is safe", 2))], phone: phone(c(1, "Notice the confidence in his eyes", 2)) }
  },
  "p5-maruki": {
    2: { conversation: [g(c(1, "Remind him you made a deal", 2), c(2, "Admit you feel nervous", 2)), g(c(1, "Say his explanation sounds right", 3)), g(c(1, "Accept the gift", 2))] },
    3: { conversation: [g(c(1, "Acknowledge the progress", 2), c(3, "Credit his work", 2)), g(c(1, "Say of course", 2), c(2, "Refer to your agreement", 2)), g(c(1, "Say pain can be necessary", 2), c(2, "Say it can lead to new love", 2)), g(c(1, "Ask whether it helped", 2), c(2, "Tell him not to worry", 2))], phone: phone(c(1, "Praise his work", 2)) },
    4: { conversation: [g(c(1, "Agree that cats have sharp claws", 3)), g(c(3, "Ask whether that is his research", 3)), g(c(1, "Praise the plan", 2), c(2, "Say he is kind", 2)), g(c(1, "Say it sounds fun", 3))], phone: phone(c(1, "Say your schoolwork is fine", 2), c(2, "Say it is part of your agreement", 2)) },
    5: { conversation: [g(c(1, "Say the food looks great", 3)), g(c(3, "Agree with his observation", 3)), g(c(1, "Say your senses were mistaken", 2), c(2, "Say the taste matters most", 2)), g(c(2, "Agree with his point", 2))], phone: phone(c(1, "Say you do not mind", 2), c(3, "Say it was thought-provoking", 2)) },
    6: { conversation: [g(c(1, "Offer to help him talk it through", 3)), g(c(3, "Tell him to give up", 2))], phone: phone(c(1, "Tell him to calm down", 2), c(2, "Ask what is happening", 2)) },
    7: { conversation: [g(c(1, "Praise his dedication", 3), c(3, "Ask whether he is a fan", 2)), g(c(1, "Say you have no idea", 3), c(2, "Ask whether he means removing them", 3)), g(c(1, "Refer to a change of heart", 3)), g(c(2, "Say the theory sounds far-fetched", 3), c(3, "Say it is intriguing", 3))] },
    8: { conversation: [g(c(2, "Ask what he means", 3), c(1, "Politely decline more cookies", 2)), g(c(1, "React enthusiastically to the buffet invitation", 3), c(2, "Ask if he can afford it", 2), c(3, "Say you prefer sushi", 2)), g(c(1, "Thank him for the meal", 3), c(3, "Comment on the spread", 2)), g(c(3, "Say you have made a deal", 3), c(1, "Explain that you are a student", 2)), g(c(1, "Congratulate him", 3), c(2, "Tell him well done", 3)), g(c(1, "Say you would congratulate him", 2), c(2, "Suggest celebrating", 2))], phone: phone(c(1, "Say he is a good friend", 2)) },
    9: { conversation: [g(c(1, "Say you will miss these meetings", 3), c(2, "Ask whether the agreement is over", 2), c(3, "Wish him well", 2))] }
  }
};

export const P5R_ANSWER_TEXT_NOTES = {
  wording: "Choice text is paraphrased for this website; each option number identifies the matching in-game menu position.",
  points: "Point values assume a Persona matching the Confidant's Arcana is in the player's stock. Without it, some values are lower.",
  coverage: "The guide lists affinity-relevant answers for the main Confidant scenes and Royal phone follow-ups. Story-only ranks, automatic ranks, and special non-dialogue progression are explicitly identified. Lower-value alternatives are shown where useful to distinguish the best answer.",
  phone: "Phone answers are Royal-specific and are kept separate from the main hangout choices."
};
