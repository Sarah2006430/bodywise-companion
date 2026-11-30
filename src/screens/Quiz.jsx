import { useState } from 'react';
import { getProduct } from '../data/products';
import { getQuestions, runFitCheck } from '../logic/fitCheck';
import Meter from '../components/Meter';

export default function Quiz({ state, update, go }) {
  const product = getProduct(state.productId);
  const questions = getQuestions(product);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState(state.answers || {});
  const q = questions[i];

  const pick = (value) => {
    const next = { ...answers, [q.id]: value };
    setAnswers(next);
    if (i < questions.length - 1) {
      setI(i + 1);
    } else {
      update({ answers: next, result: runFitCheck(product.id, next) });
      go('result');
    }
  };

  return (
    <section className="stack">
      <div className="head">
        <Meter step={2} />
        <p className="where">
          <b>Will it suit me?</b> Question {i + 1} of {questions.length}, about your {product.name}
        </p>
      </div>
      <h2 className="question" key={q.id}>{q.text}</h2>
      <div className="answers">
        {q.options.map(([value, label]) => (
          <button key={value} className={`answer ${answers[q.id] === value ? 'on' : ''}`} onClick={() => pick(value)}>
            {label}
          </button>
        ))}
      </div>
      <button className="textlink back" onClick={() => (i === 0 ? go('pick') : setI(i - 1))}>
        ← Previous question
      </button>
    </section>
  );
}
