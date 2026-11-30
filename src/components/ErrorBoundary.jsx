import { Component } from 'react';
import { clear } from '../storage';

// If anything crashes, show what happened and a way out, never a blank page.
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    console.error('App crashed:', error, info.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="shell">
        <main className="content stack">
          <h2>Something went wrong on this screen.</h2>
          <p className="soft">Resetting usually fixes it. Your saved check-ins on this device will be cleared.</p>
          <pre className="soft small" style={{ whiteSpace: 'pre-wrap' }}>{String(this.state.error?.message || this.state.error)}</pre>
          <button
            className="go"
            onClick={() => {
              clear();
              window.location.reload();
            }}
          >
            Reset the app
          </button>
        </main>
      </div>
    );
  }
}
