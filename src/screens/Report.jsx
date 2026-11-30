import { useState } from 'react';
import { getProduct } from '../data/products';
import { getQuestions, VERDICTS } from '../logic/fitCheck';
import { weekNumber } from '../logic/progress';
import { otherLabel } from '../logic/routine';
import { SYMPTOMS } from '../data/support';

const fmt = (iso) => (iso ? new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '–');
const symptomLabel = (id) => SYMPTOMS.find(([s]) => s === id)?.[1] ?? id;

export default function Report({ state, go }) {
  const product = getProduct(state.productId);
  const [msg, setMsg] = useState('');
  const questions = getQuestions(product);
  const answerRows = questions
    .filter((q) => state.answers?.[q.id])
    .map((q) => [q.text, q.options.find(([v]) => v === state.answers[q.id])?.[1] ?? state.answers[q.id]]);
  const verdict = state.result ? VERDICTS[state.result.verdict].label : '–';
  const photos = state.checkins.filter((c) => c.photo);
  const reports = state.reports.filter((r) => r.productId === product.id);
  const week = state.startDate ? weekNumber(state.startDate) : null;

  const summaryText = () => {
    const lines = [
      `Skin/hair progress report (${fmt(new Date().toISOString())})`,
      `Product: ${product.name}`,
      `Started: ${fmt(state.startDate)}${week ? ` (week ${week})` : ''}`,
      `Fit check: ${verdict}`,
      ...answerRows.map(([q, a]) => `- ${q} ${a}`),
      state.otherProducts?.length ? `Also using: ${state.otherProducts.map(otherLabel).join(', ')}` : 'Also using: nothing else listed',
      'Weekly scores (1 clear, 5 very bad):',
      ...state.checkins.map((c) => `- Week ${c.week}: ${c.score}/5, irritation ${c.irritation}`),
      reports.length ? `Reactions reported: ${reports.map((r) => `week ${r.week ?? '?'}: ${r.symptoms.map(symptomLabel).join(', ')}`).join('; ')}` : 'Reactions reported: none',
    ];
    return lines.join('\n');
  };

  const share = async () => {
    const text = summaryText();
    try {
      if (navigator.share) {
        await navigator.share({ title: 'My progress report', text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setMsg('Copied. Paste it into WhatsApp or an email to your doctor.');
    } catch {
      setMsg("Couldn't share from this browser. Use \"Save as PDF\" instead.");
    }
  };

  return (
    <section className="stack report">
      <div className="head no-print">
        <p className="where"><b>Report for your doctor.</b> Everything in one place, so you don't have to remember it.</p>
      </div>

      <div className="sheet">
        <div className="sheet-head">
          <h2>Progress report</h2>
          <p className="soft small">Made {fmt(new Date().toISOString())} with Bodywise Companion</p>
        </div>

        <table className="log facts">
          <tbody>
            <tr><th>Product</th><td>{product.name}</td></tr>
            <tr><th>Started</th><td>{fmt(state.startDate)}{week ? `, now week ${week}` : ''}</td></tr>
            <tr><th>Fit check</th><td>{verdict}</td></tr>
            <tr><th>Also using</th><td>{state.otherProducts?.length ? state.otherProducts.map(otherLabel).join(', ') : 'Nothing else listed'}</td></tr>
          </tbody>
        </table>

        {answerRows.length > 0 && (
          <div className="section">
            <h3>About my {product.area === 'hair' ? 'hair and scalp' : 'skin'}</h3>
            <table className="log facts">
              <tbody>
                {answerRows.map(([q, a]) => <tr key={q}><th>{q}</th><td>{a}</td></tr>)}
              </tbody>
            </table>
          </div>
        )}

        <div className="section">
          <h3>Weekly check-ins</h3>
          {state.checkins.length === 0 ? (
            <p className="soft small">No check-ins yet.</p>
          ) : (
            <table className="log">
              <thead><tr><th>Week</th><th>Date</th><th>Score</th><th>Irritation</th></tr></thead>
              <tbody>
                {state.checkins.map((c) => (
                  <tr key={c.week}><td>{c.week}</td><td>{fmt(c.date)}</td><td>{c.score} / 5</td><td>{c.irritation}</td></tr>
                ))}
              </tbody>
            </table>
          )}
          <p className="soft small">Score: 1 = clear, 5 = very bad.</p>
        </div>

        {photos.length > 0 && (
          <div className="section">
            <h3>Photos</h3>
            <div className="pair">
              {[photos[0], photos.length > 1 ? photos[photos.length - 1] : null].filter(Boolean).map((c) => (
                <figure key={c.week}>
                  <img src={c.photo} alt={`Week ${c.week}`} />
                  <figcaption>Week {c.week}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        <div className={`section ${reports.length ? 'warn' : ''}`}>
          <h3>Reactions reported</h3>
          {reports.length === 0 ? (
            <p className="soft small">None.</p>
          ) : (
            <ul className="points">
              {reports.map((r) => (
                <li key={r.date}>{fmt(r.date)}{r.week ? ` (week ${r.week})` : ''}: {r.symptoms.map(symptomLabel).join(', ')}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="no-print stack">
        <button className="go" onClick={() => window.print()}>Save as PDF or print</button>
        <button className="textlink" onClick={share}>Share as text instead</button>
        {msg && <p className="soft small" role="status">{msg}</p>}
        <button className="textlink back" onClick={() => go('home')}>← Back to my plan</button>
      </div>
    </section>
  );
}
