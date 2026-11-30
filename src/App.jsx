import { useEffect, useState } from 'react';
import { load, save, clear, EMPTY } from './storage';
import { runFitCheck } from './logic/fitCheck';
import { productFromCode } from './logic/packCode';
import Welcome from './screens/Welcome';
import Login from './screens/Login';
import Settings from './screens/Settings';
import PickProduct from './screens/PickProduct';
import Scan from './screens/Scan';
import Quiz from './screens/Quiz';
import FitResult from './screens/FitResult';
import StartSafely from './screens/StartSafely';
import Home from './screens/Home';
import Normal from './screens/Normal';
import Routine from './screens/Routine';
import Report from './screens/Report';
import Sos from './screens/Sos';
import Team from './screens/Team';
import Codes from './screens/Codes';

const DAY = 24 * 3600 * 1000;

function demoState() {
  const start = Date.now() - 6 * 7 * DAY + DAY;
  const answers = { type: 'oily', sensitive: 'sometimes', pastReaction: 'no', actives: 'never', layering: 'no', severe: 'no', pregnant: 'no' };
  const scores = [4, 4, 3, 3, 2, 2];
  return {
    ...EMPTY,
    profile: { name: 'Demo', ageRange: '18-24', boughtOn: 'amazon', createdAt: new Date(start).toISOString() },
    loggedIn: true,
    productId: 'sa-wash-1',
    answers,
    result: runFitCheck('sa-wash-1', answers),
    startDate: new Date(start).toISOString(),
    patchDone: true,
    otherProducts: ['moisturiser', 'retinol'],
    checkins: scores.map((score, i) => ({
      week: i + 1,
      date: new Date(start + i * 7 * DAY).toISOString(),
      score,
      irritation: i === 0 ? 'mild' : 'none',
      photo: null,
    })),
  };
}

const homeFor = (s) => (s.startDate ? 'home' : s.productId && !s.result ? 'quiz' : 'pick');

// Opening the app from a pack code (?p=<product>) jumps straight into that product.
function initial() {
  const saved = load();
  const fromCode = productFromCode(new URLSearchParams(window.location.search).get('p'));
  let state = saved;
  if (fromCode) {
    window.history.replaceState(null, '', window.location.pathname);
    if (!(saved.productId === fromCode && saved.startDate)) {
      state = { ...saved, productId: fromCode, answers: {}, result: null };
    }
  }
  // Sign-up is optional. Only someone who created a profile and logged out sees "Welcome back".
  if (state.profile && !state.loggedIn) return { state, screen: 'login' };
  if (fromCode) return { state, screen: homeFor(state) };
  return { state, screen: state.startDate ? 'home' : 'welcome' };
}

const isLocked = (s) => !!s.profile && !s.loggedIn;

const OPEN_SCREENS = ['welcome', 'login', 'team', 'codes'];
const NEEDS_PRODUCT = ['quiz', 'result', 'start', 'home', 'normal', 'routine', 'report'];

export default function App() {
  const [boot] = useState(initial);
  const [state, setState] = useState(boot.state);
  const [screen, setScreen] = useState(boot.screen);
  const [saveFailed, setSaveFailed] = useState(false);

  useEffect(() => {
    setSaveFailed(!save(state));
  }, [state]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  useEffect(() => {
    document.documentElement.style.fontSize = state.settings?.largeText ? '112.5%' : '';
  }, [state.settings?.largeText]);

  const update = (patch) => setState((s) => ({ ...s, ...patch }));
  const go = setScreen;

  const wipe = () => {
    clear();
    setState({ ...EMPTY });
  };

  // Work out which screen to actually show.
  let current = screen;
  if (isLocked(state) && !OPEN_SCREENS.includes(current)) current = 'login';
  if (current === 'login' && state.loggedIn) current = homeFor(state);
  if (NEEDS_PRODUCT.includes(current) && !state.productId) current = 'pick';
  if (current === 'result' && !state.result) current = 'quiz';

  const props = { state, update, go };

  let view;
  switch (current) {
    case 'login':
      view = (
        <Login
          {...props}
          onDone={() => setScreen('after-login')}
          onFresh={() => {
            wipe();
            setScreen('login');
          }}
        />
      );
      break;
    case 'after-login': view = null; break;
    case 'settings':
      view = (
        <Settings
          {...props}
          onLogout={() => {
            update({ loggedIn: false });
            setScreen('welcome');
          }}
          onDeleteAll={() => {
            wipe();
            setScreen('welcome');
          }}
        />
      );
      break;
    case 'pick': view = <PickProduct {...props} />; break;
    case 'scan': view = <Scan {...props} />; break;
    case 'quiz': view = <Quiz {...props} />; break;
    case 'result': view = <FitResult {...props} />; break;
    case 'start': view = <StartSafely {...props} />; break;
    case 'home': view = <Home {...props} />; break;
    case 'normal': view = <Normal {...props} />; break;
    case 'routine': view = <Routine {...props} />; break;
    case 'report': view = <Report {...props} />; break;
    case 'sos': view = <Sos {...props} />; break;
    case 'team': view = <Team {...props} />; break;
    case 'codes': view = <Codes {...props} />; break;
    default:
      view = (
        <Welcome
          {...props}
          onDemo={() => {
            setState(demoState());
            setScreen('home');
          }}
        />
      );
  }

  // After login, the state update has landed by the next render: route to the right place.
  useEffect(() => {
    if (screen === 'after-login' && state.loggedIn) setScreen(homeFor(state));
  }, [screen, state]);

  const showSos = !isLocked(state) && state.productId && !['welcome', 'login', 'sos', 'team', 'codes', 'scan', 'settings'].includes(current);

  return (
    <div className="shell">
      <header className="topbar no-print">
        <button className="wordmark" onClick={() => go(state.startDate && !isLocked(state) ? 'home' : 'welcome')}>
          Bodywise <em>companion</em>
        </button>
        {showSos && (
          <button className="alarm" onClick={() => go('sos')}>
            Something's wrong
          </button>
        )}
      </header>

      {saveFailed && (
        <p className="notice no-print">Your browser isn't saving data, so your progress will be lost if you close this page.</p>
      )}

      <main className="content">{view}</main>

      <footer className="footer no-print">
        <p>
          Guidance only, not medical advice. If something feels wrong, stop using the product and talk to a doctor.
        </p>
        <p>Concept app for the Mosaic Fellowship Builder Round. Not an official Bodywise app.</p>
        <nav aria-label="Footer">
          {isLocked(state) ? (
            <button onClick={() => go('login')}>Log in</button>
          ) : (
            <button onClick={() => go('settings')}>Settings</button>
          )}
          <button onClick={() => go('team')}>Mosaic team view</button>
        </nav>
      </footer>
    </div>
  );
}
