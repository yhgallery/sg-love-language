export enum LoveLanguageId {
  ActsOfService = 'Acts of Service',
  QualityTime = 'Quality Time',
  WordsOfAffirmation = 'Words of Affirmation',
  GiftGiving = 'Gift Giving',
  PhysicalTouch = 'Physical Touch',
}

export const LOVE_LANGUAGE_ORDER: LoveLanguageId[] = [
  LoveLanguageId.ActsOfService,
  LoveLanguageId.QualityTime,
  LoveLanguageId.WordsOfAffirmation,
  LoveLanguageId.GiftGiving,
  LoveLanguageId.PhysicalTouch,
];

export interface QuizOption {
  letter: 'A' | 'B' | 'C';
  text: string;
  language: LoveLanguageId;
}

export interface QuizQuestion {
  id: number;
  prompt: string;
  options: [QuizOption, QuizOption, QuizOption];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    prompt: 'You have a free Sunday morning. Where do your feet take you?',
    options: [
      {
        letter: 'A',
        text: 'A quiet trail at MacRitchie or the Rail Corridor.',
        language: LoveLanguageId.PhysicalTouch,
      },
      {
        letter: 'B',
        text: 'Your favourite neighbourhood kopitiam for kopi and people-watching.',
        language: LoveLanguageId.QualityTime,
      },
      {
        letter: 'C',
        text: 'A new community garden or pop-up exhibition to see what’s brewing.',
        language: LoveLanguageId.GiftGiving,
      },
    ],
  },
  {
    id: 2,
    prompt: 'It’s 2 PM and the tropical heat hits. What makes you grateful for how this city is built?',
    options: [
      {
        letter: 'A',
        text: 'Shaded linkways that get me from MRT to doorstep without breaking a sweat.',
        language: LoveLanguageId.ActsOfService,
      },
      {
        letter: 'B',
        text: 'Huge heritage rain trees cooling down the street.',
        language: LoveLanguageId.PhysicalTouch,
      },
      {
        letter: 'C',
        text: 'Knowing our districts are designed to trap less heat in the future.',
        language: LoveLanguageId.GiftGiving,
      },
    ],
  },
  {
    id: 3,
    prompt: 'An old building in your neighbourhood is up for rejuvenation. What matters most to you?',
    options: [
      {
        letter: 'A',
        text: 'Keeping its original stories and soul alive for younger folks.',
        language: LoveLanguageId.WordsOfAffirmation,
      },
      {
        letter: 'B',
        text: 'Turning it into a lively hangout spot for everyone.',
        language: LoveLanguageId.QualityTime,
      },
      {
        letter: 'C',
        text: 'Upgrading it to be greener, cooler, and energy-efficient.',
        language: LoveLanguageId.ActsOfService,
      },
    ],
  },
  {
    id: 4,
    prompt: 'You’re showing a friend from overseas the ‘real’ Singapore. What’s on the itinerary?',
    options: [
      {
        letter: 'A',
        text: 'Late-night supper at a bustling hawker centre.',
        language: LoveLanguageId.QualityTime,
      },
      {
        letter: 'B',
        text: 'Sharing the hidden histories behind our shophouses and heartlands.',
        language: LoveLanguageId.WordsOfAffirmation,
      },
      {
        letter: 'C',
        text: 'Marina Barrage at sunset—half skyline, half green roof, all heart.',
        language: LoveLanguageId.GiftGiving,
      },
    ],
  },
  {
    id: 5,
    prompt: 'How do you usually get around the island?',
    options: [
      {
        letter: 'A',
        text: 'Walking or cycling along the Park Connector Network.',
        language: LoveLanguageId.PhysicalTouch,
      },
      {
        letter: 'B',
        text: 'Public transport—fast, reliable, and connects every corner.',
        language: LoveLanguageId.ActsOfService,
      },
      {
        letter: 'C',
        text: 'Doesn’t matter how, as long as I’m exploring a new precinct.',
        language: LoveLanguageId.WordsOfAffirmation,
      },
    ],
  },
  {
    id: 6,
    prompt: 'Rising sea levels and hotter days are coming. What’s your instinct?',
    options: [
      {
        letter: 'A',
        text: 'Cut waste, bring my own bag, and do my part daily.',
        language: LoveLanguageId.ActsOfService,
      },
      {
        letter: 'B',
        text: 'Back bold coastal defences and smart urban tech.',
        language: LoveLanguageId.GiftGiving,
      },
      {
        letter: 'C',
        text: 'Rally neighbours so nobody gets left behind.',
        language: LoveLanguageId.WordsOfAffirmation,
      },
    ],
  },
  {
    id: 7,
    prompt: 'What makes a place in Singapore feel like home to you?',
    options: [
      {
        letter: 'A',
        text: 'Familiar faces and unhurried chats at the void deck.',
        language: LoveLanguageId.QualityTime,
      },
      {
        letter: 'B',
        text: 'The smell of rain on grass and the sound of koels at dawn.',
        language: LoveLanguageId.PhysicalTouch,
      },
      {
        letter: 'C',
        text: 'Seeing how carefully every square metre is planned for us.',
        language: LoveLanguageId.ActsOfService,
      },
    ],
  },
  {
    id: 8,
    prompt: 'If you could leave one mark on Singapore’s future, what would it be?',
    options: [
      {
        letter: 'A',
        text: 'A greener, cleaner neighbourhood that runs like clockwork.',
        language: LoveLanguageId.ActsOfService,
      },
      {
        letter: 'B',
        text: 'An archive of everyday stories people never forget.',
        language: LoveLanguageId.WordsOfAffirmation,
      },
      {
        letter: 'C',
        text: 'A bold, sustainable design idea that solves tomorrow’s crunch.',
        language: LoveLanguageId.GiftGiving,
      },
    ],
  },
];

