import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/cart', label: 'Cart' },
  { href: '/orders', label: 'Orders' },
  { href: '/health', label: 'Health' },
];

export default function Navbar() {
  const location = useLocation();
  const pathname = location.pathname;
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/80 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-foreground no-underline hover:text-primary-600"
          aria-label="ShopAI Home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-hero-gradient text-white text-sm font-black shadow-glow-primary">
            S
          </span>
          <span className="gradient-text">ShopAI</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              to={href}
              className={[
                'px-3 py-2 text-sm font-medium rounded-md transition-colors no-underline',
                pathname === href
                  ? 'bg-primary-50 text-primary-600 font-semibold'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted',
              ].join(' ')}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link
            to="/auth/login"
            className="hidden md:inline-flex items-center px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors no-underline rounded-lg hover:bg-muted"
          >
            Sign in
          </Link>
          <Link
            to="/auth/register"
            className="hidden md:inline-flex items-center px-4 py-2 text-sm font-semibold text-white rounded-lg bg-primary-600 hover:bg-primary-700 transition-colors shadow-sm no-underline"
          >
            Get started
          </Link>

          {/* Mobile hamburger */}
          <button
            id="mobile-menu-toggle"
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-white px-4 pt-2 pb-6 space-y-2 animate-fade-in">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              to={href}
              onClick={() => setMobileOpen(false)}
              className={[
                'block px-3 py-2 rounded-lg text-base font-medium no-underline transition-colors',
                pathname === href
                  ? 'bg-primary-50 text-primary-600 font-semibold'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted',
              ].join(' ')}
            >
              {label}
            </Link>
          ))}
          <div className="pt-4 border-t border-border flex flex-col gap-2">
            <Link
              to="/auth/login"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center py-2 text-sm font-medium text-foreground rounded-lg border border-border no-underline"
            >
              Sign in
            </Link>
            <Link
              to="/auth/register"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center py-2 text-sm font-semibold text-white rounded-lg bg-primary-600 no-underline"
            >
              Get started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
