import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';

export const BrandLogo = ({
  className,
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) => (
  <Link
    to="/"
    className={cn('group inline-flex shrink-0 items-center gap-2.5 no-underline', className)}
    aria-label="harmonizeoser — início"
  >
    <img
      src="/assets/harmonizeoser-logo.png"
      alt=""
      aria-hidden
      className="h-9 w-9 rounded-full object-cover transition-transform duration-500 ease-out group-hover:animate-sway md:h-10 md:w-10"
    />
    <span
      className={cn(
        'font-display text-[19px] font-medium tracking-[-0.01em] lowercase md:text-[21px]',
        dark ? 'text-cream' : 'text-ink',
      )}
    >
      harmonize<span className="text-sage-700">oser</span>
    </span>
  </Link>
);
