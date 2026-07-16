import { Loader2 } from 'lucide-react';

const cx = (...c) => c.filter(Boolean).join(' ');

export function Button({ variant = 'primary', size = 'md', loading, className, children, ...props }) {
  const variants = {
    primary: 'bg-[#072448] text-white hover:bg-[#0a3161] disabled:opacity-50',
    secondary: 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50',
    danger: 'bg-red-600 text-white hover:bg-red-700 disabled:opacity-50',
    ghost: 'text-gray-600 hover:bg-gray-100',
  };
  const sizes = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2 text-sm', lg: 'px-6 py-3 text-sm' };
  return (
    <button
      className={cx('inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors disabled:cursor-not-allowed', variants[variant], sizes[size], className)}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading && <Loader2 size={16} className="animate-spin" />}
      {children}
    </button>
  );
}

export function Field({ label, required, error, children, hint }) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-semibold text-gray-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      {children}
      {hint && <p className="text-xs text-gray-400">{hint}</p>}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

const inputBase =
  'w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200 bg-white';

// Destructure className out of props so the {...props} spread can't clobber the
// computed base classes (border, focus ring, etc.).
export const Input = ({ className, ...props }) => <input className={cx(inputBase, className)} {...props} />;
export const Textarea = ({ className, ...props }) => <textarea className={cx(inputBase, 'resize-y', className)} {...props} />;
export const Select = ({ className, children, ...props }) => (
  <select className={cx(inputBase, 'cursor-pointer', className)} {...props}>{children}</select>
);

export function Card({ title, actions, children, className }) {
  return (
    <div className={cx('bg-white rounded-xl shadow-sm border border-gray-100', className)}>
      {(title || actions) && (
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          {title && <h2 className="font-bold text-gray-800">{title}</h2>}
          {actions}
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
}

export function Spinner({ className }) {
  return <Loader2 className={cx('animate-spin text-gray-400', className)} size={24} />;
}

export function PageLoader() {
  return (
    <div className="flex items-center justify-center py-24">
      <Spinner className="w-8 h-8" />
    </div>
  );
}

export function EmptyState({ title = 'Nothing here yet', children }) {
  return (
    <div className="text-center py-16 text-gray-400">
      <p className="font-medium">{title}</p>
      {children && <div className="mt-2 text-sm">{children}</div>}
    </div>
  );
}

export function StatusBadge({ status }) {
  const map = {
    NEW: 'bg-blue-100 text-blue-700',
    REVIEWED: 'bg-amber-100 text-amber-700',
    CONTACTED: 'bg-green-100 text-green-700',
    ARCHIVED: 'bg-gray-100 text-gray-500',
    PUBLISHED: 'bg-green-100 text-green-700',
    DRAFT: 'bg-gray-100 text-gray-500',
  };
  return (
    <span className={cx('inline-block px-2 py-0.5 rounded-full text-xs font-semibold', map[status] || 'bg-gray-100 text-gray-600')}>
      {status}
    </span>
  );
}
