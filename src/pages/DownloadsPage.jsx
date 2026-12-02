import { COLLEGE_INFO } from '../data/collegeData';

export function DownloadsPage({ onNavigate }) {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Academic & Administrative Resources</span>
          <h1 className="page-banner-title">Downloads & Circulars</h1>
          <p className="section-lead" style={{ marginTop: '8px' }}>
            Autonomous regulations, academic calendars, and official institutional documents.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div className="card">
            <span className="badge badge-primary">Official Portal</span>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
              Regulations, Syllabi & Academic Calendar
            </h2>
            <p style={{ color: 'var(--ink-secondary)' }}>
              Verified PDF regulations, curriculum handbooks, and academic calendars are published
              through the official {COLLEGE_INFO.name} portal.
            </p>
            <a
              className="btn btn-primary"
              href={COLLEGE_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Official Portal (rmd.ac.in)
            </a>
          </div>

          <div className="card">
            <span className="badge badge-accent">Admissions</span>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
              TNEA Counselling Information (Code {COLLEGE_INFO.tneaCode})
            </h2>
            <p style={{ color: 'var(--ink-secondary)' }}>
              Prospective undergraduate applicants can request programme brochures or counselling
              guidance from the admissions office.
            </p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onNavigate('admissions')}
            >
              Go to Admissions Enquiry
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
