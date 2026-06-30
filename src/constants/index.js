// API
export const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';
export const CLAUDE_MODEL   = 'claude-sonnet-4-6';

// Demo accounts
export const DEMO_ACCOUNTS = [
  { email: 'talaba@edu.uz',  password: '1234', role: 'student', name: 'Aziz Karimov',    avatar: 'AK', university: 'TATU', year: '3-kurs' },
  { email: 'teacher@edu.uz', password: '1234', role: 'teacher', name: "Prof. Rahimov",   avatar: 'PR', university: 'TATU', year: "Kafedra mudiri" },
  { email: 'admin@edu.uz',   password: '1234', role: 'admin',   name: 'Admin Tizimchi',  avatar: 'AT', university: 'TATU', year: 'Tizim Admin' },
];

// Nav pages
export const STUDENT_PAGES = [
  { id: 'dashboard', label: 'Dashboard',           icon: 'LayoutDashboard' },
  { id: 'mentor',    label: 'AI Mentor',            icon: 'Bot' },
  { id: 'test',      label: 'Test Generator',       icon: 'FlaskConical' },
  { id: 'notes',     label: 'Smart Notes',          icon: 'FileText' },
  { id: 'planner',   label: 'Study Planner',        icon: 'CalendarDays' },
  { id: 'dropout',   label: 'Dropout Predictor',    icon: 'AlertTriangle' },
  { id: 'gpa',       label: 'GPA Predictor',        icon: 'TrendingUp' },
  { id: 'notif',     label: 'Bildirishnomalar',     icon: 'Bell' },
];

export const TEACHER_PAGES = [
  { id: 'dashboard', label: 'Dashboard',            icon: 'LayoutDashboard' },
  { id: 'students',  label: 'Talabalar',            icon: 'Users' },
  { id: 'report',    label: 'Report Generator',     icon: 'BarChart3' },
  { id: 'mentor',    label: 'AI Mentor',            icon: 'Bot' },
];

// Subjects data
export const SUBJECTS = [
  { id: 'math',   name: 'Matematika',   score: 68, color: '#f06b6b', icon: '📐' },
  { id: 'phys',   name: 'Fizika',       score: 75, color: '#f0c56b', icon: '⚡' },
  { id: 'prog',   name: 'Dasturlash',   score: 88, color: '#5af0c4', icon: '💻' },
  { id: 'eng',    name: 'Ingliz tili',  score: 71, color: '#7c5cf6', icon: '🌍' },
  { id: 'chem',   name: 'Kimyo',        score: 55, color: '#f06b6b', icon: '🧪' },
];

// Students (demo)
export const STUDENTS = [
  { id:1, name:'Aziz Karimov',    gpa:2.1, att:55, risk:82, status:'Kritik',    trend:'down', avatar:'AK' },
  { id:2, name:'Malika Yusupova', gpa:3.8, att:95, risk:8,  status:"A'lo",      trend:'up',   avatar:'MY' },
  { id:3, name:'Jasur Toshmatov', gpa:2.7, att:70, risk:51, status:"O'rta",     trend:'down', avatar:'JT' },
  { id:4, name:'Nilufar Rahimova',gpa:3.5, att:88, risk:15, status:'Yaxshi',    trend:'up',   avatar:'NR' },
  { id:5, name:'Bobur Aliyev',    gpa:1.9, att:48, risk:91, status:'Kritik',    trend:'down', avatar:'BA' },
  { id:6, name:'Zulfiya Hamidova',gpa:3.2, att:80, risk:28, status:'Yaxshi',    trend:'up',   avatar:'ZH' },
];

export const FEATURES = [
  { icon: '🤖', title: 'AI Mentor',         desc: '24/7 ishlaydi. Har qanday fandan savolga javob beradi, misollar va testlar yaratadi.' },
  { icon: '🚨', title: 'Dropout Predictor', desc: "O'qishni tashlab ketish xavfini real vaqtda aniqlaydi va ogohlantiradi." },
  { icon: '🧪', title: 'Test Generator',    desc: 'Istalgan mavzudan AI yordamida test va quiz yaratadi. Avtomatik baholaydi.' },
  { icon: '📄', title: 'Smart Notes',       desc: 'PDF yuklang — AI konspekt, muhim joylar va flashcardlar yaratadi.' },
  { icon: '📊', title: 'GPA Predictor',     desc: "Semestr oxirida GPA qanday bo'lishini AI oldindan taxmin qiladi." },
  { icon: '💼', title: 'Career AI',         desc: "Qaysi kasb mos kelishini aniqlaydi, CV va portfolio maslahat beradi." },
];

export const PRICING = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: '/oy',
    color: 'border-white/10',
    features: ['5 ta AI savol/kun', '1 fan', 'Oddiy dashboard', 'Asosiy tavsiyalar'],
    cta: 'Bepul boshlash',
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 29900,
    period: '/oy',
    color: 'border-brand-500/40',
    features: ['Cheksiz AI Mentor', 'Test Generator', 'Study Planner', 'Dropout Predictor', 'GPA Predictor', 'Smart Notes'],
    cta: "Pro'ga o'tish",
    popular: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 249900,
    period: '/yil',
    color: 'border-emerald-500/30',
    features: ["Barcha Pro funksiyalar", 'Career AI', 'Premium Analytics', 'Ish bozori tavsiyalari', 'Priority support'],
    cta: 'Premium boshlash',
    popular: false,
  },
];