export interface ResultProfile {
  id: LoveLanguageId;
  language: string;
  archetype: string;
  specimenCode: string;
  accentHex: string;
  accentBgHex: string;
  vibe: string;
  impact: string;
}

export const RESULT_PROFILES: Record<LoveLanguageId, ResultProfile> = {
  [LoveLanguageId.ActsOfService]: {
    id: LoveLanguageId.ActsOfService,
    language: 'Acts of Service',
    archetype: 'The Everyday Steward',
    specimenCode: 'SCG-01 · STEWARD',
    accentHex: '#1F5E5B',
    accentBgHex: '#E5EFEF',
    vibe: 'You notice the quiet magic that makes Singapore work—clean streets, seamless trains, shaded walks. Love, to you, is showing up consistently and keeping things running.',
    impact:
      'Big plans only work when people live them out. By recycling right, conserving water and energy, and caring for shared spaces, you turn urban blueprints into everyday reality.',
  },
  [LoveLanguageId.QualityTime]: {
    id: LoveLanguageId.QualityTime,
    language: 'Quality Time',
    archetype: 'The Neighbourhood Wanderer',
    specimenCode: 'SCG-02 · WANDERER',
    accentHex: '#C87D32',
    accentBgHex: '#F7EBDC',
    vibe: 'You fall for Singapore in the unhurried moments—kopi catch-ups, evening strolls, and crowded hawker tables. For you, a great city is measured by how well it brings people together.',
    impact:
      'Spaces only become places when people fill them with life. By supporting local heartland businesses and participating in community placemaking, you keep Singapore’s social glue strong.',
  },
  [LoveLanguageId.WordsOfAffirmation]: {
    id: LoveLanguageId.WordsOfAffirmation,
    language: 'Words of Affirmation',
    archetype: 'The Storykeeper',
    specimenCode: 'SCG-03 · STORYKEEPER',
    accentHex: '#B84A39',
    accentBgHex: '#F5E5E2',
    vibe: 'You see the soul beneath the skyline. From old street names to multi-generational hawkers, you love Singapore for its memories, quirks, and voices.',
    impact:
      'Cities lose their anchor when they forget their past. By documenting local heritage, sparking conversations, and championing diverse stories, you ensure progress never erases identity.',
  },
  [LoveLanguageId.GiftGiving]: {
    id: LoveLanguageId.GiftGiving,
    language: 'Gift Giving',
    archetype: 'The Future Builder',
    specimenCode: 'SCG-04 · BUILDER',
    accentHex: '#B3821E',
    accentBgHex: '#F6EEDB',
    vibe: 'You’re energized by possibilities. You love how Singapore dares to reimagine limits—turning reservoirs into parks and planning decades ahead.',
    impact:
      'Tomorrow’s challenges need fresh eyes. By sharing ideas in public consultations, testing green habits, and backing bold urban innovations, you help shape an island built to last.',
  },
  [LoveLanguageId.PhysicalTouch]: {
    id: LoveLanguageId.PhysicalTouch,
    language: 'Physical Touch',
    archetype: 'The Grounded Explorer',
    specimenCode: 'SCG-05 · EXPLORER',
    accentHex: '#2D4F3E',
    accentBgHex: '#E5EDE8',
    vibe: 'You connect with Singapore through your senses—wind off East Coast, mud on your shoes at Sungei Buloh, canopy shade overhead. You love the nature woven into our concrete.',
    impact:
      'You protect what you feel close to. By joining biodiversity walks, reporting wildlife sightings, and keeping our green corridors clean, you defend Singapore’s wild heart.',
  },
};

