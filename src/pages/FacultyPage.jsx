import { useMemo, useState } from 'react';
import { DEPARTMENTS, FACULTY_DIRECTORY } from '../data/collegeData';

export function FacultyPage() {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('ALL');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FACULTY_DIRECTORY.filter((f) => {
      const matchesDept = deptFilter === 'ALL' || f.department === deptFilter;
      const matchesQuery =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.designation.toLowerCase().includes(q) ||
        f.qualification.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  }, [search, deptFilter]);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-eyebrow">Academic Leadership & Faculty</span>
          <h1 className="page-banner-title">Faculty Directory</h1>
          <p className="section-lead" style={{ marginTop: '8px' }}>
            Search verified faculty profiles by name, designation, or department.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="search-bar-row">
            <input
              type="search"
              className="search-input"
              aria-label="Search faculty by name or qualification"
              placeholder="Search faculty by name, designation, or qualification..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="form-select"
              style={{ width: 'auto', minWidth: '180px' }}
              aria-label="Filter by department"
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
            >
              <option value="ALL">All Departments</option>
              {DEPARTMENTS.map((d) => (
                <option key={d.slug} value={d.code}>
                  {d.code} — {d.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid-3">
            {filtered.map((member) => (
              <article key={member.id} className="card">
                <span className="badge badge-primary">{member.department}</span>
                <h2 style={{ fontSize: '1.125rem', fontWeight: 800 }}>{member.name}</h2>
                <p style={{ fontWeight: 600, color: 'var(--ink-secondary)' }}>
                  {member.designation}
                </p>
                <p style={{ fontSize: '0.875rem', color: 'var(--ink-muted)' }}>
                  {member.qualification}
                </p>
                <a href={`mailto:${member.email}`}>{member.email}</a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
