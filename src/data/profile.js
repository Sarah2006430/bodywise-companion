export const AGE_RANGES = [
  ['under18', 'Under 18'],
  ['18-24', '18–24'],
  ['25-34', '25–34'],
  ['35plus', '35+'],
];

export const BOUGHT_ON = [
  ['amazon', 'Amazon'],
  ['nykaa', 'Nykaa'],
  ['website', 'Bodywise website'],
  ['other', 'Somewhere else'],
];

export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const labelOf = (list, value) => list.find(([v]) => v === value)?.[1] ?? '–';
