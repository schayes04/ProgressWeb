// Free calculators, English (US). The source for every other locale.
// Page copy can carry the resolution tokens ({money:5000}, {distance:1000},
// {weight:20|10}, {volume:64|2000}, {n:7200}, {date:12-31}), filled in for each
// locale at build time. Result strings keep {placeholders} that the page script
// fills in with the visitor's numbers. Water guidance cites the US National
// Academies (2004); weight guidance follows the NHS and the CDC, as on the
// resolution pages. No prices and no free-versus-Premium.

import type { CalculatorsContent } from '../types';

const content: CalculatorsContent = {
  hub: {
    meta: {
      title: 'Free Goal Calculators: Savings, Debt, Reading and More | Progress',
      description: 'Free calculators for your goals: how much to save, when you’ll be debt-free, pages a day, weekly running distance, water a day and your goal weight date.',
    },
    name: 'Calculators',
    h1: 'Free goal calculators',
    intro: 'Turn a goal into a plan. Each calculator works out what it takes each month, week or day, and shows how to track it in Progress.',
    resolutionsTitle: 'Planning your New Year’s resolutions?',
    resolutionsBody: 'Each calculator pairs with a resolution template, with the values to enter in Progress and tips to stick with it.',
    resolutionsLink: 'See the resolution templates',
    ctaTitle: 'Reach your goals with Progress',
    ctaBody: 'Progress for iPhone, iPad and Mac.',
  },

  fromResolutions: {
    title: 'Work out your own numbers',
    body: 'Free calculators for saving, paying off debt, reading, running, drinking water and reaching a goal weight.',
  },

  savings: {
    meta: {
      title: 'Savings Goal Calculator: How Much to Save a Month | Progress',
      description: 'Work out how much to save each month, week and day to reach your savings goal by a date, with or without interest. Then track it in Progress.',
    },
    name: 'Savings goal calculator',
    card: 'How much to save each month to reach a goal by a date',
    h1: 'Savings goal calculator',
    intro: 'Enter how much you want to save and when you need it. See what it takes each month, week and day, and set up a tracker to get there.',
    templateCta: 'Work out your own savings plan with the calculator',
    trackBody: 'Add a tracker with these values. Progress shows how much to put aside each day, updates it every time you log a deposit, and tells you whether you’re on track.',
    howTitle: 'How the calculator works',
    how: [
      'It takes what’s left to save, your goal minus what you’ve already saved, and spreads it over the time until your goal date. Saving {money:5000} from {date:01-01} to {date:12-31} works out to about {money:417} a month, {money:96} a week or {money:14} a day.',
      'Add an interest rate, and the calculator assumes interest is paid monthly and stays in the account, so you need to put in a little less. Amounts are rounded up, so you finish on time.',
    ],
    faq: [
      { q: 'How much should I save each month?', a: 'Take your goal, subtract what you’ve already saved, and divide by the months you have left. The calculator does this for you, and shows the weekly and daily amounts too, which can feel easier to manage.' },
      { q: 'How do I save {money:5000} in a year?', a: 'Put aside about {money:417} a month, {money:96} a week or {money:14} a day. An automatic transfer on payday makes saving the default, and a tracker in Progress shows whether you’re ahead or behind.' },
      { q: 'What if I start late or miss a month?', a: 'Change the start date, and the calculator works out the new amount from the time you have left. In Progress, the daily pace updates every time you log, so you always know what it takes to catch up.' },
    ],
    fields: {
      goal: 'Savings goal',
      saved: 'Saved so far',
      rate: 'Interest rate',
      rateHint: 'The yearly rate (APY) on your savings account.',
    },
    out: {
      label: 'Save each month',
      sentence: 'Save {month} a month, starting {start}, to reach {goal} by {due}.',
      interest: 'Interest earned',
      done: 'You’ve already saved {goal}. Time for a bigger goal?',
    },
  },

  debt: {
    meta: {
      title: 'Debt Payoff Calculator: Snowball vs Avalanche | Progress',
      description: 'Compare the debt snowball and avalanche methods: see when you’ll be debt-free, how much interest you’ll pay and which debt to pay off first.',
    },
    name: 'Debt payoff calculator',
    card: 'Snowball or avalanche: when you’ll be debt-free',
    h1: 'Debt payoff calculator: snowball vs avalanche',
    intro: 'List your debts and what you can pay each month. See when you’ll be debt-free with each method, how much interest you’ll pay, and which debt to tackle first.',
    templateCta: 'Compare snowball and avalanche with the debt payoff calculator',
    trackBody: 'Add a tracker with these values and log each payment as you make it. Progress shows how far you’ve come and whether you’re on track for your debt-free date. Rather follow each debt on its own? Add one tracker per debt and group them in a category.',
    howTitle: 'Snowball or avalanche?',
    how: [
      'Both methods pay the minimum on every debt and put the rest of your monthly budget toward one debt at a time. When that debt is gone, its payment rolls over to the next one, so you pay the same amount each month until you’re debt-free.',
      'The snowball method pays off the smallest balance first. You clear your first debt sooner, and those quick wins help many people keep going. The avalanche method pays off the highest interest rate first, so you pay less interest overall.',
      'The calculator adds each debt’s interest monthly and assumes you don’t borrow more. Your lender’s exact figures may differ a little.',
    ],
    faq: [
      { q: 'What is the debt snowball method?', a: 'You pay the minimum on every debt and put any extra money toward the smallest balance. Once it’s paid off, its payment rolls over to the next smallest, so your payments grow like a snowball.' },
      { q: 'What is the debt avalanche method?', a: 'You pay the minimum on every debt and put any extra money toward the debt with the highest interest rate. It costs the least in interest, because the most expensive debt goes first.' },
      { q: 'Which method is better?', a: 'The avalanche method costs the same or less in interest. The snowball method gives you quicker wins. The best method is the one you’ll stick with, so if the difference in interest is small, the early wins may be worth it.' },
    ],
    fields: {
      debts: 'Your debts',
      name: 'Name',
      balance: 'Balance',
      rate: 'Interest rate',
      minimum: 'Minimum payment',
      samples: ['Credit card', 'Car loan', 'Personal loan'],
      newName: 'Debt {n}',
      add: 'Add a debt',
      remove: 'Remove {name}',
      extra: 'Extra payment each month',
      extraHint: 'On top of your minimum payments.',
    },
    out: {
      budget: 'You pay {amount} a month in total.',
      snowball: 'Snowball',
      snowballHint: 'Smallest balance first',
      avalanche: 'Avalanche',
      avalancheHint: 'Highest interest rate first',
      debtFree: 'Debt-free',
      time: 'Time',
      interest: 'Total interest',
      first: 'First debt paid off',
      order: 'Order',
      saves: 'The avalanche method saves you {amount} in interest.',
      sooner: 'The snowball method pays off your first debt {time} sooner.',
      same: 'Both methods pay off these debts in the same order, so they work out the same.',
      never: 'These payments don’t cover the interest, so the balance keeps growing. Raise the extra payment or the minimum payments.',
      tooLong: 'At these payments it would take more than 50 years. Try a bigger extra payment.',
      incomplete: 'Enter a balance, an interest rate and a minimum payment for each debt.',
    },
  },

  reading: {
    meta: {
      title: 'Reading Goal Calculator: How Many Pages a Day? | Progress',
      description: 'Find out how many pages a day it takes to reach your reading goal, whether that’s 12, 24 or 52 books this year, and how long that is each day.',
    },
    name: 'Reading goal calculator',
    card: 'Pages a day to reach your book goal',
    h1: 'Reading goal calculator',
    intro: 'Enter how many books you want to read and by when. See how many pages a day it takes, how long that is, and how often you’ll finish a book.',
    templateCta: 'Work out your daily pages with the reading goal calculator',
    trackBody: 'Add a tracker with these values and tap the quick action each time you finish a book. Progress shows whether you’re ahead of your reading goal or need to pick up the pace.',
    howTitle: 'How the calculator works',
    how: [
      'It multiplies the books you have left by their average length, then divides the pages by the days until your goal date. Reading 24 books of 300 pages in a year is {n:7200} pages, or about 20 pages a day.',
      'Reading time comes from your reading speed. 40 pages an hour is a relaxed pace for a typical novel; time yourself for ten minutes to find your own.',
    ],
    faq: [
      { q: 'How many pages a day to read 52 books a year?', a: 'About 43 pages a day, if your books average 300 pages. At 40 pages an hour, that’s a little over an hour a day.' },
      { q: 'How many books can I read in a year?', a: 'Reading 20 pages a day adds up to about 24 books of 300 pages a year. Ten pages a day is about 12 books.' },
      { q: 'Do audiobooks count?', a: 'It’s your goal, so you decide. Many readers count them. Log them in the same tracker, or add a second one for listening.' },
    ],
    fields: {
      books: 'Books to read',
      pages: 'Pages per book',
      read: 'Books read so far',
      speed: 'Reading speed',
      speedHint: 'Pages an hour.',
    },
    out: {
      label: 'Read each day',
      sentence: 'Read {pages} a day to finish {books} by {due}.',
      minutes: 'Reading time a day',
      month: 'Books a month',
      everyBook: 'A book every',
      done: 'You’ve already read {books}. Time for a bigger goal?',
    },
  },

  running: {
    meta: {
      title: 'Running Goal Calculator: Plan Your Yearly Distance | Progress',
      description: 'Turn a yearly running goal, like {distance:1000}, into a weekly distance and a distance per run, with a plan to build up to it safely.',
    },
    name: 'Running goal calculator',
    card: 'Weekly distance for a yearly running goal',
    h1: 'Running goal calculator',
    intro: 'Enter your distance goal and how often you run. See how far to go each week and each run, and how to build up to it.',
    templateCta: 'Plan your weekly distance with the running goal calculator',
    trackBody: 'Add a tracker with these values and log each run with a quick action. Progress shows your pace and whether you’re on track to finish on time.',
    howTitle: 'How the calculator works',
    how: [
      'It divides the distance you have left by the weeks until your goal date, then by the runs you do each week. Running {distance:1000} in a year is about {distance:19.2} a week, or {distance:6.4} a run at three runs a week.',
      'Running less than that now? Enter your current weekly distance for a build-up plan. Many coaches suggest adding no more than about 10% a week, so the plan builds up at that rate, then holds a steady weekly distance that still gets you there on time.',
    ],
    faq: [
      { q: 'How far a week is {distance:1000} a year?', a: 'About {distance:19.2} a week, or {distance:2.7} a day. Three runs a week of about {distance:6.4} each gets you there.' },
      { q: 'How fast should I increase my weekly distance?', a: 'A common guideline is no more than about 10% a week, with an easier week every few weeks. Build up slowly, and listen to your body.' },
      { q: 'Do walks count toward a running goal?', a: 'It’s your goal, so you decide. Walks, hikes and treadmill runs can all count. Choose up front what you’ll include, and log it in the same tracker.' },
    ],
    fields: {
      goal: 'Distance goal',
      done: 'Already run',
      runs: 'Runs a week',
      now: 'How far you run a week now',
      nowHint: 'For a plan that builds up to your goal.',
    },
    out: {
      label: 'Run each week',
      sentence: 'Run {week} a week to cover {goal} by {due}.',
      perRun: 'Each run',
      ramp: 'Running {now} a week now? Add about 10% a week, and you’ll reach {target} a week by {date}. Hold it there, and you’ll finish on time.',
      rampTooShort: 'Adding 10% a week from {now} won’t get you there by {due}. Try a later date or a shorter distance.',
      already: 'At {now} a week, you already run enough to finish on time.',
      done: 'You’ve already run {goal}. Time for a bigger goal?',
    },
    tracker: { mile: 'Miles Run', kilometer: 'Kilometers Run' },
  },

  water: {
    meta: {
      title: 'Water Intake Calculator: How Much to Drink a Day | Progress',
      description: 'Estimate how much water to drink a day from your weight and how much you exercise, and how many glasses that is. Then track it in Progress.',
    },
    name: 'Water intake calculator',
    card: 'How much water to drink a day',
    h1: 'Water intake calculator',
    intro: 'Enter your weight and how much you exercise. See roughly how much water to drink each day, and how many glasses that is.',
    templateCta: 'Find your daily target with the water intake calculator',
    trackBody: 'Add a tracker with these values. It starts fresh every morning, and a quick action or a widget logs each glass in one tap.',
    howTitle: 'How the calculator works',
    how: [
      'It starts from a common rule of thumb: half an ounce of water for every pound you weigh, which is about 33 ml per kilogram. It adds {volume:12|350} for every 30 minutes of exercise, and {volume:17|500} if it’s hot or you sweat a lot.',
      'For comparison, the [US National Academies](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk) put total water needs at about {volume:91|2700} a day for women and {volume:125|3700} for men, about 80% of it from drinks and the rest from food.',
      'This is an estimate for healthy adults, not medical advice. Thirst is a good guide for most people. If you have a heart or kidney condition, or are pregnant or breastfeeding, ask your doctor how much is right for you.',
    ],
    faq: [
      { q: 'How much water should I drink a day?', a: 'It depends on your size, how active you are and the weather. A common estimate is half an ounce per pound of body weight: about {volume:80|2300} for someone who weighs {weight:160|70}, plus more when you exercise.' },
      { q: 'Do coffee and tea count?', a: 'Yes. Water, milk, tea and coffee all count toward the fluid you need, and so does the water in food such as fruit, vegetables and soup.' },
      { q: 'How do I drink more water?', a: 'Keep a bottle in sight, have a glass with each meal, and log each one in Progress. Seeing how many glasses are left for the day nudges you to have the next one.' },
    ],
    fields: {
      weight: 'Your weight',
      exercise: 'Exercise a day',
      exerciseHint: 'In minutes.',
      hot: 'It’s hot where I live, or I sweat a lot',
      glass: 'Glass size',
    },
    out: {
      label: 'Drink each day',
      sentence: 'Aim for about {total} a day: {glasses} of {size}.',
      base: 'For your weight',
      exercise: 'For exercise',
      hot: 'For the heat',
      glasses: 'Glasses a day',
      note: 'An estimate for healthy adults. Food gives you some water too, and thirst is a good guide.',
    },
  },

  weight: {
    meta: {
      title: 'Weight Loss Goal Date Calculator | Progress',
      description: 'Find the date you’ll reach your goal weight at a steady pace. Enter your weight, your goal and a weekly pace, then track your progress in Progress.',
    },
    name: 'Weight goal calculator',
    card: 'The date you’ll reach your goal weight',
    h1: 'When will I reach my goal weight?',
    intro: 'Enter your current weight, your goal and a weekly pace. See the date you’ll get there, and set up a tracker to follow your progress.',
    templateCta: 'Find your goal date with the weight goal calculator',
    trackBody: 'Add a tracker with these values and log your weight once a week. Progress shows how far you’ve come and whether you’re on track for your goal date.',
    howTitle: 'How the calculator works',
    how: [
      'It divides the weight you want to lose by your weekly pace to find the number of weeks, then counts them from your start date. Losing {weight:20|10} at {weight:1|0.5} a week takes 20 weeks, about four and a half months.',
      'Real progress isn’t a straight line. Weight goes up and down from day to day, so weigh in once a week, at the same time of day, and watch the trend.',
      'Health services such as the NHS and the CDC suggest losing about 0.5 to 1 kg (1 to 2 lb) a week. This calculator isn’t medical advice; talk to your doctor about a goal and a pace that are right for you.',
    ],
    faq: [
      { q: 'How long does it take to lose {weight:20|10}?', a: 'At {weight:1|0.5} a week, about 20 weeks, or four and a half months. At {weight:2|1} a week, about 10 weeks.' },
      { q: 'Can I use it to gain weight?', a: 'Yes. Enter a goal above your current weight, and the calculator shows when you’ll get there at your weekly pace.' },
      { q: 'Why isn’t my weight going down every week?', a: 'Day-to-day changes in water, salt and food can hide your progress for a week or two. Look at the trend over a month; the chart in Progress shows the direction you’re heading.' },
    ],
    fields: {
      current: 'Current weight',
      goal: 'Goal weight',
      pace: 'Pace',
      perWeek: '{amount} a week',
    },
    out: {
      label: 'You’ll reach your goal on',
      sentence: 'At {pace} a week, you’ll reach {goal} on {date}.',
      lose: 'To lose',
      gain: 'To gain',
      note: 'The NHS and the CDC suggest about 0.5 to 1 kg (1 to 2 lb) a week. Talk to your doctor about a goal that’s right for you.',
      same: 'You’re already at your goal weight.',
    },
  },

  labels: {
    kicker: 'Free calculator',
    start: 'Start date',
    due: 'Goal date',
    unit: 'Unit',
    optional: '(optional)',
    resultTitle: 'Your plan',
    trackTitle: 'Track it in Progress',
    templateLink: 'Resolution template: {name}',
    moreTitle: 'More free calculators',
    faqTitle: 'Questions',
    noscript: 'This calculator needs JavaScript. Turn it on in your browser to see your plan.',
    per: { month: 'Each month', week: 'Each week', day: 'Each day' },
    timeLeft: 'Time to go',
    dateOrder: 'Choose a goal date after the start date.',
    number: 'Enter a number above zero.',
    counts: {
      pages: { one: '{n} page', other: '{n} pages' },
      books: { one: '{n} book', other: '{n} books' },
      glasses: { one: '{n} glass', other: '{n} glasses' },
    },
  },
};

export default content;
