// English (US) copy. The source for every other locale.
// Feature wording follows the 9.0 App Store description (AppStore/metadata in the
// app repo), so the site and the store say the same thing. By decision, the site
// never labels features as free or Premium and never prints prices.
// Links inside answers use [text](url); email addresses become links on their own.

import type { SiteContent } from './types';

const content: SiteContent = {
  home: {
    meta: {
      title: 'Progress: Goal & Habit Tracker for iPhone, iPad & Mac',
      description: 'Track savings, debt, books, workouts and habits. Give a goal a due date and Progress shows how much to do each day and when you’ll finish.',
    },
    heroBefore: 'The goal tracker that shows ',
    heroAccent: 'the day you’ll finish',
    heroAfter: '',
    intro: 'Hit the goals you set this year. Progress tracks anything you can count, from savings and books to miles and workouts, and shows how far you’ve come at a glance.',
    facts: ['Home Screen and Lock Screen widgets', 'Syncs with iCloud', 'In 10 languages'],
    newKicker: 'New in Progress 9',
    newTitle: 'Know if you’re on track, every day',
    newBody: 'Give a goal a due date and Progress works out how much you need each day. Log as you go, and see whether you’re ahead or behind and when you’ll finish.',
    newPoints: [
      { title: 'Goal forecasts', body: 'See your pace, whether you’re ahead or behind, and the day you’ll reach your target.' },
      { title: 'Due dates and daily pace', body: 'Know exactly how much to do today to finish on time.' },
      { title: 'A new tracker page', body: 'Your trends and full history in one place, by day, week, month, year or all time.' },
    ],
    newLink: 'See what’s new in Progress 9',
    trackTitle: 'Track anything you can count',
    trackIntro: 'Money, time, distance, weight, books, pages, glasses of water, steps or a unit you name yourself. If you can count it, Progress can track it.',
    trackItems: [
      { title: 'Savings', body: 'Build an emergency fund or save for a trip' },
      { title: 'Debt payoff', body: 'Pay off a credit card by a date you choose' },
      { title: 'Reading', body: 'Read 24 books this year, or 20 pages a day' },
      { title: 'Running and workouts', body: 'Run 500 miles, or work out three times a week' },
      { title: 'Water', body: 'Drink 8 glasses a day, starting fresh each morning' },
      { title: 'Weight', body: 'Lose 15 pounds at a steady pace' },
      { title: 'Habits and practice', body: 'Practice guitar or a language a few hours a week' },
      { title: 'Anything else', body: 'Count tallies, sales, subscribers or hours studied' },
    ],
    widgetsKicker: 'Widgets and quick actions',
    widgetsTitle: 'Log progress in one tap',
    widgetsBody: 'Put your trackers on the Home Screen or Lock Screen and update them right from the widget. In the app, quick actions add, subtract or complete with a single tap.',
    widgetsPoints: [
      'Widgets for the Home Screen, Lock Screen and Mac desktop',
      'Two quick actions on every tracker, like +1 book or +$100',
      'Siri and Shortcuts update a tracker without opening the app',
    ],
    moreTitle: 'Everything else you need',
    more: [
      { title: 'Goals that reset', body: 'Daily, weekly, monthly, quarterly or yearly targets that start fresh on their own.' },
      { title: 'Trends and history', body: 'Charts of every entry by day, week, month, year or all time.' },
      { title: 'Units that fit', body: 'Currencies, time, weight, distance, books, pages, glasses, steps or your own.' },
      { title: 'Reminders', body: 'A nudge to log your progress on the days that suit you.' },
      { title: 'Make it yours', body: 'Categories, colors, themes and app icons.' },
      { title: 'iPhone, iPad and Mac', body: 'Your trackers stay in sync across your devices with iCloud.' },
    ],
    faqTitle: 'Questions',
    faq: [
      { q: 'What can I track with Progress?', a: 'Anything you can count: money saved or paid off, books or pages read, miles run, workouts, glasses of water, weight, hours practiced or a unit you name yourself. Each tracker has a current value and a target, and it can have a due date or reset every day, week, month, quarter or year.' },
      { q: 'How do goal forecasts work?', a: 'Progress works out your recent pace from the entries you log. From that it shows whether you’re ahead or behind, and the day you’ll reach your target if you keep going. Give the goal a due date and it also shows how much you need each day to finish on time.' },
      { q: 'Does Progress work on iPad and Mac?', a: 'Yes. Progress runs on iPhone and iPad with iOS 17 or later and on Macs with macOS 14 Sonoma or later, and your trackers sync between them through iCloud.' },
      { q: 'Which languages is Progress available in?', a: 'English, German, French, Spanish, Portuguese, Russian, Japanese, Korean, and Simplified and Traditional Chinese.' },
    ],
    ctaTitle: 'Start tracking your goals',
    ctaBody: 'Progress for iPhone, iPad and Mac.',
  },

  features: {
    meta: {
      title: 'Features: Goal Forecasts, Widgets & More | Progress',
      description: 'Goal forecasts, due dates with a daily pace, trend charts, widgets, quick actions, reminders and iCloud sync. Here’s everything Progress can do.',
    },
    h1: 'Everything Progress can do',
    intro: 'Progress tracks anything you can count and shows how far you’ve come. Here’s every feature, starting with what’s new in Progress 9.',
    sections: [
      {
        title: 'Goal forecasts',
        body: 'Progress works out your pace from the entries you log, then shows whether you’re ahead or behind and the day you’ll reach your target.',
        points: ['Your recent pace, per day or per week', 'How many days ahead or behind you are', 'A finish date that updates every time you log'],
        screen: 'forecast',
        isNew: true,
      },
      {
        title: 'Due dates and daily pace',
        body: 'Give a goal a due date and Progress shows exactly how much you need each day to finish on time.',
        points: ['A start date and a due date for any goal', 'The daily pace right on your tracker list', 'Move the date and the pace updates'],
        screen: 'due-date',
        isNew: true,
      },
      {
        title: 'Trends and history',
        body: 'The redesigned tracker page puts your progress, your trends and every entry in one place.',
        points: ['Charts by day, week, month, year or all time', 'Every entry, with its note, ready to edit', 'Resets marked on the chart'],
        screen: 'debt',
        isNew: true,
      },
      {
        title: 'Quick actions',
        body: 'Each tracker has two quick actions that add, subtract or complete in one tap, so logging takes seconds.',
        points: ['Add or subtract a set amount, or type a custom one', 'Complete a goal in one tap', 'Touch and hold a tracker on iPhone and iPad, or right-click it on a Mac'],
        screen: 'quick-actions',
      },
      {
        title: 'Widgets',
        body: 'See your trackers on the Home Screen, Lock Screen and Mac desktop, and log progress right from the widget.',
        points: ['Progress bars or charts, for one tracker or several', 'Quick actions right in the widget', 'Lock Screen widgets that show progress at a glance'],
        screen: 'widgets',
      },
      {
        title: 'Goals that reset',
        body: 'For targets that repeat, a tracker can start fresh on its own and keep every past period in its history.',
        points: ['Daily, weekly, monthly, quarterly or yearly resets', 'Pick the day your week or month starts', 'Past periods stay in your history'],
        screen: 'habits',
      },
    ],
    moreTitle: 'And there’s more',
    more: [
      { title: 'Units that fit', body: 'Currencies, time, weight, distance, books, pages, glasses, steps, or a unit you name yourself.' },
      { title: 'Reminders', body: 'A nudge to log your progress every day, every week or on the days that suit you.' },
      { title: 'Siri and Shortcuts', body: 'Increase, decrease or set a tracker, or check its progress, without opening the app.' },
      { title: 'Categories and archive', body: 'Group trackers into categories, and archive the ones you’ve finished.' },
      { title: 'Make it yours', body: 'Pick colors for every tracker, a light or dark theme and an app icon.' },
      { title: 'iPhone, iPad and Mac', body: 'Your trackers stay in sync across your devices with iCloud.' },
      { title: 'Share your progress', body: 'Share a card of any tracker’s progress, with a chart if you like.' },
      { title: 'Import and export', body: 'Save your trackers to a file and bring them back on any device.' },
    ],
  },

  whatsNew: {
    meta: {
      title: 'What’s New in Progress 9: Goal Forecasts & Due Dates',
      description: 'Progress 9 is our biggest update yet: goal forecasts, due dates with a daily pace, a redesigned tracker page, and nine new languages.',
    },
    h1: 'What’s new in Progress 9',
    intro: 'Progress 9 is our biggest update yet. It answers the question every goal comes with: am I going to make it?',
    versionLine: 'Version 9.0 for iPhone, iPad and Mac',
    items: [
      {
        title: 'Goal forecasts',
        body: 'See your pace, whether you’re on track, and the day you’ll finish. The forecast updates every time you log, so you always know where you stand.',
        points: ['Your recent pace, per day or per week', 'Days ahead of or behind schedule', 'The date you’ll reach your target'],
        screen: 'forecast',
      },
      {
        title: 'Due dates',
        body: 'Give any goal a due date and Progress works out how much you need each day to finish on time.',
        points: ['Set a start date and a due date', 'See today’s pace on the tracker list', 'Works for goals that count up or down'],
        screen: 'due-date',
      },
      {
        title: 'A redesigned tracker page',
        body: 'Your progress, trends and full history now live on one page, with charts by day, week, month, year or all time.',
        points: ['Trends at the top, history below', 'Edit any entry and its note', 'Resets marked on the chart'],
        screen: 'debt',
      },
    ],
    languagesTitle: 'Progress speaks your language',
    languagesBody: 'Progress is now in German, French, Spanish, Portuguese, Russian, Japanese, Korean and Chinese, as well as English. So is this website.',
    alsoTitle: 'Also in this update',
    also: ['Bug fixes and performance improvements'],
  },

  support: {
    meta: {
      title: 'Progress Help Center: Goals, Widgets & Sync',
      description: 'Answers to common Progress questions: adding trackers, due dates and forecasts, widgets, iCloud sync, purchases and how to contact us.',
    },
    h1: 'Help Center',
    intro: 'Answers to the most common questions about Progress. If yours isn’t here, write to us and we’ll get back to you within a few days.',
    jumpTo: 'Jump to',
    sections: [
      {
        id: 'getting-started',
        title: 'Getting started',
        faq: [
          { q: 'How do I add a tracker?', a: 'Tap + on the Progress tab. Give the tracker a name, a unit, a current value and a target value. You can also add a due date, a reset schedule, quick actions, a category and colors.' },
          { q: 'How do I log progress?', a: 'Tap a tracker to open it and add an entry that increases, decreases or sets its value. To log faster, touch and hold a tracker (or right-click it on a Mac) to use its quick actions, or use a widget.' },
          { q: 'Can a goal count down instead of up?', a: 'Yes. Set the target value below the initial value, as you would for weight to lose or debt left to pay, and Progress tracks the decrease.' },
          { q: 'How do I sort trackers into categories?', a: 'Edit a tracker and choose a category, or create categories in Settings. To tidy your list, archive trackers you’ve finished; they stay in the archive with their history.' },
          { q: 'Which devices does Progress run on?', a: 'iPhone and iPad with iOS 17 or later, and Macs with macOS 14 Sonoma or later.' },
        ],
      },
      {
        id: 'goals',
        title: 'Goals, due dates and forecasts',
        faq: [
          { q: 'How do I set a due date?', a: 'Edit the tracker and set a timeframe with a start date and a due date. Progress then shows how much you need each day to finish on time.' },
          { q: 'How is the daily pace worked out?', a: 'Progress divides what’s left to reach your target by the days left until the due date. For a goal that resets, it uses the days left before the next reset.' },
          { q: 'Why don’t I see a forecast yet?', a: 'A forecast needs a target value and entries on at least three different days to work out your pace. Keep logging and it appears on the tracker page.' },
          { q: 'What happens when a tracker resets?', a: 'On its reset day the tracker goes back to its initial value and starts a new period. Earlier periods stay in its history, so you can see how each one went.' },
        ],
      },
      {
        id: 'widgets',
        title: 'Widgets and Shortcuts',
        faq: [
          { q: 'How do I add a Progress widget?', a: 'Touch and hold an empty spot on your Home Screen, tap Edit, then Add Widget, and choose Progress. To pick its trackers, touch and hold the widget and choose Edit Widget. Apple explains the steps for the [iPhone Home Screen and Lock Screen](https://support.apple.com/en-us/118610) and the [Mac desktop](https://support.apple.com/guide/mac-help/mchl52be5da5/mac).' },
          { q: 'Progress isn’t in the list of widgets', a: 'Open Progress at least once after installing it, then restart your device.' },
          { q: 'My widget isn’t updating', a: 'Restart your device, and make sure you have the latest version of Progress and of iOS, iPadOS or macOS.' },
          { q: 'Can I update a tracker with Siri?', a: 'Yes. Progress adds actions to the Shortcuts app that increase, decrease or set a tracker’s value and check its progress. Run them with Siri, from the Home Screen or in your own shortcuts.' },
        ],
      },
      {
        id: 'sync',
        title: 'Sync and your data',
        faq: [
          { q: 'My trackers aren’t syncing between devices', a: 'On each device, check that you’re signed in with the same Apple Account and that Progress is turned on under Settings > [your name] > iCloud > Saved to iCloud (on a Mac, System Settings > [your name] > iCloud). Make sure you have enough iCloud storage, update Progress and your software, and restart your devices.' },
          { q: 'Can I back up my trackers?', a: 'Yes. In Settings, choose Export Trackers to save them to a file, and Import Trackers to bring them back on any device.' },
          { q: 'How do I delete all my data?', a: 'In Settings, choose Delete All Data. It removes every tracker and entry and can’t be undone, so export a backup first if you might want them later.' },
          { q: 'Does Progress collect my data?', a: 'Progress doesn’t collect any personally identifiable information. Your trackers sync through your own iCloud account. Read the [privacy policy](/policies/) for details.' },
        ],
      },
      {
        id: 'purchases',
        title: 'Purchases',
        faq: [
          { q: 'How do I restore a purchase?', a: 'In Settings, open Progress Premium and tap Restore. Make sure you’re signed in to the App Store with the Apple Account you bought it with.' },
          { q: 'How do I cancel a subscription?', a: 'Apple manages subscriptions. On iPhone or iPad, open Settings, tap your name, then Subscriptions. Cancel at least 24 hours before it renews to avoid the next charge.' },
          { q: 'Does Family Sharing work?', a: 'Yes. Family Sharing is on for every purchase and subscription.' },
          { q: 'How do I get a refund?', a: 'Only Apple can give refunds, through [reportaproblem.apple.com](https://reportaproblem.apple.com/). If something isn’t working, write to us first and we’ll do our best to make it right.' },
        ],
      },
    ],
    contactTitle: 'Still need help?',
    contactBody: 'Email support@shayesapps.com with questions, bug reports or ideas. We read every message and reply within a few days.',
  },

  press: {
    meta: {
      title: 'Progress Press Kit: Goal & Habit Tracker App',
      description: 'Download the Progress press kit with the app icon and screenshots, plus key facts about Progress 9, the goal tracker for iPhone, iPad and Mac.',
    },
    h1: 'Press kit',
    intro: 'Everything you need to write about Progress. For anything else, get in touch.',
    facts: [
      { label: 'Developer', value: 'Shayes Apps' },
      { label: 'Platforms', value: 'iPhone, iPad and Mac' },
      { label: 'Requires', value: 'iOS 17 or macOS 14' },
      { label: 'Latest version', value: 'Progress 9' },
      { label: 'Languages', value: '10' },
      { label: 'Category', value: 'Productivity' },
    ],
    aboutTitle: 'About Progress',
    about: [
      'Progress is a goal and habit tracker for iPhone, iPad and Mac. It tracks anything you can count, from savings and books to miles and workouts, and shows how far you’ve come at a glance.',
      'Progress 9 adds goal forecasts, which show your pace, whether you’re on track and the day you’ll finish, and due dates that work out how much to do each day. Progress is made by Shayes Apps, which also makes Countdowns and Recurrence.',
    ],
    kitTitle: 'Download the press kit',
    kitBody: 'The app icon, a banner and screenshots, framed and unframed, in one zip file.',
    kitLink: 'Download press kit (zip)',
    contactTitle: 'Press contact',
    contactBody: 'support@shayesapps.com',
  },

  demo: {
    savings: 'Emergency Fund',
    debt: 'Pay Off Credit Card',
    books: 'Books Read',
    distance: 'Miles Run',
    water: 'Water',
    weight: 'Weight',
    practice: 'Spanish Practice',
    booksProgress: '{value} / {target} books',
    glassesProgress: '{value} / {target} glasses',
    minutesProgress: '{value} / {target} minutes',
    perDay: '{amount}/day',
    onTrack: 'On track',
    daysAhead: '14 days ahead',
    due: 'Due {date}',
    paceByDue: '{pace} to finish by {date}.',
    finishAtPace: 'At your pace of {pace} you’ll finish {date}.',
    recentPace: 'Recent pace',
    scopes: ['Day', 'Week', 'Month', 'Year', 'All-Time'],
    listLabel: 'Sample trackers in Progress',
  },

  screenAlt: {
    list: 'The Progress tracker list with savings, reading, running and weight goals',
    forecast: 'A savings goal in Progress with its forecast and finish date',
    'due-date': 'A reading goal with its due date and the pace needed to finish on time',
    debt: 'A debt payoff tracker with its trend chart and history',
    'quick-actions': 'Quick actions on a tracker in Progress',
    widgets: 'Progress widgets on the iPhone Home Screen',
    habits: 'A daily water tracker that starts fresh every day',
  },

  labels: {
    newInVersion: 'New in 9',
    readMore: 'All features',
    lastUpdated: 'Last updated',
    version: 'Version',
  },
};

export default content;
