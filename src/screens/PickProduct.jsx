import { PRODUCTS } from '../data/products';
import ProductMark from '../components/ProductMark';
import Meter from '../components/Meter';

export default function PickProduct({ update, go }) {
  const choose = (id) => {
    update({ productId: id, answers: {}, result: null });
    go('quiz');
  };

  return (
    <section className="stack">
      <div className="head">
        <Meter step={1} />
        <p className="where"><b>Step 1 of 4.</b> Find your product.</p>
        <h2>Which one did you buy?</h2>
      </div>

      <button className="go" onClick={() => go('scan')}>Scan the code on your pack</button>
      <p className="soft small">Or pick it from the list:</p>

      <div className="shelf">
        {PRODUCTS.map((p) => (
          <button key={p.id} className="item" onClick={() => choose(p.id)}>
            <ProductMark product={p} />
            <span>
              <strong>{p.name}</strong>
              <small>{p.concern}</small>
            </span>
            <span className="arrow" aria-hidden="true">→</span>
          </button>
        ))}
      </div>
    </section>
  );
}
