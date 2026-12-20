// Manners and etiquette: learning plans (for the parent, then for each stage) and the teaching highlights page.
// Sources are listed in research/sources.md (section: Manners and etiquette). General guidance, not medical advice.
window.BP = window.BP || {};

// Learning plans. Start with you, then the plan for your child's stage. Each item: a step for about a week, the scenarios to practise (ids from data/scenarios_4.js), and how you will know it is working.
BP.plans = [
  { id: 'plan-you', stage: 'all', icon: '🪞', name: 'Start with you (4 weeks)',
    goal: 'Understand and improve your own manners before you teach your child\'s. Change one habit at a time, and let your child see it.',
    items: [
      { t: 'Notice for one week', d: 'Each evening, write down three times you said please, thank you or sorry, and three times you interrupted, snapped or talked over someone. No judging.', scen: [], check: 'A list with at least one entry in each column.' },
      { t: 'Pick one habit to change', d: 'Choose one from your list, such as interrupting, a sharp tone, or forgetting to thank people. Write it as a positive action: "I wait until the other person finishes."', scen: [], check: 'One habit, written as something you will do.' },
      { t: 'Make one repair', d: 'If you have been short with someone, go back and apologise in three parts: what you did, how it felt for them, what you will do next time.', scen: ['manners-10'], check: 'One real apology, short and sincere.' },
      { t: 'Thank someone each day, specifically', d: 'Name one real thing each day: "Thank you for holding the door. It made the walk easier."', scen: ['manners-09'], check: 'Seven specific thank-yous in one week.' },
      { t: 'Read the teaching page, then choose', d: 'Open "How to teach manners" and choose the one practice you will try first with your child, and the day you will start.', scen: [], check: 'You can say which practice, and when.' }
    ] },

  { id: 'plan-k', stage: 'K', icon: '🌱', name: 'Kindergarten: one word at a time (6 weeks)',
    goal: 'Build a few words and habits that they say without being told. Keep each week to one target, and praise the attempts.',
    items: [
      { t: 'Week 1: "please" when asking', d: 'Choose one word: please. Model it out loud about ten times a day. Prompt with "What do we say?" only when needed, then wait a few seconds.', scen: ['manners-01', 'manners-02'], check: 'They use please with a prompt about half the time.' },
      { t: 'Week 2: "thank you" when receiving', d: 'Add thank you. Say it first so they hear it, and praise each attempt, even a half one.', scen: ['manners-01', 'manners-08'], check: 'They say thank you after they receive something, with a prompt.' },
      { t: 'Week 3: greetings they can choose', d: 'Offer three greetings: a wave, a high five, or a hug if they want one. Rehearse one before a visit.', scen: ['manners-03', 'manners-06'], check: 'They greet a visitor in one of the ways they chose.' },
      { t: 'Week 4: the one-minute finger', d: 'Teach the finger signal for "I\'ll be with you in one minute." Use it on the phone, at the table and at the door.', scen: ['manners-07'], check: 'They wait for about a minute without a loud interruption.' },
      { t: 'Week 5: turns with a timer', d: 'Share one toy with a timer, and a handover when it rings.', scen: ['manners-04'], check: 'They hand the toy over at the timer, with a prompt.' },
      { t: 'Week 6: table basics', d: 'One habit at a time: napkin on the lap, sit with the bottom on the chair, take turns to talk.', scen: ['manners-05'], check: 'Two or three dinners in a row with that habit.' }
    ] },

  { id: 'plan-12', stage: '12', icon: '🌿', name: 'Grades 1 to 2: why it matters (6 weeks)',
    goal: 'Explain the reason once, then build the habits they can own: thank-yous, real apologies, waiting, and kind words.',
    items: [
      { t: 'Week 1: the reason, once', d: 'Say briefly: "Manners help people feel good around you." Ask what they think it means. Listen.', scen: ['manners-09'], check: 'They can say one reason in their own words.' },
      { t: 'Week 2: thank-you cards', d: 'For one gift or kindness, make a card or drawing together, with their own words.', scen: ['manners-08', 'manners-09'], check: 'One card sent or given within a few days.' },
      { t: 'Week 3: apologies that mean something', d: 'Use three parts: what I did, how it hurt, what I will do next time. Accept a simple honest sorry.', scen: ['manners-10'], check: 'One apology with all three parts, with coaching.' },
      { t: 'Week 4: waiting and interrupting', d: 'Practise a queue and the finger signal in real places. Praise the wait, not just the outcome.', scen: ['manners-13', 'manners-07'], check: 'Waits in one queue and one conversation without a prompt.' },
      { t: 'Week 5: greeting the host', d: 'Before a visit, role-play the door. On leaving, thank the host for one specific thing.', scen: ['manners-14'], check: 'Says hello and thanks the host at one visit.' },
      { t: 'Week 6: kind words about others', d: 'Each day, name one kind thing they said about someone. Talk about name-calling as a line you do not cross.', scen: ['manners-12', 'manners-16'], check: 'They choose a kinder word at least once when they would have used a harsh one.' }
    ] },

  { id: 'plan-35', stage: '35', icon: '🌳', name: 'Grades 3 to 5: manners as respect (6 weeks)',
    goal: 'Treat manners as respect for other people, and practise the adult moments: speaking, calling, disagreeing, and being a good guest.',
    items: [
      { t: 'Week 1: ask what matters, and why', d: 'Have a ten-minute talk. Ask them to list five manners that matter to them, and why. Don\'t correct the list.', scen: ['manners-17'], check: 'They give at least three reasons in their own words.' },
      { t: 'Week 2: speaking to adults', d: 'Let them order at a counter or say hello to a shop assistant first. Rehearse the words.', scen: ['manners-18', 'manners-22'], check: 'Orders or greets an adult on their own once.' },
      { t: 'Week 3: a real phone call', d: 'Write the words on a card: greeting, name, request, thank you. Make one low-stakes call together, with you nearby.', scen: ['manners-21'], check: 'One call made by them, with the card.' },
      { t: 'Week 4: respectful disagreement', d: 'Plan one calm question for a coach or teacher. Practise it, then let them ask it at a good time.', scen: ['manners-24', 'manners-17'], check: 'Asks one respectful question in a suitable moment.' },
      { t: 'Week 5: being a good guest', d: 'Agree three guest rules before a sleepover or visit: ask before using things, tidy up, thank the host. Plan the message for running late.', scen: ['manners-20', 'manners-23'], check: 'Follows the three rules and sends a message if late.' },
      { t: 'Week 6: manners online and at the table', d: 'Use the test "Would I say it to their face?" for messages. Agree a phone rule for meals and check it weekly.', scen: ['manners-19', 'manners-15'], check: 'The phone rule is kept at most meals.' }
    ] }
];

