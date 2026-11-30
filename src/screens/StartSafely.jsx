import { getProduct } from '../data/products';
import Meter from '../components/Meter';

export default function StartSafely({ state, update, go }) {
  const product = getProduct(state.productId);
  const needPatch = state.result?.patchTest;
  const hair = product.area === 'hair';

  const begin = () => {
    update({ startDate: new Date().toISOString(), patchDone: true, checkins: [] });
    go('home');
  };

  return (
    <section className="stack">
      <div className="head">
        <Meter step={4} />
        <p className="where"><b>Start safely</b> with {product.name}</p>
        <h2>{needPatch ? <>Patch test first. <span className="hl">Don't skip this one.</span></> : "You're ready to start."}</h2>
      </div>

      <div className={`section ${needPatch ? 'warn' : ''}`}>
        <h3>Patch test {needPatch ? '(you need this)' : '(recommended)'}</h3>
        <ol className="points">
          <li>
            {hair
              ? 'Apply a little behind your ear or on a small patch of scalp.'
              : 'Apply a small amount on your inner arm or a small part of the area you want to treat.'}
          </li>
          <li>{product.category === 'acne' || hair ? 'Leave it for a minute, then rinse, like normal use.' : 'Leave it on.'}</li>
          <li>Wait 24 to 48 hours.</li>
          <li>
            Redness, itching, burning or dark patches? <b>Don't use it.</b> Tap "Something's wrong" at the top.
          </li>
        </ol>
      </div>

      <div className="section">
        <h3>How to use it</h3>
        <ol className="points">
          {product.howToUse.map((t) => <li key={t}>{t}</li>)}
        </ol>
      </div>

      <button className="go" onClick={begin}>
        {needPatch ? 'Patch test was fine. Start my 90 days' : 'Start my 90 days'}
      </button>
    </section>
  );
}
