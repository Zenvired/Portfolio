import { useState, useEffect } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { content } from '@/mocks/portfolio';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);

      const sections = navItems.map((item) => item.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <nav
      className={`portfolio-nav transition-all duration-500 ${
        scrolled
          ? isDark
            ? 'bg-space-900/80 backdrop-blur-md border-b border-space-500/20'
            : 'bg-white/70 backdrop-blur-md border-b border-gray-200/50'
          : 'bg-transparent'
      }`}
    >
      <div className="portfolio-nav__inner">
        <div className="portfolio-nav__bar">
          <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="portfolio-nav__brand group">
            <span className="portfolio-nav__logo">
              {content.profile.brandInitials}
            </span>
            <span className="portfolio-nav__brand-text">
              <b className={`group-hover:text-accent-orange transition-colors ${isDark ? 'text-white' : 'text-gray-900'}`}>{content.profile.name}</b>
              <small className={isDark ? 'text-gray-500' : 'text-gray-500'}>{content.profile.role}</small>
            </span>
          </a>

          <div className="portfolio-nav__desktop">
            <ul className="portfolio-nav__links">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`portfolio-nav__link ${
                      active === item.href.slice(1)
                        ? 'portfolio-nav__link--active'
                        : isDark
                          ? 'portfolio-nav__link--dark'
                          : 'portfolio-nav__link--light'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Theme Toggle */}
            <button
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                toggleTheme({
                  x: rect.left + rect.width / 2,
                  y: rect.top + rect.height / 2,
                });
              }}
              className={`portfolio-nav__theme ${
                isDark
                  ? 'portfolio-nav__theme--dark'
                  : 'portfolio-nav__theme--light'
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? (
                <i className="ri-sun-line text-lg" />
              ) : (
                <i className="ri-moon-line text-lg" />
              )}
            </button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                toggleTheme({
                  x: rect.left + rect.width / 2,
                  y: rect.top + rect.height / 2,
                });
              }}
              className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                isDark ? 'text-gray-400' : 'text-gray-600'
              }`}
              aria-label="Toggle theme"
            >
              {isDark ? <i className="ri-sun-line text-lg" /> : <i className="ri-moon-line text-lg" />}
            </button>
            <button
              className="flex flex-col gap-1.5 p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <span className={`block w-6 h-0.5 transition-all duration-300 ${isDark ? 'bg-white' : 'bg-gray-900'} ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-6 h-0.5 transition-all duration-300 ${isDark ? 'bg-white' : 'bg-gray-900'} ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-0.5 transition-all duration-300 ${isDark ? 'bg-white' : 'bg-gray-900'} ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        } ${
          isDark
            ? 'bg-space-900/95 backdrop-blur-md border-b border-space-500/20'
            : 'bg-white/95 backdrop-blur-md border-b border-gray-200/50'
        }`}
      >
        <ul className="px-6 py-4 space-y-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  active === item.href.slice(1)
                    ? 'bg-accent-orange/10 text-accent-orange'
                    : isDark
                      ? 'text-gray-400 hover:text-white hover:bg-white/5'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/50'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
