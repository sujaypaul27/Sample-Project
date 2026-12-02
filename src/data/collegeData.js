export const COLLEGE_INFO = {
  name: 'R.M.D. Engineering College',
  status: 'Autonomous Institution',
  established: 2001,
  group: 'RMK Group of Institutions',
  chairman: 'Thiru Ravilla S. Munirathinam',
  viceChairman: 'Thiru Ravilla M. Kishore',
  principal: 'Dr. N. Anbuchezhian, B.E., M.S., M.B.A., M.E., Ph.D.',
  affiliation: 'Anna University, Chennai',
  approval: 'AICTE, New Delhi',
  naac: 'NAAC Accredited (B++ Grade, CGPA 2.82)',
  nba: 'NBA Accredited Eligible UG Programmes (CSE, ECE, IT)',
  nirf2025: 'NIRF 2025 Engineering Rank Band: 201–300',
  tneaCode: '1101',
  address:
    'R.S.M. Nagar, Kavaraipettai, Gummidipoondi Taluk, Tiruvallur District, Tamil Nadu - 601 206',
  locationNote:
    'Approximately 35 km from Chennai along the Chennai–Vijayawada Highway (NH5) and about 1 km from Kavaraipettai Railway Station.',
  phone: '+91 44 6791 9191',
  email: 'principal@rmd.ac.in',
  website: 'https://rmd.ac.in',
};

export const ACCREDITATION_BADGES = [
  { label: 'Autonomous Institution', detail: 'Affiliated to Anna University, Chennai' },
  { label: 'AICTE Approved', detail: 'Approved by AICTE, New Delhi' },
  { label: 'NAAC B++', detail: 'CGPA 2.82 Institutional Accreditation' },
  { label: 'NBA Accredited', detail: 'Eligible UG Programmes (CSE, ECE, IT)' },
  { label: 'NIRF 2025', detail: 'Engineering Rank Band 201–300' },
  { label: 'TNEA Code: 1101', detail: 'Single Window Counselling Admissions' },
];

export const NOTICES = [
  {
    id: 'nirf-2025',
    category: 'RANKING',
    text: 'R.M.D. Engineering College placed in the 201–300 Rank Band in NIRF 2025 (Engineering).',
    target: 'accreditation',
  },
  {
    id: 'tnea-1101',
    category: 'ADMISSIONS',
    text: 'UG Admissions through TNEA Counselling — Institution Code: 1101.',
    target: 'admissions',
  },
  {
    id: 'naac-b-plus-plus',
    category: 'ACCREDITATION',
    text: 'NAAC Accredited Autonomous Institution (B++ Grade, CGPA 2.82) | NBA Accredited UG Programmes.',
    target: 'accreditation',
  },
];

