// 13-week card, like a pill calendar: each check-in fills its week with the score colour.
export default function WeekCard({ checkins, currentWeek }) {
  const byWeek = Object.fromEntries(checkins.map((c) => [c.week, c]));
  return (
    <div className="card13">
      <div className="cells" role="list" aria-label="90-day check-in card">
        {Array.from({ length: 13 }, (_, i) => {
          const w = i + 1;
          const c = byWeek[w];
          const cls = ['cell', c ? `filled s${c.score}` : '', w === currentWeek ? 'today' : ''].join(' ');
          return (
            <div
              key={w}
              role="listitem"
              className={cls}
              style={c ? { animationDelay: `${i * 40}ms` } : undefined}
              aria-label={c ? `Week ${w}: score ${c.score} of 5` : `Week ${w}: no check-in`}
            >
              {c && <span className="n">{c.score}</span>}
              {w}
            </div>
          );
        })}
      </div>
      <div className="key">
        <span><i className="s1" /> 1 clear</span>
        <span><i className="s3" /> 3 noticeable</span>
        <span><i className="s5" /> 5 very bad</span>
      </div>
    </div>
  );
}
