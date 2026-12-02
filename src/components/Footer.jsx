import { COLLEGE_INFO, DEPARTMENTS } from '../data/collegeData';
import { Logo } from './Logo';

export function Footer({ onNavigate, onOpenDepartment }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Logo variant="dark" size="lg" />
              <div>
                <h2 style={{ color: '#ffffff', fontSize: '1.125rem', fontWeight: 800 }}>
                  {COLLEGE_INFO.name}
                </h2>
                <p style={{ color: '#cbd5e1', fontSize: '0.875rem' }}>
                  {COLLEGE_INFO.status} • Est. {COLLEGE_INFO.established}
                </p>
              </div>
            </div>
            <p style={{ color: '#cbd5e1', fontSize: '0.9375rem', maxWidth: '340px' }}>
              {COLLEGE_INFO.address}
            </p>
            <p style={{ color: '#fcd34d', fontWeight: 700, fontSize: '0.875rem' }}>
              TNEA Counselling Code: {COLLEGE_INFO.tneaCode}
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Institution</h3>
            <ul className="footer-list">
              <li>
                <button type="button" className="footer-link-btn" onClick={() => onNavigate('about')}>
                  About the College
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate('accreditation')}
                >
                  Accreditation & Rankings
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate('academics')}
                >
                  Academics & Research
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate('admissions')}
                >
                  Admissions (TNEA 1101)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate('placements')}
                >
                  Placements & Career Cell
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Departments</h3>
            <ul className="footer-list">
              {DEPARTMENTS.map((dept) => (
                <li key={dept.slug}>
                  <button
                    type="button"
                    className="footer-link-btn"
                    onClick={() => onOpenDepartment(dept.slug)}
                  >
                    {dept.code} — {dept.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Contact & Resources</h3>
            <ul className="footer-list">
              <li>
                <span>Phone: {COLLEGE_INFO.phone}</span>
              </li>
              <li>
                <a href={`mailto:${COLLEGE_INFO.email}`} style={{ color: '#cbd5e1' }}>
                  Email: {COLLEGE_INFO.email}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate('faculty')}
                >
                  Faculty Directory
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate('campus')}
                >
                  Campus Life & Facilities
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate('news')}
                >
                  News, Events & Notices
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate('downloads')}
                >
                  Downloads & Circulars
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate('gallery')}
                >
                  Gallery & Alumni
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate('contact')}
                >
                  Directions & Contact Form
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate('privacy')}
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {COLLEGE_INFO.name}, Kavaraipettai. Affiliated to{' '}
            {COLLEGE_INFO.affiliation}.
          </span>
          <span>
            {COLLEGE_INFO.naac} • {COLLEGE_INFO.nirf2025}
          </span>
        </div>
      </div>
    </footer>
  );
}
