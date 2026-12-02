import { NOTICES } from '../data/collegeData';

export function NewsEventsPage({ onNavigate }) {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Campus Updates</span>
          <h1 className="page-banner-title">News, Events & Notices</h1>
          <p className="section-lead" style={{ marginTop: '8px' }}>
            Official institutional announcements, statutory notices, and academic updates.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-3">
          {NOTICES.map((notice) => (
            <article key={notice.id} className="card">
              <span className="badge badge-accent">{notice.category}</span>
              <h2 style={{ fontSize: '1.125rem', fontWeight: 800 }}>{notice.text}</h2>
              <div style={{ marginTop: 'auto' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => onNavigate(notice.target)}
                >
                  Read Details
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