export interface PairTradeOff {
  pairTitle: string;
  sharedSpark: string;
  tradeOffHeading: string;
  tradeOffDetail: string;
}

const SAME_TYPE_COMPARISON: Omit<PairTradeOff, 'pairTitle'> = {
  sharedSpark:
    'Instant mutual understanding—you both notice and nurture the exact same magic in Singapore.',
  tradeOffHeading: 'Echo Chamber vs. Blind Spots',
  tradeOffDetail:
    'You’ll effortlessly champion shared causes together, but remember to leave room for neighbours who love other parts of the island.',
};

function makePairKey(a: LoveLanguageId, b: LoveLanguageId): string {
  return [a, b].sort().join('__');
}

const CROSS_PAIR_MATRIX: Record<string, Omit<PairTradeOff, 'pairTitle'>> = {
  [makePairKey(LoveLanguageId.ActsOfService, LoveLanguageId.GiftGiving)]: {
    sharedSpark: 'Both build a resilient, future-ready city.',
    tradeOffHeading: 'Efficiency vs. Experimentation',
    tradeOffDetail:
      'Service wants proven reliability; Gift Giving wants to test bold, untried ideas.',
  },
  [makePairKey(LoveLanguageId.QualityTime, LoveLanguageId.WordsOfAffirmation)]: {
    sharedSpark: 'Both protect heartland warmth and soul.',
    tradeOffHeading: 'Living Now vs. Preserving Then',
    tradeOffDetail:
      'Quality Time wants vibrant, evolving hangouts; Storykeepers want heritage kept intact.',
  },
  [makePairKey(LoveLanguageId.PhysicalTouch, LoveLanguageId.GiftGiving)]: {
    sharedSpark: 'Both care deeply about Singapore’s green future.',
    tradeOffHeading: 'Wild vs. Engineered',
    tradeOffDetail:
      'Touch wants untouched nature; Gift Giving sees smart, engineered landscapes as the way forward.',
  },
  [makePairKey(LoveLanguageId.ActsOfService, LoveLanguageId.QualityTime)]: {
    sharedSpark: 'Both treasure functional, welcoming neighbourhoods.',
    tradeOffHeading: 'Order vs. Spontaneity',
    tradeOffDetail:
      'Service values neat, planned spaces; Quality Time thrives on organic, messy community life.',
  },
  [makePairKey(LoveLanguageId.WordsOfAffirmation, LoveLanguageId.PhysicalTouch)]: {
    sharedSpark: 'Both feel a deep, personal attachment to the land.',
    tradeOffHeading: 'Memory vs. Presence',
    tradeOffDetail:
      'Storykeepers hold onto historical meaning; Explorers connect with the living landscape today.',
  },
  [makePairKey(LoveLanguageId.ActsOfService, LoveLanguageId.PhysicalTouch)]: {
    sharedSpark: 'Both steward Singapore’s physical environment every day.',
    tradeOffHeading: 'Manicured vs. Untamed',
    tradeOffDetail:
      'Service appreciates tidy, well-maintained parks; Touch craves wild, uncurated biodiversity.',
  },
  [makePairKey(LoveLanguageId.ActsOfService, LoveLanguageId.WordsOfAffirmation)]: {
    sharedSpark: 'Both honour the hard work that built modern Singapore.',
    tradeOffHeading: 'Systems vs. Sentiment',
    tradeOffDetail:
      'Service upgrades infrastructure for smooth living; Storykeepers fight to save old landmarks from renewal.',
  },
  [makePairKey(LoveLanguageId.QualityTime, LoveLanguageId.PhysicalTouch)]: {
    sharedSpark: 'Both love slowing down and soaking in Singapore’s outdoors and neighbourhoods.',
    tradeOffHeading: 'Bustling vs. Quiet',
    tradeOffDetail:
      'Quality Time seeks lively social hubs; Touch looks for peaceful green escapes away from crowds.',
  },
  [makePairKey(LoveLanguageId.QualityTime, LoveLanguageId.GiftGiving)]: {
    sharedSpark: 'Both want Singapore to be an exciting, joyful place to live.',
    tradeOffHeading: 'Familiar vs. Futuristic',
    tradeOffDetail:
      'Quality Time loves classic kopi spots and routines; Gift Giving chases novel spaces and next-gen districts.',
  },
  [makePairKey(LoveLanguageId.WordsOfAffirmation, LoveLanguageId.GiftGiving)]: {
    sharedSpark: 'Both care deeply about Singapore’s long-term identity.',
    tradeOffHeading: 'Roots vs. Reinvention',
    tradeOffDetail:
      'Storykeepers look backward to anchor who we are; Future Builders look decades ahead to reimagine what we can become.',
  },
};

