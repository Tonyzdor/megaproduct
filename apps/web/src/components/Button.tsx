import type { ReactNode, ButtonHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

const VARIANT_CLASS: Record<Variant, string> = {
  primary:   'bg-violet-600 text-white hover:bg-violet-500 disabled:bg-violet-900 disabled:text-slate-500',
  secondary: 'border border-slate-700 bg-slate-800 text-slate-200 hover:border-violet-500 hover:text-white disabled:opacity-50',
  ghost:     'text-slate-400 hover:text-white disabled:opacity-40',
  danger:    'bg-red-600 text-white hover:bg-red-500 disabled:bg-red-900 disabled:text-slate-500',
};

const SIZE_CLASS: Record<Size, string> = {
  sm: 'px-2 py-1 text-xs',
  md: 'px-3 py-1.5 text-sm',
  lg: 'px-4 py-2 text-base',
};

export function Button({ variant = 'primary', size = 'md', className = '', children, ...rest }: Props) {
  return (
    <button
      {...rest}
      className={`rounded-md font-medium transition ${VARIANT_CLASS[variant]} ${SIZE_CLASS[size]} ${className}`}
    >
      {children}
    </button>
  );
}
