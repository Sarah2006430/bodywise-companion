import { useState } from 'react';
import { getProduct, TIMELINES } from '../data/products';
import { weekNumber, progressNote } from '../logic/progress';
import { resizePhoto } from '../storage';
import ProductMark from '../components/ProductMark';
import WeekCard from '../components/WeekCard';

export default function Home({ state, update, go }) {
  const [tab, setTab] = useState('plan');
  const product = getProduct(state.productId);

  if (!product || !state.startDate) {
    return (
      <section className="stack">
        <h2>Let's set you up first.</h2>
        <button className="go" onClick={() => go('pick')}>Start the fit check</button>
      </section>
    );
  }

  const week = weekNumber(state.startDate);
  const note = progressNote(state.checkins);
  const doneThisWeek = state.checkins.some((c) => c.week === week);

  return (
    <section className="stack">
      <div className="greet">
        <p>{state.profile ? <>Hi, <b>{state.profile.name}</b></> : 'Your 90-day plan'}</p>
        <button className="textlink" onClick={() => go('settings')}>Settings</button>
      </div>
      <div className="label">
        <ProductMark product={product} />
        <div>
          <strong>{product.name}</strong>
          <small>Week {Math.min(week, 13)} of 13</small>
        </div>
      </div>

      <div className={`note ${note.tone}`} role="status">
        <strong>{note.title}</strong>
        <p>{note.text}</p>
        {note.sos && <button className="go alert" onClick={() => go('sos')}>Report it and get help</button>}
      </div>

      <WeekCard checkins={state.checkins} currentWeek={week} />

      <nav className="tools" aria-label="Your tools">
        <button onClick={() => go('normal')}>
          <span><b>Is this normal?</b><small>Dryness, tingling, slow results: what's OK and what isn't</small></span>
          <span aria-hidden="true">→</span>
        </button>
        <button onClick={() => go('routine')}>
          <span><b>My routine and clashes</b><small>Check what you can use alongside it</small></span>
          <span aria-hidden="true">→</span>
        </button>
        <button onClick={() => go('report')}>
          <span><b>Report for your doctor</b><small>Your answers, scores and photos on one page</small></span>
          <span aria-hidden="true">→</span>
        </button>
      </nav>

      <div className="tabs" role="tablist">
        {[
          ['plan', 'Plan'],
          ['checkin', doneThisWeek ? 'Checked in' : 'Check in'],
          ['progress', 'Progress'],
        ].map(([id, label]) => (
          <button key={id} role="tab" className="tab" aria-selected={tab === id} onClick={() => setTab(id)}>
            {id === 'checkin' && doneThisWeek && <span className="tick" aria-hidden="true">✓ </span>}
            {label}
          </button>
        ))}
      </div>

      {tab === 'plan' && <Plan product={product} week={week} />}
      {tab === 'checkin' && (
        <CheckIn
          product={product}
          week={week}
          existing={state.checkins.find((c) => c.week === week)}
          onSave={(c) => {
            const others = state.checkins.filter((x) => x.week !== week);
            update({ checkins: [...others, c].sort((a, b) => a.week - b.week) });
            setTab('progress');
          }}
        />
      )}
      {tab === 'progress' && <Progress checkins={state.checkins} />}
    </section>
  );
}

function Plan({ product, week }) {
  const steps = TIMELINES[product.category];
  const stage = week <= 2 ? 0 : week <= 6 ? 1 : week <= 10 ? 2 : 3;
  return (
    <div className="plan">
      {steps.map((s, i) => (
        <div key={s.when} className={`row ${i === stage ? 'now' : ''} ${i < stage ? 'past' : ''}`}>
          <span className="when">{s.when}</span>
          <div>
            <strong>{i === stage ? <span className="hl">{s.title}</span> : s.title}</strong>
            {i === stage && <p><b>You are here.</b></p>}
            <p>{s.text}</p>
          </div>
        </div>
      ))}
      <p className="soft small" style={{ paddingTop: 12 }}>Everyone is different. These are typical timelines, not promises.</p>
    </div>
  );
}