export function getPairComparison(userLanguage: LoveLanguageId, friendLanguage: LoveLanguageId): PairTradeOff {
  if (userLanguage === friendLanguage) {
    return {
      pairTitle: `${userLanguage} + ${friendLanguage} (Same-Type Match)`,
      ...SAME_TYPE_COMPARISON,
    };
  }
  const entry = CROSS_PAIR_MATRIX[makePairKey(userLanguage, friendLanguage)];
  return {
    pairTitle: `${userLanguage} + ${friendLanguage}`,
    ...(entry ?? SAME_TYPE_COMPARISON),
  };
}

/**
 * Computes the user's top Love Language using the exact 1-point-per-answer mapping
 * and tie-breaker rule:
 * "If two or more Love Languages tie for the highest score, award the language chosen
 * in Q8 (or Q1 if neither was chosen in Q8)."
 */
export function calculateQuizResult(answers: (LoveLanguageId | null)[]): {
  winner: LoveLanguageId;
  scores: Record<LoveLanguageId, number>;
} {
  const scores: Record<LoveLanguageId, number> = {
    [LoveLanguageId.ActsOfService]: 0,
    [LoveLanguageId.QualityTime]: 0,
    [LoveLanguageId.WordsOfAffirmation]: 0,
    [LoveLanguageId.GiftGiving]: 0,
    [LoveLanguageId.PhysicalTouch]: 0,
  };

  for (const ans of answers) {
    if (ans) {
      scores[ans] += 1;
    }
  }

  const maxScore = Math.max(...Object.values(scores));
  const tied = LOVE_LANGUAGE_ORDER.filter((lang) => scores[lang] === maxScore);

  if (tied.length === 1) {
    return { winner: tied[0], scores };
  }

  const q8Choice = answers[7];
  if (q8Choice && tied.includes(q8Choice)) {
    return { winner: q8Choice, scores };
  }

  const q1Choice = answers[0];
  if (q1Choice && tied.includes(q1Choice)) {
    return { winner: q1Choice, scores };
  }

  // Deterministic fallback if a 3-way tie excludes both Q8 and Q1: prefer the most recent tied answer
  for (let i = answers.length - 1; i >= 0; i--) {
    const choice = answers[i];
    if (choice && tied.includes(choice)) {
      return { winner: choice, scores };
    }
  }

  return { winner: tied[0], scores };
}

export const GALLERY_INFO = {
  location: 'The URA Centre, 45 Maxwell Road, Singapore 069118',
  shortLocation: '45 Maxwell Rd, S069118',
  hours: 'Monday – Saturday, 9:00 AM – 5:00 PM (Closed on Sundays & Public Holidays)',
  shortHours: 'Mon–Sat, 9am–5pm (Closed Sun & PH)',
  admission: 'Free Admission',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Singapore+City+Gallery+069118',
  campaignUrl: 'https://www.ura.gov.sg/get-involved/singapore-city-gallery/',
  campaignUrlDisplay: 'ura.gov.sg/get-involved/singapore-city-gallery/',
  shareUrl: 'https://sgll-one.vercel.app/',
};
