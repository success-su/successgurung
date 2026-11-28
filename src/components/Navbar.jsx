import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import logo from '../assets/sg_logo.png';

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Projects', id: 'projects' },
  // { label: 'Certifications', id: 'certifications' },
];

function scrollToSection(id) {
  const element = document.getElementById(id);
  if (!element) return;
  const offset = 80;
  const bodyRect = document.body.getBoundingClientRect().top;
  const elementRect = element.getBoundingClientRect().top;
  const elementPosition = elementRect - bodyRect;
  const offsetPosition = elementPosition - offset;

  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth',
  });
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 200;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setIsOpen(false);
    scrollToSection(id);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-4 bg-(--bg)/85 backdrop-blur-md border-b border-(--border)'
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center cursor-pointer"
          aria-label="Success Gurung — back to top"
        >
          <img src={logo} alt="" className="brand-logo w-10 h-10 object-contain" />
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  aria-current={activeSection === item.id ? 'true' : undefined}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors duration-300 cursor-pointer ${
                    activeSection === item.id
                      ? 'text-(--ink-strong) bg-(--surface)'
                      : 'text-(--muted) hover:text-(--ink-strong) hover:bg-(--surface)'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => handleNavClick('contact')}
            className="px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full border border-(--border-strong) text-(--ink) hover:bg-(--ink) hover:text-(--bg) transition-all duration-300 cursor-pointer"
          >
            Train With Me
          </button>

          <ThemeToggle />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-(--ink) hover:text-(--ink-strong) focus:outline-none transition-colors cursor-pointer"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden absolute top-full left-0 right-0 border-b border-(--border) bg-(--bg)/97 backdrop-blur-lg px-6 py-6"
        >
          <ul className="flex flex-col gap-4 mb-6">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  aria-current={activeSection === item.id ? 'true' : undefined}
                  className={`w-full text-left py-2 font-medium transition-colors text-base cursor-pointer ${
                    activeSection === item.id ? 'text-(--ink-strong)' : 'text-(--muted) hover:text-(--ink-strong)'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={() => handleNavClick('contact')}
            className="w-full py-3 text-center text-sm font-semibold uppercase tracking-wider rounded-lg bg-(--ink) text-(--bg) hover:opacity-90 transition-opacity cursor-pointer"
          >
            Train With Me
          </button>
        </div>
      )}
    </nav>
  );
}
