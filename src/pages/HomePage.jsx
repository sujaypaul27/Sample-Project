import {
  ACCREDITATION_BADGES,
  CAMPUS_FACILITIES,
  COLLEGE_INFO,
  DEPARTMENTS,
} from '../data/collegeData';

export function HomePage({ onNavigate, onOpenDepartment }) {
  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="container hero-grid">
          <div>
            <span className="hero-eyebrow">
              {COLLEGE_INFO.status} • {COLLEGE_INFO.group}
            </span>
            <h1 id="hero-heading" className="hero-title">
              {COLLEGE_INFO.name}
            </h1>
            <p className="hero-subtitle">
              Shaping disciplined engineers and researchers since {COLLEGE_INFO.established} at
              Kavaraipettai, Tamil Nadu. Affiliated to {COLLEGE_INFO.affiliation} and approved by{' '}
              {COLLEGE_INFO.approval}.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-accent"
                onClick={() => onNavigate('admissions')}
              >
                Apply Now (TNEA 1101)
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onNavigate('academics')}
              >
                Explore Programmes
              </button>
            </div>
            <div className="hero-badges" aria-label="Accreditations and Rankings">
              {ACCREDITATION_BADGES.map((badge) => (
                <span key={badge.label} className="hero-badge-pill" title={badge.detail}>
                  {badge.label}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-crest-card">
            <div className="hero-crest-frame">
              <img
                src="/images/rmd-logo.png"
                alt="R.M.D. Engineering College Official Crest"
                width="120"
                height="120"
              />
            </div>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 800, color: '#0f172a' }}>
              NIRF 2025: 201–300 Band
            </h2>
            <p style={{ fontSize: '0.875rem', color: '#475569' }}>
              NAAC B++ Accredited (CGPA 2.82) • NBA Accredited Eligible UG Programmes
            </p>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={() => onNavigate('accreditation')}
            >
              View Accreditations
            </button>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Institutional Highlights">
        <div className="container">
          <div className="stats-strip">
            <div className="stat-card">
              <div className="stat-value">Est. 2001</div>
              <div className="stat-label">Over two decades of engineering education</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">Code 1101</div>
              <div className="stat-label">TNEA Counselling Institution Code</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">NAAC B++</div>
              <div className="stat-label">Institutional Accreditation (CGPA 2.82)</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">201–300</div>
              <div className="stat-label">NIRF 2025 Engineering Rank Band</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-subtle" aria-labelledby="home-depts-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Academic Programmes</span>
            <h2 id="home-depts-heading" className="section-title">
              Undergraduate, Postgraduate & Research Departments
            </h2>
            <p className="section-lead">
              Industry-relevant engineering, management, and doctoral programmes under autonomous
              curricula affiliated to Anna University, Chennai.
            </p>
          </div>

          <div className="grid-3">
            {DEPARTMENTS.map((dept) => (
              <article key={dept.slug} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                  <span className="badge badge-primary">{dept.code}</span>
                  {dept.nbaAccredited && <span className="badge badge-success">NBA Accredited</span>}
                </div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 800 }}>{dept.name}</h3>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.9375rem', flex: 1 }}>
                  {dept.overview}
                </p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => onOpenDepartment(dept.slug)}
                >
                  Explore {dept.code}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="home-campus-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Campus Infrastructure</span>
            <h2 id="home-campus-heading" className="section-title">
              Designed for Focused Learning & Student Life
            </h2>
            <p className="section-lead">{COLLEGE_INFO.locationNote}</p>
          </div>

          <div className="grid-3">
            {CAMPUS_FACILITIES.map((item) => (
              <div key={item.title} className="card">
                <h3 style={{ fontSize: '1.0625rem', fontWeight: 800 }}>{item.title}</h3>
                <p style={{ color: 'var(--ink-muted)', fontSize: '0.9375rem' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