export const DEPARTMENTS = [
  {
    slug: 'cse',
    code: 'CSE',
    name: 'Computer Science and Engineering',
    level: 'UG, PG & Ph.D.',
    programmes: [
      'B.E. Computer Science and Engineering',
      'M.E. Computer Science and Engineering',
      'Ph.D. Computer Science and Engineering',
    ],
    nbaAccredited: true,
    established: 2001,
    overview:
      'The Department of Computer Science and Engineering offers undergraduate, postgraduate, and doctoral programmes designed around computing fundamentals, systems engineering, and software architecture.',
    facilities: [
      'Wi-Fi enabled computing laboratories',
      'Centralized computer centres with licensed software stacks',
      'Dedicated research workspace for M.E. and Ph.D. scholars',
    ],
  },
  {
    slug: 'ece',
    code: 'ECE',
    name: 'Electronics and Communication Engineering',
    level: 'UG',
    programmes: ['B.E. Electronics and Communication Engineering'],
    nbaAccredited: true,
    established: 2001,
    overview:
      'The Department of Electronics and Communication Engineering builds strong analytical and hardware design capabilities across embedded systems, signal processing, and communication networks.',
    facilities: [
      'Dedicated electronics and communication laboratories',
      'Simulation and hardware prototyping benches',
    ],
  },
  {
    slug: 'aiml',
    code: 'AI & ML',
    name: 'Artificial Intelligence and Machine Learning',
    level: 'UG',
    programmes: ['B.Tech. Artificial Intelligence and Machine Learning'],
    nbaAccredited: false,
    established: 2020,
    overview:
      'The B.Tech. Artificial Intelligence and Machine Learning programme prepares engineers in machine learning foundations, statistical modelling, and applied intelligent systems.',
    facilities: [
      'High-speed campus Wi-Fi and computing labs',
      'Project workspaces for applied AI systems',
    ],
  },
  {
    slug: 'csbs',
    code: 'CSBS',
    name: 'Computer Science and Business Systems',
    level: 'UG',
    programmes: ['B.Tech. Computer Science and Business Systems'],
    nbaAccredited: false,
    established: 2020,
    overview:
      'The B.Tech. Computer Science and Business Systems programme combines core computer science engineering with quantitative management and enterprise business systems.',
    facilities: [
      'Computing laboratories and analytics workstations',
      'Automated digital library access',
    ],
  },
  {
    slug: 'it',
    code: 'IT',
    name: 'Information Technology',
    level: 'UG',
    programmes: ['B.Tech. Information Technology'],
    nbaAccredited: true,
    established: 2001,
    overview:
      'The Department of Information Technology delivers an NBA-accredited undergraduate curriculum focused on enterprise software, networking, cloud computing, and information security.',
    facilities: [
      'Networking and software engineering laboratories',
      'Centralized computer centre access',
    ],
  },
  {
    slug: 'mba',
    code: 'MBA',
    name: 'Master of Business Administration',
    level: 'PG',
    programmes: ['Master of Business Administration (MBA)'],
    nbaAccredited: false,
    established: null,
    overview:
      'The postgraduate MBA programme develops managerial competence, analytical decision-making, and organizational leadership for technology and enterprise sectors.',
    facilities: [
      'Seminar halls and automated library resources',
      'Wi-Fi enabled campus learning spaces',
    ],
  },
  {
    slug: 'sh',
    code: 'S&H',
    name: 'Science and Humanities & Research',
    level: 'Foundation & Ph.D.',
    programmes: ['First-Year Engineering Foundation', 'Ph.D. Mathematics'],
    nbaAccredited: false,
    established: 2001,
    overview:
      'Supports all first-year engineering students in Mathematics, Physics, Chemistry, and English, and hosts recognized doctoral research in Mathematics.',
    facilities: [
      'Physics and Chemistry laboratories',
      'Automated library and research periodicals',
    ],
  },
];

export const CAMPUS_FACILITIES = [
  {
    title: 'Wi-Fi Enabled Campus',
    description:
      'High-speed wireless connectivity across academic blocks, laboratories, and common learning zones.',
  },
  {
    title: 'Automated Library',
    description:
      'Centralized automated library housing engineering textbooks, reference volumes, and digital academic resources.',
  },
  {
    title: 'Laboratories & Computer Centres',
    description:
      'Department-specific engineering laboratories and modern computer centres supporting curriculum and research.',
  },
  {
    title: 'Hostels & Canteens',
    description:
      'Separate residential hostel facilities and hygienic campus canteens supporting outstation and day scholars.',
  },
  {
    title: 'Gymnasium & Indoor Games',
    description:
      'Dedicated fitness gymnasium and indoor recreation spaces for holistic student well-being.',
  },
  {
    title: 'Playgrounds & Athletics',
    description:
      'Expansive outdoor playgrounds supporting collegiate sports, physical education, and annual athletic events.',
  },
];

export const FACULTY_DIRECTORY = [
  {
    id: 'principal-anbuchezhian',
    name: 'Dr. N. Anbuchezhian',
    designation: 'Principal & IQAC Chairman',
    qualification: 'B.E., M.S., M.B.A., M.E., Ph.D.',
    department: 'CSE',
    email: 'principal@rmd.ac.in',
  },
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'accreditation', label: 'Accreditation' },
  { id: 'academics', label: 'Academics' },
  { id: 'placements', label: 'Placements' },
  { id: 'campus', label: 'Campus Life' },
  { id: 'contact', label: 'Contact' },
];
