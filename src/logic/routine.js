// Routine & clash checker. Rule-based, cautious, general guidance.
import { getProduct } from '../data/products.js';

export const OTHER_PRODUCTS = [
  { id: 'sunscreen', label: 'Sunscreen', area: 'skin' },
  { id: 'moisturiser', label: 'Moisturiser / body lotion', area: 'skin' },
  { id: 'retinol', label: 'Retinol / retinoid', area: 'skin' },
  { id: 'aha', label: 'Glycolic or lactic acid (AHA)', area: 'skin' },
  { id: 'bpo', label: 'Benzoyl peroxide', area: 'skin' },
  { id: 'other_sa', label: 'Another salicylic acid product', area: 'skin' },
  { id: 'vitc', label: 'Vitamin C serum', area: 'skin' },
  { id: 'niacinamide', label: 'Niacinamide', area: 'skin' },
  { id: 'scrub', label: 'Body scrub / loofah scrubbing', area: 'skin' },
  { id: 'hair_oil', label: 'Hair oil', area: 'hair' },
  { id: 'conditioner', label: 'Conditioner', area: 'hair' },
  { id: 'dandruff', label: 'Anti-dandruff shampoo', area: 'hair' },
  { id: 'minoxidil', label: 'Minoxidil', area: 'hair' },
  { id: 'hair_serum', label: 'Hair serum', area: 'hair' },
  { id: 'colour', label: 'Hair colour / chemical treatment', area: 'hair' },
  { id: 'supplements', label: 'Hair or biotin supplements', area: 'hair' },
  { id: 'prescription', label: 'Something a doctor prescribed', area: 'any' },
];

export const otherLabel = (id) => OTHER_PRODUCTS.find((o) => o.id === id)?.label ?? id;

// level: 'avoid' | 'care' | 'doctor' | 'ok'
export function checkRoutine(productId, selected, answers = {}) {
  const p = getProduct(productId);
  const has = (id) => selected.includes(id);
  const clashes = [];
  const tips = [];
  const add = (id, level, text) => has(id) && clashes.push({ id, level, text });

  if (p.active === 'salicylic') {
    add('other_sa', 'avoid', `You'd be doubling up on salicylic acid. Use only one salicylic product on the same skin.`);
    add('aha', 'avoid', 'Two exfoliating acids together often cause dryness and peeling. Use them on different days.');
    add('scrub', 'avoid', "Don't scrub skin you're treating with acid. The wash already does the exfoliating.");
    add('retinol', 'care', 'Retinol plus salicylic acid on the same skin can irritate. Use the wash in the morning and retinol at night, or alternate days.');
    add('bpo', 'care', 'Benzoyl peroxide plus salicylic acid can over-dry. Use one in the morning and one at night, and drop one if skin gets red.');
    if (!has('sunscreen')) tips.push('Acids make skin more sensitive to sun. Use sunscreen on any treated skin that sees daylight.');
    if (answers.type === 'dry' && !has('moisturiser')) tips.push('Your skin is dry. Add a moisturiser after your shower.');
  }

  if (p.active === 'brightening') {
    add('aha', 'care', 'Acids plus a brightening product can irritate. Use them on different days, and stop if you see redness.');
    add('retinol', 'care', 'Retinol plus a brightening product can irritate. Use them on alternate nights.');
    add('scrub', 'avoid', "Don't scrub the area you're treating. It can cause irritation and darkening.");
    if (p.category === 'underarm') {
      add('other_sa', 'care', 'Keep acids away from your underarms while using the roll-on. Underarm skin is thin and darkens easily.');
    }
    if (p.category === 'spots' && !has('sunscreen')) tips.push('Spots fade much slower without sunscreen. Use it daily on exposed skin.');
  }

  if (p.area === 'hair') {
    add('dandruff', 'care', 'Use the anti-dandruff shampoo and this one on alternate washes, so your scalp is not stripped.');
    add('colour', 'care', 'Wait 2–3 days after colouring or a chemical treatment before using a treatment shampoo, and patch test.');
    add('minoxidil', 'ok', 'Fine together. Apply minoxidil on a dry scalp after washing, exactly as your doctor advised.');
    add('hair_oil', 'ok', 'Fine. Oil before washing, then shampoo it out properly.');
    add('supplements', 'ok', 'Fine. Supplements work from the inside and usually take about 3 months to show.');
  }

  add('prescription', 'doctor', 'Ask your doctor before combining this with something they prescribed.');

  const count = selected.filter((id) => id !== 'prescription').length + 1;
  if (count >= 5) {
    tips.push(`You're using ${count} products. More is not better: too many actives is a common reason skin gets irritated. Keep only what you need.`);
  }

  return { clashes, tips, routine: buildRoutine(p, has) };
}

function buildRoutine(p, has) {
  if (p.area === 'hair') {
    return [
      {
        title: 'Wash day',
        steps: [
          has('hair_oil') && 'Hair oil, 1–2 hours before washing (optional)',
          has('dandruff') ? `${p.name} (alternate with anti-dandruff shampoo)` : p.name,
          has('conditioner') && 'Conditioner on the lengths, not the scalp',
          has('hair_serum') && 'Hair serum on damp lengths',
        ].filter(Boolean),
      },
      {
        title: 'Every day',
        steps: [
          has('minoxidil') && 'Minoxidil on a dry scalp, as prescribed',
          has('supplements') && 'Supplements, as directed on the pack',
          'Gentle combing, no tight hairstyles',
        ].filter(Boolean),
      },
    ];
  }

  if (p.category === 'underarm') {
    return [
      { title: 'Morning', steps: ['Shower and dry underarms completely', p.name] },
      { title: 'Night', steps: ['Nothing on underarms. Let the skin rest.'] },
    ];
  }

  const morning = [
    p.category === 'acne' ? `${p.name} in the shower` : p.name,
    has('vitc') && 'Vitamin C serum',
    has('niacinamide') && 'Niacinamide',
    has('moisturiser') && p.category === 'acne' && 'Moisturiser',
    'Sunscreen on skin that sees daylight (last step)',
  ].filter(Boolean);

  const night = [
    p.category === 'spots' && p.name,
    has('retinol') && 'Retinol (not on the same night as other acids)',
    has('aha') && 'AHA, only on days you skip the salicylic wash',
    has('bpo') && 'Benzoyl peroxide, if you use it',
    has('moisturiser') && 'Moisturiser',
    has('prescription') && 'Your prescription, as your doctor said',
  ].filter(Boolean);

  return [
    { title: 'Morning', steps: morning },
    { title: 'Night', steps: night.length ? night : ['Nothing extra needed. Keep it simple.'] },
  ];
}
