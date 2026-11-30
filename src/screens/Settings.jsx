import { useState } from 'react';
import { AGE_RANGES, BOUGHT_ON, DAYS } from '../data/profile';
import { getProduct } from '../data/products';
import Chips from '../components/Chips';

function download(filename, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Weekly calendar reminder (13 weeks) as an .ics file. Works with Google Calendar, Outlook and Apple Calendar.
function reminderIcs(day, productName) {
  const start = new Date();
  start.setDate(start.getDate() + ((day - start.getDay() + 7) % 7 || 7));
  start.setHours(9, 0, 0, 0);
  const end = new Date(start.getTime() + 10 * 60 * 1000);
  const stamp = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bodywise Companion//EN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@bodywise-companion`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    'RRULE:FREQ=WEEKLY;COUNT=13',
    'SUMMARY:Bodywise check-in (30 seconds)',
    `DESCRIPTION:Open Bodywise Companion and do your weekly check-in for ${productName}.`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export default function Settings({ state, update, go, onLogout, onDeleteAll }) {
  const { profile, settings } = state;
  const product = state.productId ? getProduct(state.productId) : null;
  const [name, setName] = useState(profile?.name ?? '');
  const [saved, setSaved] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmChange, setConfirmChange] = useState(false);

  const flash = (msg) => {
    setSaved(msg);
    setTimeout(() => setSaved(''), 2500);
  };
  const setProfile = (patch) => update({ profile: { ...profile, ...patch } });
  const setSetting = (patch) => update({ settings: { ...settings, ...patch } });
  const trimmed = name.trim();

  return (
    <section className="stack">
      <div className="head">
        <p className="where"><b>Settings</b></p>
        <h2>{profile ? `${profile.name}'s settings` : 'Your settings'}</h2>
      </div>

      {!profile ? (
        <div className="section">
          <h3>Profile</h3>
          <p className="soft">You're using the app without a profile. That's fine: everything still works.</p>
          <button className="go" onClick={() => go('login')}>Create a profile (optional)</button>
        </div>
      ) : (
      <div className="section">
        <h3>Profile</h3>
        <form
          className="field"
          onSubmit={(e) => {
            e.preventDefault();
            if (!trimmed || trimmed.length > 40) return;
            setProfile({ name: trimmed });
            flash('Name saved.');
          }}
        >
          <span className="ask">First name</span>
          <div className="inline-field">
            <input type="text" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} aria-invalid={!trimmed} />
            <button className="mini" type="submit" disabled={!trimmed || trimmed === profile.name}>Save</button>
          </div>
          {!trimmed && <span className="error">Name can't be empty.</span>}
        </form>
        <div className="field">
          <span className="ask">Age range</span>
          <Chips list={AGE_RANGES} value={profile.ageRange} onPick={(v) => setProfile({ ageRange: v })} label="Age range" />
        </div>
        <div className="field">
          <span className="ask">Where you bought it</span>
          <Chips list={BOUGHT_ON} value={profile.boughtOn} onPick={(v) => setProfile({ boughtOn: v })} label="Where you bought it" />
        </div>
      </div>
      )}

      <div className="section">
        <h3>Weekly check-in</h3>
        <div className="field">
          <span className="ask">Which day suits you?</span>
          <Chips list={DAYS.map((d, i) => [i, d.slice(0, 3)])} value={settings.checkinDay} onPick={(v) => setSetting({ checkinDay: v })} label="Check-in day" />
        </div>
        <button
          className="go"
          disabled={!product}
          onClick={() => {
            download('bodywise-checkin-reminder.ics', reminderIcs(settings.checkinDay, product.name), 'text/calendar');
            flash('Reminder downloaded. Open it to add it to your calendar.');
          }}
        >
          Add a {DAYS[settings.checkinDay]} reminder to my calendar
        </button>
        {!product && <p className="soft small">Choose a product first to set a reminder.</p>}
      </div>

      <div className="section">
        <h3>Display</h3>
        <label className="agree">
          <input type="checkbox" checked={settings.largeText} onChange={(e) => setSetting({ largeText: e.target.checked })} />
          <span>Larger text</span>
        </label>
      </div>

      <div className="section">
        <h3>My product</h3>
        <p>{product ? product.name : 'No product chosen yet.'}</p>
        {!confirmChange ? (
          <button className="textlink" onClick={() => (state.startDate ? setConfirmChange(true) : go('pick'))}>
            {product ? 'Switch to a different product' : 'Choose a product'}
          </button>
        ) : (
          <div className="swap">
            <p><b>Switch product?</b> Your current 90-day card and check-ins will be cleared. Your profile stays.</p>
            <button
              className="go"
              onClick={() => {
                update({ productId: null, answers: {}, result: null, startDate: null, checkins: [], otherProducts: [] });
                go('pick');
              }}
            >
              Yes, switch product
            </button>
            <button className="textlink back" onClick={() => setConfirmChange(false)}>Cancel</button>
          </div>
        )}
      </div>

      <div className="section">
        <h3>My data</h3>
        <p className="soft small">Everything is stored only on this phone. Nothing is sent anywhere.</p>
        <button
          className="textlink"
          onClick={() => {
            download('my-bodywise-data.json', JSON.stringify(state, null, 2), 'application/json');
            flash('Your data was downloaded.');
          }}
        >
          Download my data
        </button>
        {!confirmDelete ? (
          <button className="textlink danger" onClick={() => setConfirmDelete(true)}>Delete all my data</button>
        ) : (
          <div className="swap">
            <p><b>Delete everything?</b> Your profile, check-ins, photos and reports will be removed from this phone. This can't be undone.</p>
            <button className="go alert" onClick={onDeleteAll}>Yes, delete everything</button>
            <button className="textlink back" onClick={() => setConfirmDelete(false)}>Cancel</button>
          </div>
        )}
      </div>

      {saved && <p className="toast" role="status">{saved}</p>}

      {profile && (
        <>
          <button className="go" onClick={onLogout}>Log out</button>
          <p className="soft small">Logging out keeps your data on this phone. You'll see a "Welcome back" screen next time.</p>
        </>
      )}
      <button className="textlink back" onClick={() => go(state.startDate ? 'home' : 'welcome')}>← Back</button>
    </section>
  );
}
