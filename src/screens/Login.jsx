import { useState } from 'react';
import { AGE_RANGES, BOUGHT_ON } from '../data/profile';
import Chips from '../components/Chips';

export default function Login({ state, update, go, onDone, onFresh }) {
  const returning = state.profile && !state.loggedIn;
  const [name, setName] = useState('');
  const [ageRange, setAgeRange] = useState('');
  const [boughtOn, setBoughtOn] = useState('');
  const [agree, setAgree] = useState(false);
  const [tried, setTried] = useState(false);
  const [confirmFresh, setConfirmFresh] = useState(false);

  if (returning) {
    return (
      <section className="stack">
        <div className="cover slim">
          <p className="from">Welcome back.</p>
          <h1>Hi, {state.profile.name}.</h1>
          <p>Your plan and check-ins are saved on this phone.</p>
        </div>
        <button
          className="go"
          onClick={() => {
            update({ loggedIn: true });
            onDone();
          }}
        >
          Continue as {state.profile.name}
        </button>
        {!confirmFresh ? (
          <button className="textlink" onClick={() => setConfirmFresh(true)}>Not you? Start as someone new</button>
        ) : (
          <div className="swap">
            <p><b>Start fresh?</b> This removes {state.profile.name}'s profile, check-ins and photos from this phone.</p>
            <button className="go alert" onClick={onFresh}>Yes, remove and start fresh</button>
            <button className="textlink back" onClick={() => setConfirmFresh(false)}>Cancel</button>
          </div>
        )}
      </section>
    );
  }

  const trimmed = name.trim();
  const errors = {
    name: !trimmed ? 'Please enter your first name.' : trimmed.length > 40 ? 'Keep it under 40 characters.' : '',
    ageRange: !ageRange ? 'Please choose your age range.' : '',
    boughtOn: !boughtOn ? 'Please choose where you bought it.' : '',
    agree: !agree ? 'Please tick this to continue.' : '',
  };
  const valid = Object.values(errors).every((e) => !e);

  const submit = (e) => {
    e.preventDefault();
    setTried(true);
    if (!valid) return;
    update({
      profile: { name: trimmed, ageRange, boughtOn, createdAt: new Date().toISOString() },
      loggedIn: true,
    });
    onDone();
  };

  return (
    <form className="stack" onSubmit={submit} noValidate>
      <div className="head">
        <p className="where"><b>Create your profile (optional).</b> Takes 20 seconds.</p>
        <h2>First, a little about you.</h2>
      </div>

      <label className="field">
        <span className="ask">Your first name</span>
        <input
          type="text"
          value={name}
          maxLength={40}
          autoComplete="given-name"
          onChange={(e) => setName(e.target.value)}
          aria-invalid={tried && !!errors.name}
          placeholder="e.g. Ananya"
        />
        {tried && errors.name && <span className="error">{errors.name}</span>}
      </label>

      <div className="field">
        <span className="ask">Age range</span>
        <Chips list={AGE_RANGES} value={ageRange} onPick={setAgeRange} label="Age range" />
        {ageRange === 'under18' && <span className="soft small">Please check with a parent or guardian before starting a new product.</span>}
        {tried && errors.ageRange && <span className="error">{errors.ageRange}</span>}
      </div>

      <div className="field">
        <span className="ask">Where did you buy your Bodywise product?</span>
        <Chips list={BOUGHT_ON} value={boughtOn} onPick={setBoughtOn} label="Where you bought it" />
        {tried && errors.boughtOn && <span className="error">{errors.boughtOn}</span>}
      </div>

      <label className="agree">
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
        <span>I understand this app gives guidance, not medical advice, and my details stay on this phone.</span>
      </label>
      {tried && errors.agree && <span className="error">{errors.agree}</span>}

      <button className="go" type="submit">Create profile and continue</button>
      <button className="textlink back" type="button" onClick={() => go(state.startDate ? 'home' : 'welcome')}>
        Not now, continue without a profile
      </button>
      <p className="soft small">
        Demo sign-in: your profile is saved only on this device, with no password. A real version would use phone
        number sign-in.
      </p>
    </form>
  );
}
