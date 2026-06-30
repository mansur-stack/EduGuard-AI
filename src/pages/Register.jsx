import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useNotification } from '@/context/NotificationContext';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

const ROLES = [
  { id: 'student', label: '👨‍🎓 Talaba' },
  { id: 'teacher', label: "👨‍🏫 O'qituvchi" },
  { id: 'admin',   label: '🏫 Admin' },
];

const Register = () => {
  const navigate = useNavigate();
  const { register, loading, error, clearError } = useAuth();
  const { notify } = useNotification();
  const [role, setRole] = useState('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    const result = await register(name, email, password, role);
    if (result.success) {
      notify.success("Hisob muvaffaqiyatli yaratildi! 🎉");
      navigate('/app');
    }
  };

  return (
    <div className="min-h-screen flex bg-[#0a0b14]">
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-emerald-500/10 via-transparent to-brand-500/15 border-r border-white/[0.05] flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-500/15 rounded-full blur-[100px]" />
        <div className="relative z-10 text-center max-w-sm">
          <div className="font-display font-bold text-2xl text-white mb-10">
            Edu<span className="text-brand-400">Guard</span> AI
          </div>
          <h2 className="font-display font-bold text-3xl text-white mb-3 leading-tight">
            Bugun boshlang, ertaga natijasini ko'ring
          </h2>
          <p className="text-sm text-[var(--color-muted)] leading-relaxed">
            12,500+ talaba allaqachon EduGuard AI bilan akademik muvaffaqiyatga erishmoqda
          </p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <h1 className="font-display font-bold text-2xl text-white mb-1">Hisob yaratish 🎓</h1>
          <p className="text-sm text-[var(--color-muted)] mb-7">EduGuard AI ga qo'shiling</p>

          <div className="mb-5">
            <label className="block text-xs font-medium text-[var(--color-muted)] uppercase tracking-wide mb-2">Rol tanlang</label>
            <div className="grid grid-cols-3 gap-2">
              {ROLES.map(r => (
                <button
                  key={r.id} type="button"
                  onClick={() => setRole(r.id)}
                  className={`
                    py-2.5 rounded-lg text-xs font-medium border transition-all
                    ${role === r.id ? 'bg-brand-500/15 border-brand-500/50 text-brand-400' : 'border-white/[0.08] text-[var(--color-muted)] hover:border-white/20'}
                  `}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="mb-4 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2.5">
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="To'liq ism" placeholder="Aziz Karimov" value={name} onChange={e => setName(e.target.value)} required />
            <Input label="Email" type="email" placeholder="email@edu.uz" value={email} onChange={e => setEmail(e.target.value)} required />
            <Input label="Parol" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
            <Button type="submit" fullWidth loading={loading}>🚀 Ro'yxatdan o'tish</Button>
          </form>

          <p className="text-center text-sm text-[var(--color-muted)] mt-6">
            Hisob bormi? <Link to="/login" className="text-brand-400 font-medium hover:underline">Kiring</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
