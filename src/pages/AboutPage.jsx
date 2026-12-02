import { COLLEGE_INFO } from '../data/collegeData';

export function AboutPage({ onNavigate }) {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">About the Institution</span>
          <h1 className="page-banner-title">{COLLEGE_INFO.name}</h1>
          <p className="section-lead" style={{ marginTop: '8px' }}>
            {COLLEGE_INFO.status} • Established {COLLEGE_INFO.established} • {COLLEGE_INFO.group}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div className="card">
            <span className="badge badge-primary">Heritage & Governance</span>
            <h2 style={{ fontSize: '1.375rem', fontWeight: 800 }}>Institutional Background</h2>
            <p style={{ color: 'var(--ink-secondary)' }}>
              Established in {COLLEGE_INFO.established} by Chairman{' '}
              <strong>{COLLEGE_INFO.chairman}</strong> under the{' '}
              <strong>{COLLEGE_INFO.group}</strong>, R.M.D. Engineering College operates as an
              Autonomous Institution affiliated to {COLLEGE_INFO.affiliation} and approved by{' '}
              {COLLEGE_INFO.approval}.
            </p>
            <p style={{ color: 'var(--ink-secondary)' }}>
              The campus is located at {COLLEGE_INFO.address}. {COLLEGE_INFO.locationNote}
            </p>
          </div>

          <div className="card">
            <span className="badge badge-accent">Leadership</span>
            <h2 style={{ fontSize: '1.375rem', fontWeight: 800 }}>Management & Administration</h2>
            <ul className="info-list">
              <li>
                <strong>Chairman:</strong> {COLLEGE_INFO.chairman}
              </li>
              <li>
                <strong>Vice Chairman:</strong> {COLLEGE_INFO.viceChairman}
              </li>
              <li>
                <strong>Principal:</strong> {COLLEGE_INFO.principal}
              </li>
              <li>
                <strong>Affiliation:</strong> {COLLEGE_INFO.affiliation}
              </li>
              <li>
                <strong>Approval:</strong> {COLLEGE_INFO.approval}
              </li>
            </ul>
            <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate('contact')}
              >
                Visit Campus & Contact
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
