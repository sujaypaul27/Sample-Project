import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { NoticeTicker } from './components/NoticeTicker';
import { SearchDialog } from './components/SearchDialog';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { AccreditationPage } from './pages/AccreditationPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { CampusPage } from './pages/CampusPage';
import { ContactPage } from './pages/ContactPage';
import { DepartmentPage } from './pages/DepartmentPage';
import { DownloadsPage } from './pages/DownloadsPage';
import { FacultyPage } from './pages/FacultyPage';
import { GalleryAlumniPage } from './pages/GalleryAlumniPage';
import { HomePage } from './pages/HomePage';
import { NewsEventsPage } from './pages/NewsEventsPage';
import { PlacementsPage } from './pages/PlacementsPage';
import { PrivacyPage } from './pages/PrivacyPage';

export function App() {
  const [activePage, setActivePage] = useState('home');
  const [departmentSlug, setDepartmentSlug] = useState('cse');
  const [searchOpen, setSearchOpen] = useState(false);

  const navigate = useCallback((pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openDepartment = useCallback((slug) => {
    setDepartmentSlug(slug);
    setActivePage('department');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const pageTitles = {
      home: 'R.M.D. Engineering College | Kavaraipettai, Tamil Nadu',
      about: 'About | R.M.D. Engineering College',
      accreditation: 'Accreditation & Rankings | R.M.D. Engineering College',
      department: `Department (${departmentSlug.toUpperCase()}) | R.M.D. Engineering College`,
      admissions: 'Admissions (TNEA 1101) | R.M.D. Engineering College',
      academics: 'Academics & Research | R.M.D. Engineering College',
      placements: 'Training & Placements | R.M.D. Engineering College',
      campus: 'Campus Life & Facilities | R.M.D. Engineering College',
      faculty: 'Faculty Directory | R.M.D. Engineering College',
      news: 'News, Events & Notices | R.M.D. Engineering College',
      downloads: 'Downloads & Circulars | R.M.D. Engineering College',
      gallery: 'Gallery & Alumni | R.M.D. Engineering College',
      contact: 'Contact & Directions | R.M.D. Engineering College',
      privacy: 'Privacy Policy | R.M.D. Engineering College',
    };
    document.title = pageTitles[activePage] ?? pageTitles.home;
  }, [activePage, departmentSlug]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <NoticeTicker onNavigate={navigate} />

      <Navbar
        activePage={activePage}
        onNavigate={navigate}
        onOpenDepartment={openDepartment}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main id="main-content" tabIndex={-1}>
        {activePage === 'home' && (
          <HomePage onNavigate={navigate} onOpenDepartment={openDepartment} />
        )}
        {activePage === 'about' && <AboutPage onNavigate={navigate} />}
        {activePage === 'accreditation' && <AccreditationPage onNavigate={navigate} />}
        {activePage === 'department' && (
          <DepartmentPage
            departmentSlug={departmentSlug}
            onSelectDepartment={setDepartmentSlug}
            onNavigate={navigate}
          />
        )}
        {activePage === 'admissions' && <AdmissionsPage />}
        {activePage === 'academics' && (
          <AcademicsPage onOpenDepartment={openDepartment} onNavigate={navigate} />
        )}
        {activePage === 'placements' && <PlacementsPage onNavigate={navigate} />}
        {activePage === 'campus' && <CampusPage onNavigate={navigate} />}
        {activePage === 'faculty' && <FacultyPage />}
        {activePage === 'news' && <NewsEventsPage onNavigate={navigate} />}
        {activePage === 'downloads' && <DownloadsPage onNavigate={navigate} />}
        {activePage === 'gallery' && <GalleryAlumniPage onNavigate={navigate} />}
        {activePage === 'contact' && <ContactPage />}
        {activePage === 'privacy' && <PrivacyPage />}
      </main>

      <Footer onNavigate={navigate} onOpenDepartment={openDepartment} />

      <SearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
        onOpenDepartment={openDepartment}
      />
    </>
  );
}

export default App;
