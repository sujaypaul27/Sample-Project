import { COLLEGE_INFO } from '../data/collegeData';

export function PrivacyPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Legal & Governance</span>
          <h1 className="page-banner-title">Privacy Policy</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card" style={{ maxWidth: '820px' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Information Collection & Use</h2>
            <p style={{ color: 'var(--ink-secondary)' }}>
              {COLLEGE_INFO.name} collects contact details submitted voluntarily through the
              admissions and general enquiry forms solely to respond to applicant, parent, and
              academic inquiries.
            </p>
            <p style={{ color: 'var(--ink-secondary)' }}>
              Theme preferences (`light` or `dark`) are stored locally in your browser via
              `localStorage` and are never transmitted to external parties.
            </p>
            <p style={{ color: 'var(--ink-secondary)' }}>
              For privacy questions or corrections, contact{' '}
              <a href={`mailto:${COLLEGE_INFO.email}`}>{COLLEGE_INFO.email}</a> or call{' '}
              {COLLEGE_INFO.phone}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
