import { CAMPUS_FACILITIES, COLLEGE_INFO } from '../data/collegeData';

export function CampusPage({ onNavigate }) {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Campus Life</span>
          <h1 className="page-banner-title">Facilities & Student Life</h1>
          <p className="section-lead" style={{ marginTop: '8px' }}>
            {COLLEGE_INFO.locationNote}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-3">
          {CAMPUS_FACILITIES.map((facility) => (
            <div key={facility.title} className="card">
              <span className="badge badge-primary">Campus Facility</span>
              <h2 style={{ fontSize: '1.125rem', fontWeight: 800 }}>{facility.title}</h2>
              <p style={{ color: 'var(--ink-muted)' }}>{facility.description}</p>
            </div>
          ))}
        </div>

        <div className="container" style={{ marginTop: '32px' }}>
          <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Plan a Campus Visit</h2>
            <p style={{ color: 'var(--ink-secondary)' }}>
              Located at {COLLEGE_INFO.address}, approximately 1 km from Kavaraipettai Railway
              Station on the Chennai–Vijayawada Highway (NH5).
            </p>
            <div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate('contact')}
              >
                View Directions & Contact
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
