import { ACCREDITATION_BADGES, COLLEGE_INFO } from '../data/collegeData';

export function AccreditationPage({ onNavigate }) {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Quality Assurance</span>
          <h1 className="page-banner-title">Accreditation & Rankings</h1>
          <p className="section-lead" style={{ marginTop: '8px' }}>
            Verified institutional recognitions, statutory approvals, and national rankings.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-3">
          {ACCREDITATION_BADGES.map((item) => (
            <div key={item.label} className="card">
              <span className="badge badge-success">Verified</span>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{item.label}</h2>
              <p style={{ color: 'var(--ink-muted)' }}>{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="container" style={{ marginTop: '32px' }}>
          <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Statutory Summary</h2>
            <ul className="info-list">
              <li>
                <strong>NIRF 2025:</strong> {COLLEGE_INFO.nirf2025}
              </li>
              <li>
                <strong>NAAC:</strong> {COLLEGE_INFO.naac}
              </li>
              <li>
                <strong>NBA:</strong> {COLLEGE_INFO.nba}
              </li>
              <li>
                <strong>University Affiliation:</strong> {COLLEGE_INFO.affiliation} (Autonomous
                Status)
              </li>
              <li>
                <strong>AICTE Approval:</strong> {COLLEGE_INFO.approval}
              </li>
            </ul>
            <div>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onNavigate('admissions')}
              >
                Proceed to Admissions (TNEA {COLLEGE_INFO.tneaCode})
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