// Teaching highlights. Each one: the rule, why (with its source), what to do, what to avoid.
// The evidence is mixed: most manners-specific advice comes from age guides and parenting blogs. The research behind it is strongest for praise, modeling and parent training in general.
BP.teach = [
  { t: 'Model it first, every day', rule: 'Children copy what adults do more than what they say.',
    why: 'Babies who watched an adult help someone were more likely to help themselves (SRCD, 16-month-olds). A longitudinal study of 9 to 14-year-olds linked parental warmth and consistent rules with later prosocial behaviour.',
    do: ['Say please and thank you to your child, to staff and to other drivers.', 'Let your child hear you apologise, briefly and sincerely.', 'Start with your own habits: the plan "Start with you" is the first step.'],
    avoid: 'Correcting a child for interrupting while you interrupt them.',
    src: [{ t: 'SRCD: modeling helping helps 16-month-olds', u: 'https://www.srcd.org/news/modeling-prosocial-behavior-increases-helping-16-month-olds' }, { t: 'Parents or peers? Predictors of prosocial behaviour (longitudinal study)', u: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6817951/' }] },

  { t: 'Teach the why, in their language', rule: 'Manners are a way of showing consideration. Children need the reason, not only the rule.',
    why: 'Age guides agree that by about eight or nine children want to know why a manner matters. Emily Post\'s children\'s training is also organised around age, not a single list.',
    do: ['Give one reason, briefly: "When you interrupt, Grandma loses her thought."', 'Ask what they think the other person feels.', 'Let them explain it back in their own words.'],
    avoid: '"Because I said so." Or a long lecture on the reason.',
    src: [{ t: 'Emily Post Institute: children\'s etiquette training by age', u: 'https://emilypost.com/training-and-services/childrens-etiquette-train-the-trainer' }, { t: 'An age-by-age guide to good manners for kids', u: 'https://www.mylittlemoppet.com/guide-to-good-manners-for-kids/' }] },

  { t: 'Start with one or two words, not ten rules', rule: 'Teach a small set, one target at a time, and practise it until it is easy.',
    why: 'Age guides repeatedly warn that too many rules at once overwhelm children and make correction harder to follow. Repetition with an adult works better than telling.',
    do: ['Pick one target for one or two weeks: please when asking, for example.', 'Repeat it in real moments, many times, in short bursts.', 'Add the next target only when the first is easy.'],
    avoid: 'A list of ten rules said at the front door.',
    src: [{ t: 'How to teach children good manners, by age (without nagging)', u: 'https://www.navparent.com/post/how-to-teach-children-good-manners-by-age-without-nagging' }] },

  { t: 'Model, prompt, praise', rule: 'Show the behaviour, give a gentle prompt if needed, then praise the attempt straight away.',
    why: 'Incredible Years parent training teaches parents to model social skills, prompt social communication and praise it. A meta-analysis of its parent training links praise and natural or logical consequences to stronger effects.',
    do: ['Model the words out loud, many times.', 'Prompt with a hint ("What do we say?"), then wait a few seconds before you help.', 'Praise right away, with what they did. Fade the prompts as the habit grows.'],
    avoid: 'Prompting every time, forever. The aim is for the prompt to disappear.',
    src: [{ t: 'Teaching parents to teach their children to be prosocial (LDOnline)', u: 'https://www.ldonline.org/ld-topics/classroom-management/teaching-parents-teach-their-children-be-prosocial' }, { t: 'Meta-analysis of the Incredible Years parent training', u: 'https://www.sciencedirect.com/science/article/abs/pii/S0272735813000949' }] },

  { t: 'Praise specifically, and close to the moment', rule: 'Say exactly what they did well, soon after, with warmth. Praise the positive opposite of the problem.',
    why: 'An individual-participant meta-analysis of 14 European trials found that parents who used more praise saw their children\'s conduct problems improve, with no evidence of harm. A review of praise research reports that praising good manners is linked to better social skills in preschoolers (a secondary summary).',
    do: ['"You waited for me to finish. That helped."', 'Praise the small step, not only the finished job.', 'Ask older children how they like praise. Some prefer quiet praise to praise in front of others.'],
    avoid: 'Comparing them with a sibling or a classmate. Empty praise such as "good boy" with nothing specific.',
    src: [{ t: 'Parent praise and child conduct: individual-participant meta-analysis (PubMed)', u: 'https://pubmed.ncbi.nlm.nih.gov/28696032/' }, { t: 'The effects of praise: 7 evidence-based tips (Parenting Science)', u: 'https://parentingscience.com/effects-of-praise/' }] },

  { t: 'Rehearse before, talk through after', rule: 'Practise the words and the plan before a visit or outing. Debrief afterwards, calmly.',
    why: 'Role play and a short debrief after each event are standard parts of parent social-skills training. A pretend restaurant game lets a parent model greeting and then switch roles so the child practises the same skill.',
    do: ['Two minutes at home: "We\'re going to a party. Who will we see? What will you say?"', 'Swap roles: you are the guest, they are the host.', 'Afterwards: what went well, and what will we try next time?'],
    avoid: 'A first rehearsal in front of guests, or a debrief that becomes a list of mistakes.',
    src: [{ t: 'Stepping Stones School: 7 simple ways to teach manners and etiquette', u: 'https://www.steppingstoneschool.com/blog/polite/' }, { t: 'LDOnline: role play and social skills debriefing', u: 'https://www.ldonline.org/ld-topics/classroom-management/teaching-parents-teach-their-children-be-prosocial' }] },

  { t: 'Correct privately and briefly', rule: 'Keep corrections quiet, short and calm. Don\'t shame a child in front of others.',
    why: 'In a meta-analysis of parent training, natural and logical consequences are linked to stronger effects. The practical rule from the Kazdin notes in the toolkit is to keep them mild, brief and followed by a fresh start. Public shaming is not part of that advice.',
    do: ['Agree a private cue for dinners and visits, such as a touch on the arm or a word you both know.', 'Say it once, quietly, then move on.', 'Give a fresh start straight after: "Let\'s try again."'],
    avoid: 'Correcting a child in front of guests, or a long speech about how embarrassing it was.',
    src: [{ t: 'Meta-analysis of the Incredible Years parent training (praise, consequences)', u: 'https://www.sciencedirect.com/science/article/abs/pii/S0272735813000949' }] },

  { t: 'Be consistent, and warm', rule: 'Agree a few family rules and keep them for everyone who cares for your child. Stay warm when you enforce them.',
    why: 'A longitudinal study of 9 to 14-year-olds linked parental warmth, communication and consistent rule-setting with later prosocial behaviour. It linked strict, rigid control negatively.',
    do: ['Agree three family manners rules. Write them where everyone can see them.', 'Tell grandparents and teachers the same rule, so the child meets one set of expectations.', 'Stay flexible on the details: a formal dinner is not a picnic.'],
    avoid: 'Rules nobody can keep, or a rule that applies only when you are watching.',
    src: [{ t: 'Parents or peers? Predictors of prosocial behaviour (longitudinal study)', u: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6817951/' }] },

  { t: 'Expect slips, and repair them', rule: 'Children will forget. The lesson is in the repair: name it, own it, do the next right thing.',
    why: 'Becky Kennedy\'s repair approach works for children too: name what happened, take responsibility, and say what will change. A forced sorry without a fix teaches the word, not the repair.',
    do: ['Ask: "What can you do to make it right?"', 'Give one action along with the word: a card, a shared task, a kind act.', 'Repair your own slips in front of them, briefly.'],
    avoid: 'A forced "sorry" with nothing after it.',
    src: [{ t: 'Becky Kennedy: the single most important parenting strategy (TED)', u: 'https://www.ted.com/talks/becky_kennedy_the_single_most_important_parenting_strategy' }] },

  { t: 'Match the expectation to the age', rule: 'Teach the manners that suit this age, and let the rest wait.',
    why: 'Emily Post\'s children\'s training is organised by age bands: 2 to 4, 5 to 7, 8 to 12 and teenagers. Practical guides place table basics from about three, and conversation and phone manners in the older years.',
    do: ['Use the stage plans: kindergarten, grades 1 to 2, grades 3 to 5.', 'Expect consistency to come slowly. A five-year-old is not yet a reliable table companion.', 'Move the expectations up one step when the current one is easy.'],
    avoid: 'Expecting a seven-year-old to hold a conversation at a formal dinner all evening.',
    src: [{ t: 'Emily Post Institute: children\'s etiquette training by age', u: 'https://emilypost.com/training-and-services/childrens-etiquette-train-the-trainer' }, { t: 'Emily Post: top table manners for kids', u: 'https://emilypost.com/advice/top-table-manners-for-kids' }] },

  { t: 'Start with yourself', rule: 'Children see your manners before they hear your lessons. Improve your own first, and let them see it.',
    why: 'Children learn social behaviour by observing the adults around them, and the research on modelling supports this. The practical advice is simple: make your own habit visible, then ask for it.',
    do: ['Work through the four weeks of "Start with you" before you start the child\'s plan.', 'Say one of your own changes aloud to your child.', 'Let them see you apologise, thank people and wait your turn.'],
    avoid: 'Asking for a manner you do not show yourself.',
    src: [{ t: 'SRCD: modeling helping helps 16-month-olds', u: 'https://www.srcd.org/news/modeling-prosocial-behavior-increases-helping-16-month-olds' }] }
];
