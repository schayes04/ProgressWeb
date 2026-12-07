// New Year's resolution pages, English (US). The source for every other locale.
// Tokens such as {year}, {money:5000} and {distance:1000} are filled in for each
// locale at build time (src/lib/resolutions.ts). Research claims link to their
// sources: Oscarsson et al. 2020 (PLOS ONE), Harkin et al. 2016 (Psychological
// Bulletin) and Gollwitzer & Sheeran 2006. Weight guidance follows the NHS and the
// CDC. No prices and no free-versus-Premium, as on the rest of the site.

import type { ResolutionsContent } from '../types';

const content: ResolutionsContent = {
  hub: {
    meta: {
      title: 'New Year’s Resolution Tracker for {year} | Progress',
      description: 'Turn your {year} resolutions into goals you can see: a target, a due date and the pace to get there. Templates for saving, reading, running and more.',
    },
    name: 'New Year’s resolutions',
    h1: 'A New Year’s resolution tracker that keeps you going all year',
    intro: 'Give each resolution a number and a date. Progress shows how far you’ve come, how much to do each day, and whether you’re on track to finish by {date:12-31}.',
    whyTitle: 'Why resolutions fade, and how tracking helps',
    whyBody: 'Most resolutions don’t end with a decision to quit. They fade a few missed days at a time, because nothing shows you’re falling behind until it feels too late to catch up. Tracking puts your progress in front of you every day.',
    benefits: [
      { title: 'A number, not a wish', body: '“Read more” becomes 24 books by {date:12-31}. A clear target tells you exactly what done looks like.' },
      { title: 'Today’s pace', body: 'Progress works out how much you need each day to finish on time, and updates it every time you log.' },
      { title: 'Always in sight', body: 'Widgets on your Home Screen and Lock Screen keep your resolutions where you’ll see them every day.' },
    ],
    templatesTitle: 'Resolution templates',
    templatesIntro: 'Start from a ready-made goal, with the values to enter in Progress and what it takes each month, week and day.',
    stepsTitle: 'Set up your resolutions in three steps',
    steps: [
      { title: 'Pick one to three resolutions', body: 'Fewer goals get more of your attention. Start with the ones that matter most this year.' },
      { title: 'Add a tracker for each one', body: 'Give it a target and a due date of {date:12-31}, or a daily or weekly target that starts fresh on its own.' },
      { title: 'Log as you go', body: 'Tap a quick action or a widget each time you make progress, and check your pace once a week.' },
    ],
    guideKicker: 'Guide',
    guideTitle: 'How to keep your New Year’s resolutions',
    guideBody: 'Eight habits, backed by research, that help resolutions last past January.',
    guideLink: 'Read the guide',
    faqTitle: 'Questions',
    faq: [
      { q: 'How do I track my New Year’s resolutions?', a: 'Add a tracker in Progress for each resolution. Give it a target, like 24 books or {money:5000}, and a due date at the end of the year. Log your progress as you make it, and Progress shows how far you’ve come and how much is left to do each day.' },
      { q: 'What makes a good New Year’s resolution?', a: 'One you can measure. Instead of “save more”, pick an amount and a date. A large study of resolutions also found that goals to start doing something work better than goals to stop doing something, so “go for a walk every day” beats “stop sitting so much”.' },
      { q: 'What if I fall behind?', a: 'Keep going. Your daily pace updates as you log, so you always know what it takes to catch up. If the target no longer fits your year, change it or move the due date. A smaller goal you finish beats a big one you drop.' },
      { q: 'Can I track a resolution that repeats every day or week?', a: 'Yes. Set the tracker to reset daily, weekly or monthly, like 8 glasses of water a day or 3 workouts a week. It starts fresh on its own and keeps every past period in its history.' },
      { q: 'Do I have to start on {date:01-01}?', a: 'No. A tracker can start on any day, and its pace is worked out from the days you have left. Starting in the middle of January, or in March, works just as well.' },
    ],
    ctaTitle: 'Start your {year} resolutions',
    ctaBody: 'Progress for iPhone, iPad and Mac.',
  },

  guide: {
    meta: {
      title: 'How to Keep Your New Year’s Resolutions in {year} | Progress',
      description: 'Eight research-backed ways to keep your New Year’s resolutions past January: make them measurable, plan the pace, track your progress and recover from slips.',
    },
    name: 'How to keep them',
    h1: 'How to keep your New Year’s resolutions',
    intro: 'In one large study, 55% of people who made New Year’s resolutions said they had kept them a year later. These eight habits help you be one of them.',
    sections: [
      {
        title: 'Make fewer resolutions',
        body: ['Every resolution competes for the same time and willpower. Pick one to three that matter most this year and give them your full attention. You can add more once the first ones have become habits.'],
      },
      {
        title: 'Start something instead of stopping something',
        body: ['In a study of more than 1,000 people, those whose resolutions were about starting something were more likely to succeed after a year than those trying to quit something: 59% against 47% ([PLOS ONE, 2020](https://doi.org/10.1371/journal.pone.0234097)). “Go for a walk every day” works better than “stop sitting so much”.'],
      },
      {
        title: 'Turn it into a number and a date',
        body: ['“Get fit” is a wish. “150 workouts by {date:12-31}” is a goal you can check. The target tells you what done looks like, and the date tells you how fast to go.'],
      },
      {
        title: 'Work out the pace',
        body: ['Divide the target by the weeks or days you have. Saving {money:5000} in a year is about {money:96} a week, and reading 24 books is about 20 pages a day. A daily or weekly number is far easier to act on than a yearly one. Progress does this math for you and updates it every time you log.'],
      },
      {
        title: 'Track your progress',
        body: ['A review of 138 studies found that people who monitored their progress were more likely to reach their goals, and that the effect was larger when they wrote their progress down or shared it ([Psychological Bulletin](https://www.apa.org/news/press/releases/2015/10/progress-goals)). Log your progress the moment you make it, while it’s fresh.'],
      },
      {
        title: 'Plan when and where',
        body: ['Decide exactly when you’ll act: “After dinner, I’ll read for 20 minutes.” A review of 94 studies found that these if-then plans have a medium-to-large effect on reaching goals ([Gollwitzer and Sheeran, 2006](https://www.socmot.uni-konstanz.de/publications/implementation-intentions-and-goal-achievement-meta-analysis-effects-and-processes)). A reminder at that time helps too.'],
      },
      {
        title: 'Keep it where you can see it',
        body: ['Out of sight is out of mind. Put your trackers in a widget on your Home Screen or Lock Screen, so you see how you’re doing every time you pick up your phone.'],
      },
      {
        title: 'Expect to slip, and plan the comeback',
        body: ['Everyone misses a day. What matters is what you do next: try never to miss twice in a row. If you fall behind, your pace shows exactly what it takes to catch up. And if the goal no longer fits your life, change the target or the date instead of giving up.'],
      },
    ],
    templatesTitle: 'Start with a template',
  },

  templates: {
    savings: {
      meta: {
        title: 'Savings Goal Tracker: Save {money:5000} in {year} | Progress',
        description: 'A savings resolution template: save {money:5000} in {year} at about {money:96} a week. See the plan, set it up in Progress and watch your savings grow.',
      },
      name: 'Save money',
      card: 'Save {money:5000} by the end of the year',
      h1: 'Save {money:5000} in {year}',
      intro: 'A savings goal is one of the easiest resolutions to track, because every deposit is a number. Here’s how to set it up, and what it takes each month, week and day.',
      setup: 'Add a tracker in your currency with a target of {money:5000} and a due date of {date:12-31}. Progress then shows how much you need to put aside each day to get there, and two quick actions log a deposit in one tap.',
      pace: [
        { label: 'Each month', value: '{money:417}' },
        { label: 'Each week', value: '{money:96}' },
        { label: 'Each day', value: '{money:14}' },
      ],
      paceNote: 'Starting later than {date:01-01}? Progress works out the pace from the days you have left.',
      tips: [
        { title: 'Pay yourself first', body: 'Set up an automatic transfer on payday, then log it in Progress the same day.' },
        { title: 'Log the small wins', body: 'Money you kept by skipping an impulse buy counts. Move it to savings and log it.' },
        { title: 'Name it after the reason', body: 'Call the tracker what it’s for, like Emergency Fund or Summer Trip. A goal with a purpose is easier to stick with.' },
      ],
      variant: { title: 'Try the 52-week money challenge', body: 'Save {money:1} in week one, {money:2} in week two and so on, up to {money:52} in week 52. Set the target to {money:1378}, the total, and log each week’s amount as you save it.' },
    },
    debt: {
      meta: {
        title: 'Debt Payoff Tracker: Pay Off {money:6000} in {year} | Progress',
        description: 'A debt payoff resolution template: pay off {money:6000} in {year} with {money:500} a month. Track every payment and see the day you’ll be debt-free.',
      },
      name: 'Pay off debt',
      card: 'Pay off {money:6000} of debt in a year',
      h1: 'Pay off {money:6000} of debt in {year}',
      intro: 'Watching a balance shrink is one of the best motivators there is. Track what you’ve paid off, and every payment moves your progress forward.',
      setup: 'Add a tracker that counts up from {money:0} to the amount you want to pay off, with a due date of {date:12-31}, and log each payment as you make it. Would you rather watch the balance fall? Set the initial value to what you owe and the target to {money:0}.',
      pace: [
        { label: 'Each month', value: '{money:500}' },
        { label: 'Each week', value: '{money:115}' },
        { label: 'Each day', value: '{money:16}' },
      ],
      paceNote: 'Paying more than the minimum? Log the extra too, and watch your finish date move closer.',
      tips: [
        { title: 'Pick a method', body: 'Pay off the smallest balance first for quick wins (the snowball method), or the highest interest rate first to pay less overall (the avalanche method).' },
        { title: 'One tracker per debt', body: 'Track each card or loan on its own, and group them in a category to see them all together.' },
        { title: 'Log payments on payday', body: 'A monthly reminder on payday keeps the habit going.' },
      ],
      variant: { title: 'Debt-free by a date', body: 'Have a date in mind, like before a move or a wedding? Make it the due date, and Progress shows how much you need to pay each day to get there.' },
    },
    reading: {
      meta: {
        title: 'Reading Goal Tracker: Read 24 Books in {year} | Progress',
        description: 'A reading resolution template: read 24 books in {year}, two a month. Track every book, see your pace and know if you’re on track for your reading goal.',
      },
      name: 'Read more books',
      card: 'Read 24 books this year',
      h1: 'Read 24 books in {year}',
      intro: 'Two books a month adds up to 24 by the end of the year. Track each one you finish, and see whether you’re ahead of your reading goal or need to pick up the pace.',
      setup: 'Add a tracker with Books as the unit, a target of 24 and a due date of {date:12-31}. Tap the quick action each time you finish a book. Rather count pages? Choose Pages as the unit instead.',
      pace: [
        { label: 'Each month', value: '2 books' },
        { label: 'Each week', value: 'About 140 pages' },
        { label: 'Each day', value: 'About 20 pages' },
      ],
      paceNote: 'Page counts are for books of about 300 pages.',
      tips: [
        { title: 'Read at the same time every day', body: 'Ten pages with your morning coffee or before bed adds up to a book a month.' },
        { title: 'Keep the next book ready', body: 'Pick your next read before you finish the current one, so there’s no gap between books.' },
        { title: 'Count audiobooks', body: 'Listening counts. So does a short book that gets you back into the habit.' },
      ],
      variant: { title: 'Make it a daily habit', body: 'Choose Pages as the unit, set a target of 20 and make the tracker reset daily. It starts fresh every morning.' },
    },
    running: {
      meta: {
        title: 'Run {distance:1000} in {year}: Running Goal Tracker | Progress',
        description: 'A running resolution template: run {distance:1000} in {year}, about {distance:19.2} a week. Log every run, see your pace and know when you’ll finish.',
      },
      name: 'Run more',
      card: 'Run {distance:1000} in a year',
      h1: 'Run {distance:1000} in {year}',
      intro: '{distance:1000} in a year sounds like a lot. Broken down, it’s about {distance:19.2} a week, or three or four easy runs. Here’s how to track it.',
      setup: 'Add a tracker for your distance with a target of {distance:1000} and a due date of {date:12-31}. Log each run with a quick action for your usual distance, or type in the exact number.',
      pace: [
        { label: 'Each month', value: '{distance:83.3}' },
        { label: 'Each week', value: '{distance:19.2}' },
        { label: 'Each day', value: '{distance:2.7}' },
      ],
      paceNote: 'Most people don’t run every day, so watch the weekly number, and let your forecast tell you if you’re on track.',
      tips: [
        { title: 'Build up slowly', body: 'Many coaches suggest adding no more than about 10% to your weekly distance at a time.' },
        { title: 'Decide what counts', body: 'Walks, hikes and treadmill runs can all count toward a distance goal. Choose up front what you’ll include.' },
        { title: 'Plan for the off weeks', body: 'Holidays and colds happen. A little extra in the good weeks keeps you ahead when you need a break.' },
      ],
      variant: { title: 'Count runs instead', body: 'Just starting out? Count runs, not distance: choose Workouts as the unit with a target of 150, about three a week.' },
    },
    water: {
      meta: {
        title: 'Water Intake Tracker: Drink 8 Glasses a Day | Progress',
        description: 'A water resolution template: drink 8 glasses a day with a tracker that starts fresh every morning. Log a glass in one tap from a widget or the app.',
      },
      name: 'Drink more water',
      card: '8 glasses a day, every day',
      h1: 'Drink 8 glasses of water a day',
      intro: 'Drinking more water is a resolution you can win every single day. A tracker that resets each morning gives you a fresh goal, and one tap logs each glass.',
      setup: 'Add a tracker with Glasses as the unit and a target of 8, and set it to reset daily. Quick actions for one and two glasses, and a widget on your Home Screen, make logging a single tap.',
      pace: [
        { label: 'Each day', value: '8 glasses' },
        { label: 'Each week', value: '56 glasses' },
        { label: 'In a year', value: '{n:2920} glasses' },
      ],
      paceNote: 'Eight glasses is a common target, not a rule. How much you need depends on you, so pick a number that suits you.',
      tips: [
        { title: 'Keep a bottle in sight', body: 'A full bottle on your desk is the easiest reminder there is.' },
        { title: 'Tie it to things you already do', body: 'A glass when you wake up, one with each meal and one when you get home gets you most of the way.' },
        { title: 'Set a reminder', body: 'An afternoon reminder catches the days when you forget.' },
      ],
      variant: { title: 'Count bottles instead', body: 'Drink from a bottle? Name your own unit, like Bottles, and set the target to how many you want each day.' },
    },
    weight: {
      meta: {
        title: 'Weight Loss Tracker: Lose {weight:15|7} in Six Months | Progress',
        description: 'A weight loss resolution template: lose {weight:15|7} by {date:06-30} at a steady pace. Log your weight and see whether you’re on track for your goal.',
      },
      name: 'Lose weight',
      card: 'Lose {weight:15|7} in six months',
      h1: 'Lose {weight:15|7} in six months',
      intro: 'A weight goal works best at a steady pace. Log your weight once a week, and Progress shows how far you’ve come and whether you’re on track for your goal date.',
      setup: 'Set the initial value to your weight today and the target to your goal weight. The target is lower, so the tracker counts down. Give it a due date of {date:06-30}, and log each weigh-in with Update Value.',
      pace: [
        { label: 'In six months', value: '{weight:15|7}' },
        { label: 'Each month', value: '{weight:2.5|1.2}' },
        { label: 'Each week', value: '{weight:0.6|0.3}' },
      ],
      paceNote: 'Health services such as the NHS and the CDC suggest a gradual pace of about 0.5 to 1 kg (1 to 2 lb) a week. Talk to your doctor about a goal that’s right for you.',
      tips: [
        { title: 'Weigh in on the same day each week', body: 'Weight goes up and down from day to day. One weigh-in a week, at the same time of day, shows the real trend.' },
        { title: 'Watch the trend, not the day', body: 'The chart on the tracker page shows the direction you’re heading, which matters more than any single entry.' },
        { title: 'Track the habits too', body: 'Add trackers for the things that get you there, like workouts a week or steps a day.' },
      ],
      variant: { title: 'Track what you do instead', body: 'If the scale isn’t motivating, track your habits: workouts a week, steps a day or home-cooked meals a week, each with its own reset.' },
    },
    habits: {
      meta: {
        title: 'Habit Tracker: Work Out 3 Times a Week in {year} | Progress',
        description: 'A habit resolution template: work out three times a week with a tracker that starts fresh every week. It works for any habit, from meditation to piano.',
      },
      name: 'Build a habit',
      card: 'Work out three times a week',
      h1: 'Work out three times a week',
      intro: 'Habits are built week by week. A tracker that resets every week gives you a small, clear target, and its history shows every week you hit it.',
      setup: 'Add a tracker with Workouts as the unit and a target of 3, and set it to reset weekly. A quick action that adds one makes logging a workout a single tap.',
      pace: [
        { label: 'Each week', value: '3 workouts' },
        { label: 'Each month', value: 'About 13 workouts' },
        { label: 'In a year', value: '156 workouts' },
      ],
      paceNote: 'Each week’s total stays in the tracker’s history, so you can look back on a whole year of weeks.',
      tips: [
        { title: 'Start smaller than you think', body: 'Two workouts a week that you never miss beat five you can’t keep up. Raise the target once it feels easy.' },
        { title: 'Put it on your calendar', body: 'Pick the days and the time, and set a reminder for them.' },
        { title: 'Never miss twice', body: 'One missed workout is a blip. Get the next one in, and the habit stays on track.' },
      ],
      variant: { title: 'Any habit works the same way', body: 'Practice an instrument 150 minutes a week, meditate 10 minutes a day or study a language 5 days a week. Pick the unit, the target and how often it resets.' },
    },
  },

  labels: {
    kicker: 'Resolution template',
    setupTitle: 'Set it up in Progress',
    paceTitle: 'What it takes',
    tipsTitle: 'Tips to stick with it',
    moreTitle: 'More resolution templates',
    guideLink: 'How to keep your resolutions',
  },

  app: {
    addTracker: 'Add Tracker',
    name: 'Name',
    unit: 'Unit',
    initialValue: 'Initial Value',
    targetValue: 'Target Value',
    dueDate: 'Due Date',
    start: 'Start',
    resets: 'Resets',
    daily: 'Daily',
    weekly: 'Weekly',
    quickActions: 'Quick Actions',
    addAmount: 'Add {amount}',
    units: { books: 'Books', glasses: 'Glasses', workouts: 'Workouts', mile: 'mi', kilometer: 'km', pound: 'lb', kilogram: 'kg' },
    trackers: { savings: 'Savings', debt: 'Debt Paid Off', books: 'Books Read', water: 'Water', workouts: 'Workouts' },
  },
};

export default content;
