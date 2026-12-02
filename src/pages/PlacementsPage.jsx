import { COLLEGE_INFO } from '../data/collegeData';

export function PlacementsPage({ onNavigate }) {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Career & Training</span>
          <h1 className="page-banner-title">Training & Placements</h1>
          <p className="section-lead" style={{ marginTop: '8px' }}>
            Preparing {COLLEGE_INFO.name} graduates for software, core engineering, and management
            careers.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div className="card">
            <span className="badge badge-primary">Industry Readiness</span>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
              NBA-Aligned Outcome-Based Training
            </h2>
            <p style={{ color: 'var(--ink-secondary)' }}>
              Eligible undergraduate programmes (CSE, ECE, IT) hold NBA accreditation, ensuring
              curriculum rigor, laboratory hands-on practice, and continuous technical skill
              development.
            </p>
            <div>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onNavigate('accreditation')}
              >
                View Accreditation Details
              </button>
            </div>
          </div>

          <div className="card">
            <span className="badge badge-accent">Official Verification</span>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
              Placement Statistics & Recruiters
            </h2>
            <p style={{ color: 'var(--ink-secondary)' }}>
              To ensure full institutional accuracy, year-wise placement figures and recruiter lists
              are published only after verification against official {COLLEGE_INFO.name} placement
              bulletins and NIRF disclosures.
            </p>
            <div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate('contact')}
              >
                Contact Placement Cell
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
