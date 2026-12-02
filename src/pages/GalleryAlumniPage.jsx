import { CAMPUS_FACILITIES, COLLEGE_INFO } from '../data/collegeData';

export function GalleryAlumniPage({ onNavigate }) {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Community & Campus</span>
          <h1 className="page-banner-title">Gallery & Alumni Network</h1>
          <p className="section-lead" style={{ marginTop: '8px' }}>
            Celebrating {COLLEGE_INFO.name} graduates and campus infrastructure since{' '}
            {COLLEGE_INFO.established}.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div className="card">
            <span className="badge badge-primary">Campus Infrastructure</span>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Campus Highlights</h2>
            <ul className="info-list">
              {CAMPUS_FACILITIES.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}:</strong> {item.description}
                </li>
              ))}
            </ul>
            <div>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => onNavigate('campus')}
              >
                Explore Campus Life
              </button>
            </div>
          </div>

          <div className="card">
            <span className="badge badge-accent">Alumni Association</span>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Stay Connected</h2>
            <p style={{ color: 'var(--ink-secondary)' }}>
              Alumni of {COLLEGE_INFO.name} (est. {COLLEGE_INFO.established}) are invited to connect
              with the institution for mentorship, guest lectures, and reunion updates.
            </p>
            <div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate('contact')}
              >
                Connect with Alumni Office
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
