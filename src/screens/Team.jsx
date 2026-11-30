import { PRODUCTS, getProduct } from '../data/products';
import { SYMPTOMS } from '../data/support';

const symptomLabel = (id) => SYMPTOMS.find(([s]) => s === id)?.[1] ?? id;

// Sample numbers to show what the team would see at scale. Clearly labelled as sample data.
const SAMPLE = {
  onboarded: 1240,
  channels: [['Amazon', 52], ['Nykaa', 31], ['Bodywise website', 17]],
  verdicts: [['Good fit', 61, 'var(--s1)'], ['Use with care', 33, 'var(--sun)'], ['Doctor first', 6, 'var(--tomato)']],
  improvedByMonth1: 58,
  reports: { 'underarm-rollon': 14, 'sa-wash-2': 9, 'sa-wash-1': 3, 'spot-lotion': 2, 'hairfall-shampoo': 2 },
};

export default function Team({ state, go }) {
  const mine = state.reports || [];
  const max = Math.max(...Object.values(SAMPLE.reports));

  return (
    <section className="stack">
      <div className="team-head">
        <p className="where"><b>Mosaic team view.</b> Sample data to show the idea.</p>
        <h2>What customers are telling us</h2>
      </div>

      <div className="figures">
        <div><strong>{SAMPLE.onboarded.toLocaleString('en-IN')}</strong><small>customers onboarded</small></div>
        <div><strong>{SAMPLE.improvedByMonth1}%</strong><small>see progress by month 1</small></div>
      </div>

      <div className="section">
        <h3>Where they bought</h3>
        <div className="bars">
          {SAMPLE.channels.map(([name, pct]) => <Bar key={name} label={name} value={pct} suffix="%" />)}
        </div>
        <p className="soft small">Most buyers never visit our website. The code on the pack is how we reach them.</p>
      </div>

      <div className="section">
        <h3>Fit check results</h3>
        <div className="bars">
          {SAMPLE.verdicts.map(([name, pct, color]) => <Bar key={name} label={name} value={pct} suffix="%" color={color} />)}
        </div>
      </div>

      <div className="section warn">
        <h3>Reaction reports by product</h3>
        <div className="bars">
          {PRODUCTS.map((p) => <Bar key={p.id} label={p.name} value={SAMPLE.reports[p.id] || 0} max={max} color={p.color} />)}
        </div>
        <p className="soft small">
          The roll-on has the most reports. Before this, customers like this quietly stopped buying and the team never
          found out.
        </p>
      </div>

      <div className="section">
        <h3>Reports from this device ({mine.length})</h3>
        {mine.length === 0 ? (
          <p className="soft small">None yet. Try the "Something's wrong" button.</p>
        ) : (
          <table className="log">
            <thead><tr><th>Product</th><th>Week</th><th>Symptoms</th></tr></thead>
            <tbody>
              {[...mine].reverse().map((r) => (
                <tr key={r.date}>
                  <td>{getProduct(r.productId)?.name ?? 'Unknown'}</td>
                  <td>{r.week ?? '–'}</td>
                  <td>{r.symptoms.map(symptomLabel).join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <button className="go" onClick={() => go('codes')}>Print demo pack codes</button>
      <button className="textlink back" onClick={() => go(state.startDate ? 'home' : 'welcome')}>← Back to the customer app</button>
    </section>
  );
}

function Bar({ label, value, max = 100, suffix = '', color = 'var(--cobalt)' }) {
  return (
    <div>
      <div className="bar-top"><span>{label}</span><b>{value}{suffix}</b></div>
      <div className="bar-track"><span style={{ width: `${(value / max) * 100}%`, background: color }} /></div>
    </div>
  );
}
