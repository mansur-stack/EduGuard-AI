import { useNotification } from '@/context/NotificationContext';
import { X, CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react';

const ICONS = {
  success: <CheckCircle size={16} className="text-emerald-400 shrink-0" />,
  error:   <XCircle    size={16} className="text-red-400 shrink-0" />,
  warning: <AlertTriangle size={16} className="text-yellow-400 shrink-0" />,
  info:    <Info       size={16} className="text-brand-400 shrink-0" />,
};

const COLORS = {
  success: 'border-emerald-500/30 bg-emerald-500/10',
  error:   'border-red-500/30 bg-red-500/10',
  warning: 'border-yellow-500/30 bg-yellow-500/10',
  info:    'border-brand-500/30 bg-brand-500/10',
};

const Toast = ({ id, message, type }) => {
  const { removeToast } = useNotification();
  return (
    <div className={`
      flex items-center gap-3 px-4 py-3 rounded-xl border
      backdrop-blur-xl shadow-card animate-slide-up
      text-sm text-white max-w-sm
      ${COLORS[type] || COLORS.info}
    `}>
      {ICONS[type]}
      <span className="flex-1">{message}</span>
      <button onClick={() => removeToast(id)} className="text-white/40 hover:text-white transition-colors">
        <X size={14} />
      </button>
    </div>
  );
};

const ToastContainer = () => {
  const { toasts } = useNotification();
  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 pointer-events-none">
      {toasts.map(t => (
        <div key={t.id} className="pointer-events-auto">
          <Toast {...t} />
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
