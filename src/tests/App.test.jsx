import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';

describe('R.M.D. Engineering College Web App', () => {
  it('renders verified institutional details and hero CTAs on Home', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { level: 1, name: /R\.M\.D\. Engineering College/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Apply Now \(TNEA 1101\)/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Explore Programmes/i })).toBeInTheDocument();
    expect(screen.getByAltText(/R\.M\.D\. Engineering College Official Crest/i)).toBeInTheDocument();
  });

  it('opens the Departments mega menu and navigates to a department page', () => {
    render(<App />);
    const deptTrigger = screen.getByRole('button', { name: /Departments/i });
    fireEvent.click(deptTrigger);
    expect(deptTrigger).toHaveAttribute('aria-expanded', 'true');

    const megaMenu = screen.getByRole('region', { name: /Academic Departments/i });
    const eceBtn = within(megaMenu).getByRole('button', {
      name: /ECE — Electronics and Communication Engineering/i,
    });
    fireEvent.click(eceBtn);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /ECE — Electronics and Communication Engineering/i,
      }),
    ).toBeInTheDocument();
  });

  it('navigates to Admissions and renders the enquiry form', () => {
    render(<App />);
    const applyBtn = screen.getByRole('button', { name: /Apply Now \(TNEA 1101\)/i });
    fireEvent.click(applyBtn);

    expect(
      screen.getByRole('heading', { level: 1, name: /Admissions • TNEA Counselling Code 1101/i }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
  });

  it('toggles color scheme meta tag when ThemeToggle is clicked', () => {
    document.head.innerHTML = '<meta name="color-scheme" content="light dark" />';
    render(<App />);
    const toggleBtn = screen.getByRole('button', { name: /Switch to dark theme/i });
    fireEvent.click(toggleBtn);
    const meta = document.querySelector('meta[name="color-scheme"]');
    expect(meta?.getAttribute('content')).toBe('dark');
  });

  it('navigates to News, Downloads, and Gallery & Alumni pages from footer', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /News, Events & Notices/i }));
    expect(
      screen.getByRole('heading', { level: 1, name: /News, Events & Notices/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Downloads & Circulars/i }));
    expect(
      screen.getByRole('heading', { level: 1, name: /Downloads & Circulars/i }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Gallery & Alumni/i }));
    expect(
      screen.getByRole('heading', { level: 1, name: /Gallery & Alumni Network/i }),
    ).toBeInTheDocument();
  });
});
