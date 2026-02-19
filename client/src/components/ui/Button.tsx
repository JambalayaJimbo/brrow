import React from 'react';
import clsx from 'clsx';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'accent' | 'ghost' };

const Button = React.forwardRef<HTMLButtonElement, Props>(function Button({ className, variant = 'primary', ...props }, ref) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';
  const variants: Record<string, string> = {
    primary: 'bg-brand-600 text-white hover:bg-brand-700 focus-visible:ring-brand-300',
    accent: 'bg-accent-600 text-white hover:bg-accent-700 focus-visible:ring-accent-300',
    ghost: 'bg-transparent text-slate-700 hover:bg-slate-50 dark:text-slate-200'
  };

  return <button ref={ref} className={clsx(base, variants[variant], className)} {...props} />;
});

Button.displayName = 'Button';

export default Button;
