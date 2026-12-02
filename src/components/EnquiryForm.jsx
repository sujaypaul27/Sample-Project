import { useId, useState } from 'react';
import { DEPARTMENTS } from '../data/collegeData';

export function EnquiryForm({ title = 'Admissions & General Enquiry' }) {
  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const progId = useId();
  const msgId = useId();

  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (honeypot.trim() !== '') {
      return;
    }
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setSubmitted(true);
    form.reset();
  };

  return (
    <div className="card">
      <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>{title}</h3>
      <p style={{ color: 'var(--ink-muted)', fontSize: '0.9375rem' }}>
        Reach the admissions and administrative office at R.M.D. Engineering College.
      </p>

      {submitted && (
        <div className="form-success-box" role="status" aria-live="polite">
          Thank you. Your enquiry has been recorded for review by the R.M.D. Engineering College
          office. For immediate assistance, call +91 44 6791 9191.
        </div>
      )}

      <form className="form-stack" onSubmit={handleSubmit} noValidate>
        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor={`${nameId}-website`}>Leave this field blank</label>
          <input
            id={`${nameId}-website`}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor={nameId}>
            Full Name
          </label>
          <span className="form-hint">Enter applicant or guardian full name</span>
          <input
            id={nameId}
            name="fullName"
            type="text"
            className="form-input"
            required
            minLength={2}
            autoComplete="name"
            placeholder="e.g., Karthik Subramanian"
          />
          <span className="form-error">Please enter your full name (at least 2 characters).</span>
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor={emailId}>
            Email Address
          </label>
          <span className="form-hint">Format: applicant@example.com</span>
          <input
            id={emailId}
            name="email"
            type="email"
            className="form-input"
            required
            autoComplete="email"
            placeholder="you@example.com"
          />
          <span className="form-error">Please enter a valid email address.</span>
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor={phoneId}>
            Mobile Number
          </label>
          <span className="form-hint">10-digit Indian mobile number</span>
          <input
            id={phoneId}
            name="phone"
            type="tel"
            className="form-input"
            required
            pattern="[0-9+\-\s]{10,15}"
            autoComplete="tel"
            placeholder="+91 98765 43210"
          />
          <span className="form-error">Please enter a valid 10 to 15 digit phone number.</span>
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor={progId}>
            Programme / Department of Interest
          </label>
          <select id={progId} name="programme" className="form-select" required defaultValue="">
            <option value="" disabled>
              Select a programme
            </option>
            {DEPARTMENTS.flatMap((dept) =>
              dept.programmes.map((prog) => (
                <option key={prog} value={prog}>
                  {prog}
                </option>
              )),
            )}
          </select>
          <span className="form-error">Please select a programme of interest.</span>
        </div>

        <div className="form-field">
          <label className="form-label" htmlFor={msgId}>
            Message (Optional)
          </label>
          <textarea
            id={msgId}
            name="message"
            rows={3}
            className="form-textarea"
            placeholder="Share your TNEA query or campus visit request"
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Submit Enquiry
        </button>
      </form>
    </div>
  );
}
