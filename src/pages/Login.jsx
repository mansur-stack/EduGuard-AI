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

const Login = () => {
  const navigate = useNavigate();
  const { login, loading, error, clearError } = useAuth();
  const { notify } = useNotification();
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();
    const result = await login(email, password);
    if (result.success) {
      notify.success("Xush kelibsiz! Muvaffaqiyatli kirdingiz 🎉");
      navigate('/app');
    }
  };

  const fillDemo = (demoEmail) => { setEmail(demoEmail); setPassword('1234'); };

  return (
    <div className="min-h-screen flex bg-[#0a0b14]">
      {/* Left panel */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-brand-500/15 via-transparent to-emerald-500/5 border-r border-white/[0.05] flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-500/20 rounded-full blur-[100px]" />
        <div className="relative z-10 text-center max-w-sm">
          <div className="font-display font-bold text-2xl text-white mb-10">
            Edu<span className="text-brand-400">Guard</span> AI
          </div>
          <h2 className="font-display font-bold text-3xl text-white mb-3 leading-tight">
            Akademik muvaffaqiyatingiz shu yerdan boshlanadi
          </h2>
          <p className="text-sm text-[var(--color-muted)] mb-10 leading-relaxed">
            O'zbekistondagi birinchi AI academic mentor platformasiga xush kelibsiz
          </p>
          <div className="space-y-3">
            {[
              { icon: '🤖', text: 'AI Mentor — 24/7 yordam' },
              { icon: '🚨', text: 'Dropout Predictor' },
              { icon: '🧪', text: 'Test Generator' },
              { icon: '📊', text: 'GPA Predictor' },
            ].map((f, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-3">
                <span className="text-lg">{f.icon}</span>
                <span className="text-sm text-white font-medium">{f.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <h1 className="font-display font-bold text-2xl text-white mb-1">Xush kelibsiz! 👋</h1>
          <p className="text-sm text-[var(--color-muted)] mb-7">Hisobingizga kiring</p>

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
            <Input label="Email" type="email" placeholder="email@edu.uz" value={email} onChange={e => setEmail(e.target.value)} required />
            <Input label="Parol" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
            <Button type="submit" fullWidth loading={loading}>→ Kirish</Button>
          </form>

          <div className="divider my-6">yoki</div>

          <div className="space-y-2 mb-6">
            <div className="text-xs text-[var(--color-muted)] mb-2">Demo hisoblar:</div>
            <button onClick={() => fillDemo('talaba@edu.uz')} className="btn-outline w-full text-sm !py-2.5">👨‍🎓 Talaba sifatida kirish</button>
            <button onClick={() => fillDemo('teacher@edu.uz')} className="btn-outline w-full text-sm !py-2.5">👨‍🏫 O'qituvchi sifatida kirish</button>
          </div>

          <p className="text-center text-sm text-[var(--color-muted)]">
            Hisob yo'qmi? <Link to="/register" className="text-brand-400 font-medium hover:underline">Ro'yxatdan o'ting</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
