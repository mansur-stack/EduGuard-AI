import { Component } from 'react';
import { AlertTriangle } from 'lucide-react';

class ErrorBoundary extends Component {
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
        <div className="min-h-screen bg-[#0a0b14] flex flex-col items-center justify-center px-6 text-center">
          <AlertTriangle size={48} className="text-red-400 mb-4" />
          <h1 className="font-display font-semibold text-xl text-white mb-2">Nimadir xato ketdi</h1>
          <p className="text-sm text-[var(--color-muted)] mb-6">Sahifani yangilab ko'ring</p>
          <button onClick={() => window.location.reload()} className="btn-brand">
            Sahifani yangilash
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
