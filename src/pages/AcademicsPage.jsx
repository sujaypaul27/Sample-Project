import { COLLEGE_INFO, DEPARTMENTS } from '../data/collegeData';

export function AcademicsPage({ onOpenDepartment, onNavigate }) {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Academics & Research</span>
          <h1 className="page-banner-title">Autonomous Curriculum & Research</h1>
          <p className="section-lead" style={{ marginTop: '8px' }}>
            Affiliated to {COLLEGE_INFO.affiliation} • Approved by {COLLEGE_INFO.approval}.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-3">
          {DEPARTMENTS.map((dept) => (
            <article key={dept.slug} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                <span className="badge badge-primary">{dept.code}</span>
                {dept.nbaAccredited && <span className="badge badge-success">NBA</span>}
              </div>
              <h2 style={{ fontSize: '1.125rem', fontWeight: 800 }}>{dept.name}</h2>
              <ul className="info-list" style={{ flex: 1 }}>
                {dept.programmes.map((prog) => (
                  <li key={prog}>{prog}</li>
                ))}
              </ul>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onOpenDepartment(dept.slug)}
              >
                Department Details
              </button>
            </article>
          ))}
        </div>

        <div className="container" style={{ marginTop: '32px' }}>
          <div className="card">
            <span className="badge badge-accent">Doctoral Research</span>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Research Centres</h2>
            <p style={{ color: 'var(--ink-secondary)' }}>
              R.M.D. Engineering College supports recognized doctoral research (Ph.D.) in{' '}
              <strong>Computer Science and Engineering</strong> and{' '}
              <strong>Mathematics</strong>.
            </p>
            <div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate('faculty')}
              >
                Explore Faculty Directory
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
