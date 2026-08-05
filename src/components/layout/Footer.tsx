import { Link } from 'react-router-dom';

const FOOTER_LINKS = [
  {
    heading: 'Shop',
    links: [
      { href: '/products', label: 'All Products' },
      { href: '/products?cat=new', label: 'New Arrivals' },
      { href: '/products?sale=true', label: 'On Sale' },
    ],
  },
  {
    heading: 'Account',
    links: [
      { href: '/auth/login', label: 'Sign In' },
      { href: '/auth/register', label: 'Register' },
      { href: '/profile', label: 'My Profile' },
      { href: '/orders', label: 'My Orders' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { href: '/about', label: 'About Us' },
      { href: '/contact', label: 'Contact' },
      { href: '/health', label: 'System Status' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-white" aria-label="Site footer">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="md:col-span-1">
            <Link
              to="/"
              className="flex items-center gap-2 text-xl font-bold text-foreground no-underline hover:text-primary-600 w-fit"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-hero-gradient text-white text-sm font-black">
                S
              </span>
              <span className="gradient-text">ShopAI</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              AI-powered shopping that understands you. Discover products curated just for your taste.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map(({ heading, links }) => (
            <div key={heading}>
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-4">
                {heading}
              </h3>
              <ul className="space-y-3">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      to={href}
                      className="text-sm text-muted-foreground hover:text-primary-600 transition-colors no-underline"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} ShopAI. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-foreground transition-colors no-underline">Privacy</Link>
            <Link to="/terms" className="hover:text-foreground transition-colors no-underline">Terms</Link>
            <Link to="/health" className="hover:text-foreground transition-colors no-underline">Status</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
