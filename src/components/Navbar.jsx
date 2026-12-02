import { useEffect, useRef, useState } from 'react';
import { COLLEGE_INFO, DEPARTMENTS, NAV_LINKS } from '../data/collegeData';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';

export function Navbar({ activePage, onNavigate, onOpenDepartment, onOpenSearch }) {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const megaRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (event) => {
      if (megaRef.current && !megaRef.current.contains(event.target)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleNavClick = (pageId) => {
    setMegaOpen(false);
    setMobileOpen(false);
    onNavigate(pageId);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href="#home"
          className="brand-link"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
        >
          <Logo variant="light" size="md" />
          <span className="brand-text">
            <span className="brand-name">{COLLEGE_INFO.name}</span>
            <span className="brand-sub">Autonomous Institution · TNEA 1101</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          {NAV_LINKS.slice(0, 3).map((link) => (
            <button
              key={link.id}
              type="button"
              className="nav-item-btn"
              aria-current={activePage === link.id ? 'page' : undefined}
              onClick={() => handleNavClick(link.id)}
            >
              {link.label}
            </button>
          ))}

          <div className="mega-menu-wrapper" ref={megaRef}>
            <button
              type="button"
              className="nav-item-btn"
              aria-expanded={megaOpen}
              aria-controls="departments-mega-menu"
              aria-current={activePage === 'department' ? 'page' : undefined}
              onClick={() => setMegaOpen((o) => !o)}
            >
              Departments {megaOpen ? '▲' : '▼'}
            </button>

            {megaOpen && (
              <div
                id="departments-mega-menu"
                className="mega-menu-panel"
                role="region"
                aria-label="Academic Departments"
              >
                <div className="mega-menu-grid">
                  {DEPARTMENTS.map((dept) => (
                    <button
                      key={dept.slug}
                      type="button"
                      className="mega-dept-btn"
                      onClick={() => {
                        setMegaOpen(false);
                        onOpenDepartment(dept.slug);
                      }}
                    >
                      <span className="mega-dept-title">
                        {dept.code} — {dept.name}
                      </span>
                      <span className="mega-dept-meta">
                        {dept.level} {dept.nbaAccredited ? '· NBA Accredited' : ''}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS.slice(3).map((link) => (
            <button
              key={link.id}
              type="button"
              className="nav-item-btn"
              aria-current={activePage === link.id ? 'page' : undefined}
              onClick={() => handleNavClick(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="search-trigger"
            onClick={onOpenSearch}
            aria-label="Search site"
          >
            Search
          </button>
          <ThemeToggle />
          <button
            type="button"
            className="btn btn-accent header-cta"
            onClick={() => handleNavClick('admissions')}
          >
            Admissions
          </button>
          <button
            type="button"
            className="mobile-menu-trigger"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-navigation-drawer" className="mobile-drawer">
          <ul className="mobile-nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  className="mobile-nav-btn"
                  aria-current={activePage === link.id ? 'page' : undefined}
                  onClick={() => handleNavClick(link.id)}
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                className="mobile-nav-btn"
                aria-current={activePage === 'department' ? 'page' : undefined}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDepartment('cse');
                }}
              >
                Departments (CSE, ECE, AI&ML, CSBS, IT, MBA, S&H)
              </button>
            </li>
            <li>
              <button
                type="button"
                className="btn btn-accent"
                style={{ width: '100%', marginTop: '8px' }}
                onClick={() => handleNavClick('admissions')}
              >
                Admissions (TNEA Code 1101)
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
