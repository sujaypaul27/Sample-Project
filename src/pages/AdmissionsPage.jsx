import { EnquiryForm } from '../components/EnquiryForm';
import { COLLEGE_INFO, DEPARTMENTS } from '../data/collegeData';

export function AdmissionsPage() {
  const ugProgrammes = DEPARTMENTS.flatMap((d) =>
    d.programmes.filter((p) => p.startsWith('B.E.') || p.startsWith('B.Tech.')),
  );
  const pgResearchProgrammes = DEPARTMENTS.flatMap((d) =>
    d.programmes.filter((p) => !p.startsWith('B.E.') && !p.startsWith('B.Tech.')),
  );

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Admissions</span>
          <h1 className="page-banner-title">
            Admissions • TNEA Counselling Code {COLLEGE_INFO.tneaCode}
          </h1>
          <p className="section-lead" style={{ marginTop: '8px' }}>
            Undergraduate admissions are conducted through Tamil Nadu Engineering Admissions (TNEA)
            counselling.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="card">
              <span className="badge badge-accent">TNEA Code: {COLLEGE_INFO.tneaCode}</span>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                Undergraduate Programmes (B.E. / B.Tech.)
              </h2>
              <ul className="info-list">
                {ugProgrammes.map((prog) => (
                  <li key={prog}>{prog}</li>
                ))}
              </ul>
            </div>

            <div className="card">
              <span className="badge badge-primary">PG & Doctoral</span>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                Postgraduate & Research Programmes
              </h2>
              <ul className="info-list">
                {pgResearchProgrammes.map((prog) => (
                  <li key={prog}>{prog}</li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Admissions Office</h2>
              <p style={{ color: 'var(--ink-secondary)' }}>
                <strong>Address:</strong> {COLLEGE_INFO.address}
              </p>
              <p style={{ color: 'var(--ink-secondary)' }}>
                <strong>Phone:</strong> {COLLEGE_INFO.phone}
              </p>
              <p style={{ color: 'var(--ink-secondary)' }}>
                <strong>Email:</strong> {COLLEGE_INFO.email}
              </p>
            </div>
          </div>

          <EnquiryForm title="Admissions Enquiry Form" />
        </div>
      </section>
    </>
  );
}