const SCORE_LABELS = ['', 'Clear, no problem', 'Mild', 'Noticeable', 'Bad', 'Very bad'];

function CheckIn({ product, week, existing, onSave }) {
  const hair = product.area === 'hair';
  const [score, setScore] = useState(existing?.score ?? null);
  const [irritation, setIrritation] = useState(existing?.irritation ?? null);
  const [photo, setPhoto] = useState(existing?.photo ?? null);
  const [photoError, setPhotoError] = useState('');

  const onPhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setPhoto(await resizePhoto(file));
      setPhotoError('');
    } catch {
      setPhotoError('That photo could not be read. Try another one.');
    }
  };

  return (
    <div className="stack">
      <div>
        <p className="ask">{hair ? 'How bad is your hair fall this week?' : `How is your ${product.concern.toLowerCase().split(',')[0]} this week?`}</p>
        <div className="scale">
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} className={`s${n} ${score === n ? 'on' : ''}`} style={score === n ? undefined : { background: 'var(--sheet)' }} onClick={() => setScore(n)} aria-pressed={score === n} aria-label={`${n}: ${SCORE_LABELS[n]}`}>
              {n}
            </button>
          ))}
        </div>
        <div className="ends"><span>1 clear</span><span>{score ? SCORE_LABELS[score] : ''}</span><span>5 very bad</span></div>
      </div>

      <div>
        <p className="ask">Any redness, itching, burning or dark patches?</p>
        <div className="answers inline">
          {[['none', 'None'], ['mild', 'Mild'], ['strong', 'Strong']].map(([v, l]) => (
            <button key={v} className={`answer ${irritation === v ? 'on' : ''}`} onClick={() => setIrritation(v)} aria-pressed={irritation === v}>
              {l}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="ask">Progress photo <span className="soft">(optional)</span></p>
        <p className="soft small">It stays on your phone. Same spot, same light each week.</p>
        <label className="photo-btn">
          {photo ? 'Change photo' : 'Add a photo'}
          <input type="file" accept="image/*" capture="environment" onChange={onPhoto} hidden />
        </label>
        {photoError && <p className="error">{photoError}</p>}
        {photo && <img className="thumb" src={photo} alt={`Week ${week} progress`} />}
      </div>

      <button
        className="go"
        disabled={!score || !irritation}
        onClick={() => onSave({ week, date: new Date().toISOString(), score, irritation, photo })}
      >
        Save week {week}
      </button>
    </div>
  );
}

function Progress({ checkins }) {
  if (!checkins.length) {
    return <p className="soft">No check-ins yet. Each one fills a week on your card above.</p>;
  }
  const photos = checkins.filter((c) => c.photo);
  const firstPhoto = photos[0];
  const lastPhoto = photos.length > 1 ? photos[photos.length - 1] : null;

  return (
    <div className="stack">
      {firstPhoto && (
        <div className="section">
          <h3>Then and now</h3>
          <div className="pair">
            <figure>
              <img src={firstPhoto.photo} alt={`Week ${firstPhoto.week}`} />
              <figcaption>Week {firstPhoto.week}</figcaption>
            </figure>
            {lastPhoto ? (
              <figure>
                <img src={lastPhoto.photo} alt={`Week ${lastPhoto.week}`} />
                <figcaption>Week {lastPhoto.week}</figcaption>
              </figure>
            ) : (
              <p className="soft small">Add another photo next week to compare.</p>
            )}
          </div>
        </div>
      )}

      <table className="log">
        <thead>
          <tr><th>Week</th><th>Score</th><th>Irritation</th></tr>
        </thead>
        <tbody>
          {[...checkins].reverse().map((c) => (
            <tr key={c.week}>
              <td>{c.week}</td>
              <td>{c.score} / 5</td>
              <td><span className={`chip ${c.irritation}`}>{c.irritation === 'none' ? 'None' : c.irritation === 'mild' ? 'Mild' : 'Strong'}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
