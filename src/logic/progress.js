// Rule-based weekly progress note from check-ins.
// Score: 1 = no problem ... 5 = very bad. Irritation: 'none' | 'mild' | 'strong'.

export function weekNumber(startDate, date = new Date()) {
  const ms = new Date(date) - new Date(startDate);
  return Math.max(1, Math.floor(ms / (7 * 24 * 3600 * 1000)) + 1);
}

export function progressNote(checkins) {
  if (!checkins.length) {
    return { tone: 'neutral', title: 'No check-ins yet', text: 'Do your first check-in to set your starting point.' };
  }
  const first = checkins[0];
  const last = checkins[checkins.length - 1];
  const change = first.score - last.score; // positive = better
  const week = last.week;
  const recent = checkins.slice(-2);

  if (last.irritation === 'strong') {
    return { tone: 'bad', title: 'Your skin is reacting', text: 'Strong irritation is not normal. Stop using the product and tap "Something\'s wrong" to talk to a doctor.', sos: true };
  }
  if (recent.length === 2 && recent.every((c) => c.irritation === 'mild')) {
    return { tone: 'care', title: 'Mild irritation two weeks in a row', text: 'Use it less often (every other day). If it continues next week, talk to a doctor.' };
  }
  if (checkins.length === 1) {
    return { tone: 'neutral', title: 'Starting point saved', text: `Your starting score is ${first.score}/5. Check in again next week to see your progress.` };
  }
  if (change < 0) {
    return { tone: 'bad', title: 'It looks worse than when you started', text: `Your score went from ${first.score} to ${last.score}. Do not keep guessing: talk to a doctor about whether this product suits you.`, sos: true };
  }
  if (change === 0) {
    if (week >= 8) {
      return { tone: 'care', title: 'No change after 8 weeks', text: 'That is longer than usual. A doctor can check if this is the right product for you.' };
    }
    return { tone: 'neutral', title: 'No change yet: that is normal', text: `It is week ${week}. Most products take 4–12 weeks. Keep going and check in next week.` };
  }
  return {
    tone: 'good',
    title: "You're on track",
    text: `Week ${week}: your score went from ${first.score} to ${last.score}. This is normal progress. Keep going.`,
  };
}
