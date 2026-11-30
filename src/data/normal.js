// "Is this normal?" answers. level: 'normal' | 'watch' | 'stop'.
// General guidance, deliberately cautious. Not medical advice.

const SHARED_STOP = [
  {
    id: 'swelling',
    q: 'Swelling, hives, or trouble breathing',
    level: 'stop',
    a: 'This can be an allergic reaction. Stop now and get medical help immediately.',
  },
  {
    id: 'burning',
    q: 'Burning or stinging that lasts after rinsing',
    level: 'stop',
    a: 'A short tingle can be normal, but burning that stays is not. Stop using it and talk to a doctor.',
  },
];

export const NORMAL = {
  acne: [
    { id: 'tight', q: 'My skin feels tight or a bit dry', level: 'normal', a: 'Common in the first 1–2 weeks with salicylic acid. Moisturise after showering and use it once a day until it settles.' },
    { id: 'tingle', q: 'A light tingle while it is on', level: 'normal', a: 'A mild tingle that goes away when you rinse is usual for acids. Rinse sooner if it bothers you.' },
    { id: 'purge', q: 'A few new spots in the first weeks', level: 'watch', a: 'Some people get a short flare as clogged pores clear. If it is still getting worse after 4 weeks, or the spots are painful, talk to a doctor.' },
    { id: 'peel', q: 'Peeling or flaking', level: 'watch', a: 'Go down to every other day and moisturise. If it does not settle within a week, stop and ask a doctor.' },
    { id: 'slow', q: 'No change after 3 weeks', level: 'normal', a: 'Body acne usually takes 4–12 weeks. Keep going and keep checking in. If nothing changes by week 8, talk to a doctor.' },
    { id: 'red', q: 'Red, itchy rash', level: 'stop', a: 'This is not normal. Stop using it and tap "Something\'s wrong".' },
    { id: 'dark', q: 'New dark patches', level: 'stop', a: 'New pigmentation should not happen. Stop now and talk to a doctor. Early action helps it fade.' },
    ...SHARED_STOP,
  ],
  spots: [
    { id: 'slow', q: 'Spots are not fading yet', level: 'normal', a: 'Dark spots fade slowly, often over 2–3 months, and faster with daily sunscreen on exposed skin.' },
    { id: 'dry', q: 'My skin still feels dry', level: 'watch', a: 'This lotion targets spots, so very dry skin may need a richer moisturiser on top.' },
    { id: 'sticky', q: 'It feels a bit sticky at first', level: 'normal', a: 'Use a smaller amount and give it a minute to absorb.' },
    { id: 'red', q: 'Redness or itching where I apply it', level: 'stop', a: 'Stop using it and tap "Something\'s wrong".' },
    { id: 'dark', q: 'Spots look darker than before', level: 'stop', a: 'This should not happen. Stop and talk to a doctor.' },
    ...SHARED_STOP,
  ],
  underarm: [
    { id: 'shave', q: 'It stings after shaving', level: 'watch', a: 'Freshly shaved skin is sensitive. Wait 24 hours after shaving or waxing before applying.' },
    { id: 'slow', q: 'My underarms are not lighter yet', level: 'normal', a: 'Tone changes are slow, often 2–3 months. Odour control should be clear sooner.' },
    { id: 'itch', q: 'Itching or a rash', level: 'stop', a: 'Stop using it and tap "Something\'s wrong".' },
    { id: 'dark', q: 'My underarms look darker than before', level: 'stop', a: 'Stop straight away and talk to a doctor. Darkening can get worse if you keep using it.' },
    ...SHARED_STOP,
  ],
  hairfall: [
    { id: 'shed', q: 'I still see hair in the drain', level: 'normal', a: 'Losing some hair every wash is normal. Track whether it is less over weeks, not days.' },
    { id: 'slow', q: 'No difference after a month', level: 'normal', a: 'Hair fall often takes 2–3 months to improve. Keep going and keep checking in.' },
    { id: 'dry', q: 'My scalp feels dry or itchy', level: 'watch', a: 'Use lukewarm water and keep conditioner on the lengths. If the itch stays, talk to a doctor.' },
    { id: 'more', q: 'Hair fall is clearly worse than before', level: 'stop', a: 'If it is clearly worse after 2–3 weeks, stop and talk to a doctor. The cause may not be something a shampoo can fix.' },
    { id: 'patch', q: 'Bald patches or sudden heavy fall', level: 'stop', a: 'This needs a doctor, not a new product. Book a consult.' },
    ...SHARED_STOP,
  ],
};

export const LEVELS = {
  normal: { label: 'Normal', tone: 'ok' },
  watch: { label: 'Keep an eye on it', tone: 'watch' },
  stop: { label: 'Stop and get help', tone: 'stop' },
};
