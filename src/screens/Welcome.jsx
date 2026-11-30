import { PRODUCTS } from '../data/products';
import ProductMark from '../components/ProductMark';

export default function Welcome({ go, onDemo }) {
  return (
    <section className="stack">
      <div className="cover">
        <ProductMark product={PRODUCTS[0]} className="cover-bottle" />
        <div className="cover-text">
          <p className="from">You scanned the code on your pack.</p>
          <h1>
            Before you use it, let's check it's <i>right for you.</i>
          </h1>
          <p>Bought on Amazon, Nykaa or our website, it doesn't matter. This is the leaflet that should have come in the box.</p>
        </div>
      </div>

      <div className="contents">
        <h2>In this leaflet</h2>
        <dl>
        <div>
          <dt>Will it suit me?</dt>
          <dd>Seven questions. Two minutes. A straight answer.</dd>
        </div>
        <div>
          <dt>Starting safely</dt>
          <dd>A patch test, so you're not guessing on your whole body.</dd>
        </div>
        <div>
          <dt>What's normal</dt>
          <dd>Week by week, so the wait doesn't feel like a gamble.</dd>
        </div>
        <div>
          <dt>Is it working?</dt>
          <dd>A 30-second weekly check-in that fills your 90-day card.</dd>
        </div>
        </dl>
      </div>

      <button className="go" onClick={() => go('pick')}>
        Start the fit check
      </button>
      <button className="go demo" onClick={onDemo}>
        See the full demo: 6 weeks in
      </button>
      <p className="soft small">No sign-up needed. The demo loads sample check-ins so you can see the whole 90-day journey.</p>
    </section>
  );
}
