import { getProduct } from '../data/products';
import { OTHER_PRODUCTS, checkRoutine } from '../logic/routine';

const LEVEL = {
  avoid: { label: "Don't combine", tone: 'stop' },
  care: { label: 'Use carefully', tone: 'watch' },
  doctor: { label: 'Ask a doctor', tone: 'stop' },
  ok: { label: 'Fine together', tone: 'ok' },
};

export default function Routine({ state, update, go }) {
  const product = getProduct(state.productId);
  const selected = state.otherProducts || [];
  const options = OTHER_PRODUCTS.filter((o) => o.area === product.area || o.area === 'any');
  const { clashes, tips, routine } = checkRoutine(product.id, selected, state.answers);

  const toggle = (id) =>
    update({ otherProducts: selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id] });

  return (
    <section className="stack">
      <div className="head">
        <p className="where"><b>My routine.</b> Alongside your {product.name}</p>
        <h2>What else do you use?</h2>
        <p className="soft small">Tick everything you put on the same {product.area === 'hair' ? 'hair and scalp' : 'skin'}.</p>
      </div>

      <div className="chips">
        {options.map((o) => (
          <button key={o.id} className="pick" aria-pressed={selected.includes(o.id)} onClick={() => toggle(o.id)}>
            {o.label}
          </button>
        ))}
      </div>

      <div className="section">
        <h3>Clash check</h3>
        {clashes.length === 0 ? (
          <p className="soft">{selected.length ? 'No clashes with what you ticked.' : 'Tick your other products to check for clashes.'}</p>
        ) : (
          <ul className="clashes">
            {clashes.map((c) => (
              <li key={c.id}>
                <span className={`badge ${LEVEL[c.level].tone}`}>{LEVEL[c.level].label}</span>
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {tips.length > 0 && (
        <div className="section sun">
          <h3>Worth knowing</h3>
          <ul className="points">{tips.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      )}

      <div className="section">
        <h3>Your simple routine</h3>
        <div className="routine">
          {routine.map((block) => (
            <div key={block.title}>
              <p className="routine-title">{block.title}</p>
              <ol className="points">{block.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            </div>
          ))}
        </div>
      </div>

      <button className="textlink back" onClick={() => go('home')}>← Back to my plan</button>
    </section>
  );
}
