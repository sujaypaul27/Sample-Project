import { DEPARTMENTS } from '../data/collegeData';

export function DepartmentPage({ departmentSlug, onSelectDepartment, onNavigate }) {
  const dept = DEPARTMENTS.find((d) => d.slug === departmentSlug) ?? DEPARTMENTS[0];

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Academic Department</span>
          <h1 className="page-banner-title">
            {dept.code} — {dept.name}
          </h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
            <span className="badge badge-primary">{dept.level}</span>
            {dept.nbaAccredited && <span className="badge badge-success">NBA Accredited UG</span>}
            {dept.established && (
              <span className="badge badge-accent">Established {dept.established}</span>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="dept-tabs" role="group" aria-label="Select Department">
            {DEPARTMENTS.map((item) => (
              <button
                key={item.slug}
                type="button"
                className="dept-tab-btn"
                aria-pressed={item.slug === dept.slug}
                onClick={() => onSelectDepartment(item.slug)}
              >
                {item.code}
              </button>
            ))}
          </div>

          <div className="grid-2">
            <div className="card">
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Department Overview</h2>
              <p style={{ color: 'var(--ink-secondary)' }}>{dept.overview}</p>
              <h3 style={{ fontSize: '1.0625rem', fontWeight: 700, marginTop: '8px' }}>
                Programmes Offered
              </h3>
              <ul className="info-list">
                {dept.programmes.map((prog) => (
                  <li key={prog}>{prog}</li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Laboratories & Facilities</h2>
              <ul className="info-list">
                {dept.facilities.map((fac) => (
                  <li key={fac}>{fac}</li>
                ))}
              </ul>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: 'auto' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onNavigate('admissions')}
                >
                  Apply via TNEA 1101
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => onNavigate('faculty')}
                >
                  View Faculty Directory
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
