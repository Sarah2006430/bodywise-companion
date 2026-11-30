import { useState } from 'react';
import { getProduct } from '../data/products';
import { weekNumber } from '../logic/progress';
import { DOCTOR_URL, SYMPTOMS } from '../data/support';

export default function Sos({ state, update, go }) {
  const product = getProduct(state.productId);
  const [picked, setPicked] = useState([]);
  const [sent, setSent] = useState(false);
  const leave = () => go(state.startDate ? 'home' : 'welcome');

  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const send = () => {
    const report = {
      date: new Date().toISOString(),
      productId: product?.id,
      week: state.startDate ? weekNumber(state.startDate) : null,
      symptoms: picked,
    };
    update({ reports: [...state.reports, report] });
    setSent(true);
    window.scrollTo(0, 0);
  };

  if (sent) {
    return (
      <section className="stack">
        <div className="sos-head">
          <h1>Stop using it for now.</h1>
          <p>You did the right thing by telling us.</p>
        </div>
        <div className="section warn">
          <h3>What to do now</h3>
          <ol className="points">
            <li>Stop using {product ? product.name : 'the product'}.</li>
            <li>Rinse the area gently with water. Don't try other new products on it.</li>
            <li>Talk to a doctor about what happened and what to use instead.</li>
          </ol>
        </div>
        <p className="urgent">
          Swelling of the face or lips, trouble breathing, or a rash spreading fast? Get medical help immediately.
        </p>
        <a className="go alert" href={DOCTOR_URL} target="_blank" rel="noreferrer">
          Talk to a Bodywise doctor
        </a>
        <p className="soft small">
          Your report went to the Bodywise team so they can follow up. In this demo it's saved on this device and shows
          up in the Mosaic team view.
        </p>
        <button className="textlink back" onClick={leave}>← Back</button>
      </section>
    );
  }

  return (
    <section className="stack">
      <div className="sos-head">
        <h2>What's happening?</h2>
        <p>{product ? `${product.name}. ` : ''}Pick everything that applies.</p>
      </div>
      <div className="checks">
        {SYMPTOMS.map(([id, label]) => (
          <button key={id} className="checkbox" onClick={() => toggle(id)} aria-pressed={picked.includes(id)}>
            {label}
          </button>
        ))}
      </div>
      <button className="go alert" disabled={!picked.length} onClick={send}>
        Get help
      </button>
      <button className="textlink back" onClick={leave}>Cancel</button>
    </section>
  );
}
