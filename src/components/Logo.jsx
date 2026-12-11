'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mark: white H with an orange play triangle on a charcoal tile (same drawing as public/brand/huluxtvs-mark.svg). */
export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="hx-logo__mark">
            <rect width="64" height="64" rx="10" fill="#2b2d33" />
      <path d="M17 16h8v32h-8zM39 16h8v32h-8zM25 28h14v8H25z" fill="#ffffff" />
      <path d="M41 12l11 7-11 7z" fill="#e0742b" />
    </svg>
  );
}

/** HuluxTV logo, linking home (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="HuluxTV, home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Hulux<b>TV</b></span>
        <span className="mi-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
