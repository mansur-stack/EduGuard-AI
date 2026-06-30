import { useNavigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useCounter } from '@/hooks/useCounter';
import { FEATURES, PRICING } from '@/constants';

const Stat = ({ target, label, start }) => {
  const count = useCounter(target, 1800, start);
  return (
    <div className="text-center">
      <div className="font-display font-bold text-3xl text-white">
        {count.toLocaleString()}<span className="text-brand-400">+</span>
      </div>
      <div className="text-xs text-[var(--color-muted)] mt-1">{label}</div>
    </div>
  );
};

const Landing = () => {
  const navigate = useNavigate();
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setStatsVisible(true), { threshold: 0.3 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0b14] overflow-x-hidden">
      {/* Nav */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 sm:px-12 py-5 border-b border-white/[0.05] bg-[#0a0b14]/80 backdrop-blur-xl">
        <div className="font-display font-bold text-xl text-white">
          Edu<span className="text-brand-400">Guard</span> AI
        </div>
        <div className="hidden md:flex gap-8 text-sm text-[var(--color-muted)]">
          <span className="hover:text-white cursor-pointer transition-colors">Imkoniyatlar</span>
          <span className="hover:text-white cursor-pointer transition-colors">Narxlar</span>
          <span className="hover:text-white cursor-pointer transition-colors">Universitetlar</span>
        </div>
        <div className="flex gap-3">
          <button onClick={() => navigate('/login')} className="btn-outline !px-5 !py-2 text-sm">Kirish</button>
          <button onClick={() => navigate('/register')} className="btn-brand !px-5 !py-2 text-sm">Bepul boshlash</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative flex flex-col items-center text-center px-6 py-24 sm:py-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-500/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/25 text-brand-400 text-xs font-semibold mb-7">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          O'zbekistondagi birinchi AI Academic Platform
        </div>

        <h1 className="relative z-10 font-display font-bold text-4xl sm:text-6xl text-white max-w-3xl leading-[1.1] mb-5 text-balance">
          Har bir talabaning <span className="gradient-text">Raqamli Himoyachisi</span>
        </h1>

        <p className="relative z-10 text-[var(--color-muted)] text-base sm:text-lg max-w-xl mb-10 leading-relaxed">
          EduGuard AI — talabalarni akademik muvaffaqiyatga olib boruvchi,
          o'qishni tashlab ketishning oldini oluvchi aqlli platforma.
        </p>

        <div className="relative z-10 flex flex-wrap gap-4 justify-center mb-16">
          <button onClick={() => navigate('/register')} className="btn-brand !px-8 !py-4 text-base">
            🚀 Bepul boshlash
          </button>
          <button onClick={() => navigate('/login')} className="btn-outline !px-8 !py-4 text-base">
            Kirish <ArrowRight size={16} className="inline ml-1" />
          </button>
        </div>

        <div ref={statsRef} className="relative z-10 flex flex-wrap gap-10 sm:gap-16 pt-10 border-t border-white/[0.06]">
          <Stat target={12500} label="Faol talabalar" start={statsVisible} />
          <Stat target={8}     label="Universitetlar" start={statsVisible} />
          <Stat target={45000} label="Yaratilgan testlar" start={statsVisible} />
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-[#111222]">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white text-center mb-3">
            Barcha kerakli vositalar
          </h2>
          <p className="text-[var(--color-muted)] text-center mb-14">
            Bitta platformada — talaba, o'qituvchi va universitet uchun
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f, i) => (
              <div key={i} className="glass glass-hover p-7 group">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-display font-semibold text-lg text-white mb-2">{f.title}</h3>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white text-center mb-3">
            Narxlar
          </h2>
          <p className="text-[var(--color-muted)] text-center mb-14">
            O'zingizga mos rejani tanlang
          </p>
          <div className="grid sm:grid-cols-3 gap-5">
            {PRICING.map(p => (
              <div key={p.id} className={`
                relative glass p-7 border-2 ${p.color}
                ${p.popular ? 'shadow-glow scale-[1.02]' : ''}
              `}>
                {p.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <Sparkles size={11} /> Mashhur
                  </div>
                )}
                <h3 className="font-display font-bold text-xl text-white mb-1">{p.name}</h3>
                <div className="font-display font-bold text-3xl text-white mb-1">
                  {p.price === 0 ? 'Bepul' : `${p.price.toLocaleString()} so'm`}
                  {p.price > 0 && <span className="text-sm text-[var(--color-muted)] font-normal">{p.period}</span>}
                </div>
                <ul className="space-y-2.5 my-6">
                  {p.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-[var(--color-text)]">
                      <span className="text-emerald-400">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigate('/register')}
                  className={p.popular ? 'btn-brand w-full' : 'btn-outline w-full'}
                >
                  {p.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--color-muted)]">
        <div className="font-display font-semibold text-white">Edu<span className="text-brand-400">Guard</span> AI</div>
        <div>© 2026 EduGuard AI. Barcha huquqlar himoyalangan.</div>
        <div>Toshkent, O'zbekiston 🇺🇿</div>
      </footer>
    </div>
  );
};

export default Landing;
