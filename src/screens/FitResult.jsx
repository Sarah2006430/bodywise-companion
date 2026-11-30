import { getProduct } from '../data/products';
import { VERDICTS } from '../logic/fitCheck';
import { DOCTOR_URL } from '../data/support';
import Meter from '../components/Meter';

export default function FitResult({ state, update, go }) {
  const product = getProduct(state.productId);
  const r = state.result;
  const v = VERDICTS[r.verdict];
  const suggested = r.suggestId ? getProduct(r.suggestId) : null;

  const switchTo = () => {
    update({ productId: suggested.id, answers: {}, result: null });
    go('quiz');
  };

  return (
    <section className="stack">
      <div className="head">
        <Meter step={3} />
        <p className="where"><b>Your fit check</b> for {product.name}</p>
      </div>

      <div className="stamp-wrap">
        <div className={`stamp ${v.tone}`} role="status">
          <span className="verdict">{v.label}</span>
          <span className="line">{v.line}</span>
        </div>
      </div>

      <div className="section">
        <h3>Why we say this</h3>
        <ul className="points">
          {r.reasons.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>

      {suggested && (
        <div className="swap">
          <h3>Start one step gentler</h3>
          <p>
            <b>{suggested.name}</b> is a safer first bottle than {product.name}.
          </p>
          <button className="go" onClick={switchTo}>Check the gentler one</button>
        </div>
      )}

      {r.tips.length > 0 && (
        <div className="section sun">
          <h3>Good to know</h3>
          <ul className="points">
            {r.tips.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      )}

      {r.verdict === 'doctor' ? (
        <>
          <a className="go alert" href={DOCTOR_URL} target="_blank" rel="noreferrer">
            Talk to a Bodywise doctor
          </a>
          <button className="textlink" onClick={() => go('pick')}>Choose a different product</button>
        </>
      ) : (
        <button className="go" onClick={() => go('start')}>
          {r.patchTest ? 'Next: patch test and how to use it' : 'Next: how to use it'}
        </button>
      )}
    </section>
  );
}
