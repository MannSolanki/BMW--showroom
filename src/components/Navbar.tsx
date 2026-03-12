import React, { useCallback, useEffect, useRef, useState } from 'react';
import styles from './Navbar.module.css';

const navLinks = [
  { href: '#hero', label: 'Home' },
  { href: '#gallery', label: 'Models' },
  { href: '#heritage', label: 'Heritage' },
  { href: '#news', label: 'News' },
  { href: '#contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id], div[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        }
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [menuOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = useCallback((href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`} role="banner">
      <div className={styles.inner}>
        <a
          href="#hero"
          className={styles.logo}
          aria-label="BMW Fan Site - Return to homepage"
          onClick={(event) => {
            event.preventDefault();
            handleNavClick('#hero');
          }}
        >
          <span>B</span>
          <span className={styles.logoAccent}>M</span>
          <span>W</span>
        </a>

        <nav aria-label="Main navigation" className={styles.desktopNav}>
          <ul role="list" className={styles.navList}>
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`${styles.navLink} ${activeSection === href.slice(1) ? styles.navLinkActive : ''}`}
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavClick(href);
                  }}
                  aria-current={activeSection === href.slice(1) ? 'page' : undefined}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#contact"
          className={styles.ctaBtn}
          onClick={(event) => {
            event.preventDefault();
            handleNavClick('#contact');
          }}
          aria-label="Configure your BMW"
        >
          Configure
        </a>

        <button
          className={`${styles.menuBtn} ${menuOpen ? styles.menuBtnOpen : ''}`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span className={styles.menuLine} />
          <span className={styles.menuLine} />
          <span className={styles.menuLine} />
        </button>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
        role="dialog"
        aria-label="Navigation menu"
        aria-modal="false"
      >
        <nav aria-label="Mobile navigation">
          <ul role="list" className={styles.mobileNavList}>
            {navLinks.map(({ href, label }, index) => (
              <li
                key={href}
                className={styles.mobileNavItem}
                style={{ transitionDelay: menuOpen ? `${index * 60}ms` : '0ms' }}
              >
                <a
                  href={href}
                  className={styles.mobileNavLink}
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavClick(href);
                  }}
                >
                  <span className={styles.mobileNavIndex}>{`0${index + 1}`}</span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};
