import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            textAlign: 'center',
            background: '#0d0a2e',
            color: '#ffffff',
            fontFamily: "'Nunito', sans-serif",
          }}
        >
          <h1 style={{ fontFamily: "'Fredoka', sans-serif", color: '#facc15', marginBottom: 12 }}>
            Pattern Studio Hit a Glitch!
          </h1>
          <p style={{ color: '#cbd5e1', maxWidth: 460, marginBottom: 20 }}>
            Something unexpected happened. Click below to restart Grade 8 Mathematics Patterns cleanly.
          </p>
          <button
            onClick={() => {
              try {
                localStorage.removeItem('intellia_g8_math_patterns_v1');
              } catch (e) {}
              window.location.reload();
            }}
            style={{
              padding: '12px 28px',
              borderRadius: 999,
              border: 'none',
              background: 'linear-gradient(135deg, #fde047, #eab308)',
              color: '#0c0424',
              fontWeight: 800,
              fontSize: '1rem',
              cursor: 'pointer',
            }}
          >
            Restart Pattern Studio
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
