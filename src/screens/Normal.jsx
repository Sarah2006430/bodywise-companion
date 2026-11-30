import { useState } from 'react';
import { getProduct } from '../data/products';
import { NORMAL, LEVELS } from '../data/normal';

export default function Normal({ state, go }) {
  const product = getProduct(state.productId);
  const items = NORMAL[product.category];
  const [open, setOpen] = useState(null);

  return (
    <section className="stack">
      <div className="head">
        <p className="where"><b>Is this normal?</b> For your {product.name}</p>
        <h2>Tap what you're noticing.</h2>
      </div>

      <div className="faq">
        {items.map((it) => {
          const lv = LEVELS[it.level];
          const isOpen = open === it.id;
          return (
            <div key={it.id} className={`faq-item ${isOpen ? 'open' : ''}`}>
              <button className="faq-q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : it.id)}>
                <span>{it.q}</span>
                <span className={`badge ${lv.tone}`}>{lv.label}</span>
              </button>
              {isOpen && (
                <div className="faq-a">
                  <p>{it.a}</p>
                  {it.level === 'stop' && (
                    <button className="go alert" onClick={() => go('sos')}>Report it and get help</button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <p className="soft small">Not listed? If you're worried, tap "Something's wrong". It's always better to ask.</p>
      <button className="textlink back" onClick={() => go('home')}>← Back to my plan</button>
    </section>
  );
}
