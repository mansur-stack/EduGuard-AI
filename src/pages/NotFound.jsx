import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const NotFound = () => (
  <div className="min-h-screen bg-[#0a0b14] flex flex-col items-center justify-center px-6 text-center">
    <div className="font-display font-bold text-8xl gradient-text mb-4">404</div>
    <h1 className="font-display font-semibold text-2xl text-white mb-2">Sahifa topilmadi</h1>
    <p className="text-sm text-[var(--color-muted)] mb-8 max-w-sm">
      Siz qidirgan sahifa mavjud emas yoki ko'chirilgan bo'lishi mumkin.
    </p>
    <Link to="/" className="btn-brand inline-flex items-center gap-2">
      <Home size={16} /> Bosh sahifaga qaytish
    </Link>
  </div>
);

export default NotFound;
