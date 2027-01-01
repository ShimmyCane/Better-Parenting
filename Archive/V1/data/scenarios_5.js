// Scenarios, part 5: family routines (meals, car rides, body space, a family stop word, own worlds, game night). General situations; no family details.
(function () {
  var S = BP.S;

  // ---------- Manners: meals ----------
  S('family-01', 'Won\'t sit down to eat', 'K 12', 'manners',
    'Dinner is ready. Your child is still playing, and every call to the table turns into a negotiation. Once seated, they get up after two bites.',
    'A meal is a long, boring sit for a child who would rather move. The fight is about transition and attention, not food. Make the sitting short, clear and predictable first.',
    ['Give a warning two minutes before dinner, then say the plan: "We sit for five minutes together."', 'Sit down yourself first, and start eating. Let them come to you.', 'Use a timer they can see. Praise each minute they stay seated, out loud.'],
    'Dinner is on. We sit together for five minutes, then you can go. Thank you for sitting with us.', 'Get to this table right now or you\'re not eating at all.', 'Each week, add one minute to the sit, as long as it is going well. Stop at the first sign of a fight and go back a step.', 'setup whenthen praise');
  S('family-02', 'Silent or distracted at the table', 'K 12 35', 'manners',
    'Everyone is at the table, but talk is one-word answers. Your child wants a toy or a screen, and nobody has much to say.',
    'Shared talk is a skill, and it needs starting points. A small set of questions makes the meal something to look forward to, and gives quieter children a way in.',
    ['Pick one card or question each dinner, such as "What was the best part of your day?"', 'Answer first, briefly, so they hear how it is done.', 'Praise any full answer, and any question they ask back.'],
    'My best bit was the bus. What was yours? Tell me one thing that made you laugh today.', 'Just eat. Nobody wants to hear about your day.', 'Let them write or choose the next card. Keep one toy or none at the table, agreed in advance.', 'mpp praise');

  // ---------- Manners: the car ----------
  S('family-03', 'Fighting and boredom on a long car ride', 'K 12 35', 'out',
    'On a long drive your children argue over space, the window and who is touching whom. Every few minutes someone shouts from the back.',
    'A car is a small, long space with nowhere to go. Most fights come from boredom and a lack of role, not from bad character. Set the rules before the wheels turn.',
    ['Before the trip, say the car rules: space is yours, hands and feet stay in your own seat.', 'Give a job: count the cows, track the route, or start a story chain.', 'When a rule breaks, calmly name it once, then go back to the game.'],
    'Car rule: hands and feet stay on your own seat. Who wants to start the story?', 'If you don\'t stop, we\'re turning around.', 'Make a travel game box for the car, with two or three games that work in a small space. Praise the stretches that went well.', 'setup conseq praise');

  // ---------- Body space and play fights ----------
  S('family-04', 'Rough play that starts to hurt', 'K 12', 'sibs',
    'Their play fight turns into kicking and pushing. One child is crying and the other says "I was only joking".',
    'Rough play is normal, and children often cannot tell when it has crossed a line. The first job is to stop the hurt, then make the line visible.',
    ['Stop the play calmly and separate them for a minute. Check the hurt one first.', 'Name it simply: "Kicking hurts. The play is over for now."', 'Later, agree a clear signal for the moment a game is no longer fun for one person.'],
    'Stop. Someone got hurt, so the game is over. Let\'s check you\'re OK.', 'You two are always fighting. Both of you, go to your rooms.', 'Set up rough-and-tumble play with rules, such as no kicking, and a stop word that both must obey. Praise the games that stop on time.', 'calmplan coach');
  S('family-05', 'Keeping hands and bodies to themselves', 'K 12', 'sibs',
    'You have asked for space and hands to yourself many times today. The poking, leaning and grabbing continues, and you are running out of patience.',
    'Body boundaries are hard at this age because the body is fast and the rule is abstract. A short, repeated rule works better than a long lecture, and your own calm is part of the rule.',
    ['Say the rule in one line, with a picture if it helps: "Hands and feet to yourself."', 'Show the space you want: an arm\'s length, a spot on the sofa.', 'Praise a moment of keeping space, even a short one.'],
    'Hands and feet are yours. Show me your space. Thank you for keeping it.', 'Stop touching your brother or I\'ll never let you play again!', 'Practise a "space bubble" game in calm moments. Give the children a turn to be the one who asks for space.', 'command mpp');
  S('family-06', 'Holding the boundary when you are worn out', '35', 'you',
    'You have asked your children to stop and keep their space several times. You feel tired, the rule has slipped, and you snap at them to stop being so physical.',
    'Holding a boundary is hard for the adult too. Your calm is the first tool. When it runs out, it is still possible to repair and reset.',
    ['Pause. Breathe out slowly, and drop your voice.', 'Say the rule once, in one calm sentence.', 'If you snapped, repair later: "I got frustrated and shouted. I\'m going to stay calm, and I need you to keep your hands to yourselves."'],
    'I\'m getting tired. I need you to keep your hands to yourselves. Thank you.', 'Look what you made me do.', 'Notice what drains you. Plan a short break in the day, so the rule has a calm adult to back it.', 'pause repair');

  // ---------- A family stop word ----------
  S('family-07', 'Using a family word to say "I\'m mad"', '12 35', 'feel',
    'Your child is furious and their voice rises. They are not yet able to say the feeling in words, and they lash out at the nearest person.',
    'A signal word lets a child say the feeling without the fight. It works best when it is agreed in calm times and used by everyone, including adults.',
    ['Say the family word calmly for them, or hold up the agreed card: "You\'re mad. Use the word."', 'Give space and a chance to calm down with the plan you already agreed.', 'When they use the word, stop, listen and praise it straight away.'],
    'You can use the word. I hear that you\'re mad. I\'m listening.', 'Stop shouting right now or no treats.', 'Pick the family word together in a calm moment, such as "Pickles" or "Red light". Practise it as a game. Everyone, including adults, uses the word when they are mad.', 'coach calmplan praise');

  // ---------- Their own world ----------
  S('family-08', 'Wants you to play, all the time', 'K 12 35', 'sibs',
    'Your child keeps asking you to join their game, and you feel you cannot finish anything. Each request is a little different, and each one is urgent.',
    'Children need some play that is theirs alone, built around their own ideas. A small own world, with a notebook or box for characters and stories, gives them a place to go.',
    ['Give them a box or notebook labelled as theirs, with a few characters and a map.', 'Set a few minutes of one-on-one time each day, where they lead and you follow.', 'Ask the story question: "What happens next in your world?" then let them answer.'],
    'This is your world. Tell me what happens next, and I\'ll listen.', 'Not now, I\'m busy. Go and play by yourself.', 'Each week, add one piece: a new character, a place, a problem to solve. Build the story together, a little at a time.', 'special praise');

  // ---------- Game night ----------
  S('family-09', 'Setting up a weekly family game night', 'K 12 35', 'sibs',
    'Your family does not have a shared time that is just for fun. Evenings are rushed, and screens fill the gaps.',
    'A regular ritual gives children something to look forward to and a shared, low-pressure time to talk and play. Keep it simple and fixed, so it happens every week.',
    ['Choose one night and one time each week, and say it out loud as a rule.', 'Let each child choose a game, taking turns, and play the game through.', 'Praise good sportsmanship: a good game, a turn taken, a loss handled calmly.'],
    'It\'s game night. Your turn to choose, then we play together. Good game, everyone.', 'We never do anything fun as a family.', 'Keep a list of games everyone enjoys, and rotate the chooser each week. Ask the children to help with the snack.', 'setup praise');
})();
