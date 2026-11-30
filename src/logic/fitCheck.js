// Rule-based fit check. Each rule comes from a pain point in the customer interviews.
import { getProduct } from '../data/products.js';

export function getQuestions(product) {
  const hair = product.area === 'hair';
  return [
    {
      id: 'type',
      text: hair ? 'What is your scalp like?' : 'What is your skin like?',
      options: hair
        ? [['dry', 'Dry / flaky'], ['oily', 'Oily'], ['normal', 'Normal']]
        : [['dry', 'Dry'], ['oily', 'Oily'], ['combination', 'Combination'], ['normal', 'Normal']],
    },
    {
      id: 'sensitive',
      text: hair
        ? 'Does your scalp get itchy or irritated easily?'
        : 'Does your skin react easily (redness, itching, dark patches)?',
      options: [['yes', 'Yes'], ['sometimes', 'Sometimes'], ['no', 'No']],
    },
    {
      id: 'pastReaction',
      text: 'Has any skincare or haircare product ever given you a bad reaction?',
      options: [['yes', 'Yes'], ['no', 'No']],
    },
    {
      id: 'actives',
      text: 'Have you used products with acids or "actives" before (e.g. salicylic acid, glycolic acid, retinol)?',
      options: [['never', 'Never'], ['little', 'A little'], ['regular', 'Regularly']],
    },
    {
      id: 'layering',
      text: hair
        ? 'Are you using any other treatment on your scalp right now (serum, oil, medicine)?'
        : 'Are you using any other acne or brightening product on the same area?',
      options: [['yes', 'Yes'], ['no', 'No']],
    },
    {
      id: 'severe',
      text: hair
        ? 'Is your hair fall sudden, in patches, or very heavy?'
        : 'Is the area broken, bleeding, very painful or spreading fast?',
      options: [['yes', 'Yes'], ['no', 'No']],
    },
    {
      id: 'pregnant',
      text: 'Are you pregnant or breastfeeding?',
      options: [['yes', 'Yes'], ['no', 'No'], ['skip', 'Prefer not to say']],
    },
  ];
}

// verdict: 'good' | 'care' | 'doctor'
export function runFitCheck(productId, a) {
  const product = getProduct(productId);
  const reasons = [];
  const tips = [];
  let verdict = 'good';
  let suggestId = null;

  const raise = (level) => {
    const order = { good: 0, care: 1, doctor: 2 };
    if (order[level] > order[verdict]) verdict = level;
  };

  const sensitive = a.sensitive === 'yes' || a.sensitive === 'sometimes';
  const reacted = a.pastReaction === 'yes';

  // Serious signs: see a doctor first.
  if (a.severe === 'yes') {
    raise('doctor');
    reasons.push(
      product.area === 'hair'
        ? 'Sudden, patchy or very heavy hair fall can have a cause a shampoo cannot fix. A doctor should check it first.'
        : 'Broken, painful or fast-spreading skin needs a doctor before any active product.'
    );
  }
  if (a.pregnant === 'yes' && product.active === 'salicylic') {
    raise('doctor');
    reasons.push('You are pregnant or breastfeeding. Check with a doctor before using salicylic acid.');
  }

  // Strength choice (Customer D: "1% or 2%?").
  if (product.active === 'salicylic') {
    if (product.strength === 2 && (a.actives === 'never' || sensitive || reacted)) {
      raise('care');
      suggestId = product.gentlerId;
      reasons.push(
        a.actives === 'never'
          ? 'You are new to acids. Start with the 1% version and move to 2% only if needed.'
          : 'Your skin reacts easily. The gentler 1% version is a safer start.'
      );
    } else if (product.strength === 1 && a.actives === 'regular' && !sensitive && !reacted) {
      tips.push('You are used to acids and your skin is not sensitive. If 1% does not help after 6–8 weeks, 2% is an option.');
    } else if (product.strength === 1) {
      reasons.push('1% is the right strength to start with.');
    }
    if (a.type === 'dry') {
      raise('care');
      reasons.push('Salicylic acid can dry the skin, and your skin is already dry. Start once a day and moisturise after.');
    }
  }

  // Sensitive skin or past reaction (Customers A and E).
  if (reacted) {
    raise('care');
    reasons.push('You have reacted to a product before. A patch test is a must, not optional.');
  } else if (sensitive) {
    raise('care');
    reasons.push('Your skin or scalp reacts easily. Do a patch test before using it fully.');
  }

  // Roll-on + sensitive (Customer A got pigmentation).
  if (product.category === 'underarm' && (sensitive || reacted)) {
    reasons.push('Underarm skin is thin. Watch closely for any darkening in week 1 and stop straight away if you see it.');
  }

  // Lotion + very dry skin (Customer A: "not nourishing enough").
  if (product.category === 'spots' && a.type === 'dry') {
    tips.push('Your skin is dry. This lotion targets spots, so you may need a richer moisturiser on top.');
  }

  // Layering actives.
  if (a.layering === 'yes') {
    raise('care');
    reasons.push('Using two treatments on the same area increases the chance of irritation. Use one at a time, or ask a doctor how to combine them.');
  }

  if (product.area === 'hair' && a.type === 'dry') {
    tips.push('Dry scalp: keep conditioner on the lengths and avoid very hot water.');
  }

  if (verdict === 'good' && reasons.length === 0) {
    reasons.push('Nothing in your answers suggests a problem with this product.');
  }

  return {
    verdict,
    suggestId,
    reasons,
    tips,
    patchTest: verdict !== 'good' || sensitive || reacted,
  };
}

export const VERDICTS = {
  good: { label: 'Good fit', tone: 'good', line: 'This product looks right for you.' },
  care: { label: 'Use with care', tone: 'care', line: 'You can use it, but start carefully.' },
  doctor: { label: 'Talk to a doctor first', tone: 'doctor', line: 'Please check with a doctor before you start.' },
};
