// Demo product list. Names are descriptive, not official listings —
// check exact names, ingredients and usage on bebodywise.com before presenting.

export const PRODUCTS = [
  {
    id: 'sa-wash-1',
    name: 'Salicylic Acid Body Wash 1%',
    area: 'skin',
    category: 'acne',
    concern: 'Body acne, bumps, strawberry skin',
    active: 'salicylic',
    strength: 1,
    strongerId: 'sa-wash-2',
    kind: 'pump',
    color: '#1f3fbf',
    howToUse: [
      'Use on wet skin in the shower.',
      'Lather on the affected area and leave it on for about 60 seconds, then rinse.',
      'Week 1: once a day. If your skin is fine, you can go up to twice a day.',
      'Follow with a light moisturiser if your skin feels tight or dry.',
    ],
  },
  {
    id: 'sa-wash-2',
    name: 'Salicylic Acid Body Wash 2%',
    area: 'skin',
    category: 'acne',
    concern: 'Stubborn body acne, bumps',
    active: 'salicylic',
    strength: 2,
    gentlerId: 'sa-wash-1',
    kind: 'pump',
    color: '#0b1f6b',
    howToUse: [
      'Use on wet skin in the shower.',
      'Lather on the affected area and leave it on for about 60 seconds, then rinse.',
      'Start once a day. Only go up to twice a day if there is no dryness or stinging.',
      'Always follow with a moisturiser.',
    ],
  },
  {
    id: 'spot-lotion',
    name: 'Spot-Correcting Body Lotion',
    area: 'skin',
    category: 'spots',
    concern: 'Dark spots and uneven tone on the body',
    active: 'brightening',
    kind: 'tube',
    color: '#f6c445',
    howToUse: [
      'Apply on clean, dry skin once or twice a day.',
      'Massage in until absorbed.',
      'If your skin is very dry, layer a richer moisturiser on top.',
      'Use sunscreen on exposed areas: spots fade slower without it.',
    ],
  },
  {
    id: 'underarm-rollon',
    name: 'Underarm Roll-on',
    area: 'skin',
    category: 'underarm',
    concern: 'Underarm odour and dark underarms',
    active: 'brightening',
    kind: 'rollon',
    color: '#5aa9e6',
    howToUse: [
      'Apply on clean, completely dry underarms.',
      'Do not apply right after shaving or waxing: wait 24 hours.',
      'Stop if you notice stinging, itching or darkening.',
    ],
  },
  {
    id: 'hairfall-shampoo',
    name: 'Hair Fall Control Shampoo',
    area: 'hair',
    category: 'hairfall',
    concern: 'Hair fall and thinning',
    active: 'hair',
    kind: 'bottle',
    color: '#d94f7c',
    howToUse: [
      'Use every time you wash your hair. Weekly use is fine if that is how often you wash.',
      'Massage gently into the scalp for 1–2 minutes, then rinse.',
      'Use conditioner on the lengths, not the scalp.',
      'Avoid very hot water and rough towel-drying.',
    ],
  },
];

// What is normal over 90 days, by product category.
// Hedged on purpose: everyone is different.
export const TIMELINES = {
  acne: [
    { when: 'Week 1–2', title: 'Skin adjusts', text: 'Slight dryness or tightness can be normal. Redness, burning or dark patches are not: tap "Something\'s wrong".' },
    { when: 'Month 1', title: 'First signs', text: 'Active spots often start to calm down and fade.' },
    { when: 'Month 2', title: 'Fewer new breakouts', text: 'New bumps should appear less often.' },
    { when: 'Month 3', title: 'Visibly clearer', text: 'Many people see clearly smoother, clearer skin by now.' },
  ],
  spots: [
    { when: 'Week 1–2', title: 'Skin adjusts', text: 'Skin should feel soft. If it feels very dry, add a richer moisturiser.' },
    { when: 'Month 1', title: 'Texture improves', text: 'Skin usually feels smoother. Spots take longer.' },
    { when: 'Month 2', title: 'Spots start fading', text: 'Dark spots can begin to look lighter, especially with sunscreen.' },
    { when: 'Month 3', title: 'More even tone', text: 'A more noticeable difference in spots and tone.' },
  ],
  underarm: [
    { when: 'Week 1', title: 'Watch closely', text: 'This is the most important week. Any stinging, itching or darkening means stop.' },
    { when: 'Month 1', title: 'Freshness', text: 'Odour control should be clear. Tone changes are slow.' },
    { when: 'Month 2', title: 'Gradual change', text: 'Some people notice slightly more even underarms.' },
    { when: 'Month 3', title: 'Review', text: 'If there is no change or it looks darker, talk to a doctor.' },
  ],
  hairfall: [
    { when: 'Week 1–4', title: 'Settling in', text: 'Keep track of hair fall on wash days. Results take time: do not judge yet.' },
    { when: 'Month 2', title: 'Less shedding', text: 'Many people notice fewer hairs in the drain and on the comb.' },
    { when: 'Month 3', title: 'Steady improvement', text: 'Hair fall usually feels more under control.' },
    { when: 'Month 4+', title: 'Keep going', text: 'If hair fall has not changed, the cause may be inside (stress, diet, hormones): talk to a doctor.' },
  ],
};

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
