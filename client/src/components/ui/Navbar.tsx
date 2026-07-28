import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, Menu, X } from 'lucide-react';
import { Button } from './Button';
import { cn } from '../utils';

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: 'Features', href: '/#features' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Pricing', href: '/#pricing' },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isLanding = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-200 border-b',
        scrolled
          ? 'bg-paper/95 backdrop-blur-md border-border-hairline shadow-paper'
          : 'bg-paper/80 border-transparent',
      )}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 rounded-[var(--radius-md)] bg-accent-sage flex items-center justify-center text-white">
            <Activity className="w-4 h-4" />
          </div>
          <span className="font-serif text-xl font-bold tracking-tight text-ink">
            Progress<span className="text-accent-sage">IQ</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        {isLanding && (
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-wider font-semibold text-ink-muted hover:text-ink transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          {!isLanding && (
            <Link to="/">
              <Button variant="ghost" size="sm">Overview</Button>
            </Link>
          )}
          <Link to="/upload">
            <Button size="sm">
              {isLanding ? 'Try Prototype' : 'New Analysis'}
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-ink-muted hover:text-ink cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-paper-surface border-b border-border-hairline animate-fade-in px-6 py-4 space-y-3">
          {isLanding && navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block text-sm font-medium text-ink-muted hover:text-ink py-1"
            >
              {link.label}
            </a>
          ))}
          {!isLanding && (
            <Link to="/" className="block text-sm font-medium text-ink-muted hover:text-ink py-1">
              Overview
            </Link>
          )}
          <div className="pt-2">
            <Link to="/upload">
              <Button className="w-full" size="sm">{isLanding ? 'Try Prototype' : 'New Analysis'}</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export { Navbar };
