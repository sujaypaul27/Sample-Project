import { EnquiryForm } from '../components/EnquiryForm';
import { COLLEGE_INFO } from '../data/collegeData';

export function ContactPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Reach Us</span>
          <h1 className="page-banner-title">Contact & Campus Directions</h1>
          <p className="section-lead" style={{ marginTop: '8px' }}>
            {COLLEGE_INFO.address}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div className="card">
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Official Contact Details</h2>
              <ul className="info-list">
                <li>
                  <strong>Address:</strong> {COLLEGE_INFO.address}
                </li>
                <li>
                  <strong>Phone:</strong> {COLLEGE_INFO.phone}
                </li>
                <li>
                  <strong>Email:</strong>{' '}
                  <a href={`mailto:${COLLEGE_INFO.email}`}>{COLLEGE_INFO.email}</a>
                </li>
                <li>
                  <strong>TNEA Counselling Code:</strong> {COLLEGE_INFO.tneaCode}
                </li>
              </ul>
            </div>

            <div className="map-frame" aria-label="Campus Location Overview">
              <span className="badge badge-primary">NH5 • Kavaraipettai</span>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 800 }}>
                35 km from Chennai • 1 km from Kavaraipettai Railway Station
              </h3>
              <p style={{ color: 'var(--ink-muted)', maxWidth: '420px' }}>
                {COLLEGE_INFO.locationNote}
              </p>
              <a
                className="btn btn-secondary"
                href="https://maps.google.com/?q=R.M.D.+Engineering+College,+Kavaraipettai,+Tamil+Nadu+601206"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
              </a>
            </div>
          </div>

          <EnquiryForm title="Send a Message" />
        </div>
      </section>
    </>
  );
}
