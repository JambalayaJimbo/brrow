import React from 'react';
import { Link, Path } from 'react-router-dom';
import clsx from 'clsx';

type Props = Omit<React.ComponentPropsWithoutRef<typeof Link>, 'to'> & { to?: string | Path; compact?: boolean };

const Logo = React.forwardRef<HTMLAnchorElement, Props>(function Logo({ className, compact, to = '/', ...props }, ref) {
  return (
    <Link
      ref={ref as any}
      to={to}
      className={clsx('inline-flex items-center gap-2 text-xl font-display font-semibold text-slate-900 dark:text-slate-100', className)}
      {...props}
    >
      <svg
        aria-hidden
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5 text-brand-600"
      >
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor" />
      </svg>
      {!compact && <span className="align-middle">brrow</span>}
    </Link>
  );
});

Logo.displayName = 'Logo';

export default Logo;
