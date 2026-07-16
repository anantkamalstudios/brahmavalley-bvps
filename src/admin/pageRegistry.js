/**
 * The website's structure, mirrored for the admin sidebar. Each entry is one
 * editable website page. Entries with a `template` are rendered by the generic
 * EditPage at /admin/edit/:id; entries with a `route` link to a dedicated
 * screen. `group` controls the collapsible sidebar grouping.
 *
 *  template: 'desk' | 'gallery' | 'content' | 'people'
 *  heroKey:  hero section key for the page banner
 *  dataKey:  leadership key / event slug / page slug
 *  resource: backend resource for the 'people' template (board | staff)
 */
export const PAGES = [
  // ── Home ──────────────────────────────────────────────
  { id: 'home', group: 'Home', label: 'Home Page', route: '/admin/home', publicPath: '/' },

  // ── About Us (BPVS) ───────────────────────────────────
  { id: 'chairman-desk', group: 'About Us', label: "Chairman's Desk", template: 'desk', heroKey: 'chairmanDeskHero', dataKey: 'chairman', publicPath: '/chairman-desk' },
  { id: 'secretary-desk', group: 'About Us', label: "General Secretary's Desk", template: 'desk', heroKey: 'generalSecretaryHero', dataKey: 'secretary', publicPath: '/secretary-desk' },
  { id: 'vice-president-desk', group: 'About Us', label: "Vice President's Desk", template: 'desk', heroKey: 'vicePresidentHero', dataKey: 'vicePresident', publicPath: '/vice-president-desk' },
  { id: 'campus-director-desk', group: 'About Us', label: "Campus Director's Desk", template: 'desk', heroKey: 'campusDirectorHero', dataKey: 'campusDirector', publicPath: '/campus-director-desk' },
  { id: 'board-members', group: 'About Us', label: 'Board Members', template: 'people', resource: 'board', heroKey: 'boardMembersHero', publicPath: '/board-members' },
  { id: 'principal-desk', group: 'About Us', label: 'Principal Desk', template: 'desk', heroKey: 'principalDeskHero', dataKey: 'principal', publicPath: '/principal-desk' },
  { id: 'vision-mission', group: 'About Us', label: 'Vision & Mission', template: 'content', heroKey: 'missionHero', dataKey: 'vision-mission', publicPath: '/vision-mission' },
  { id: 'faculty', group: 'About Us', label: 'Faculty', template: 'people', resource: 'staff', heroKey: 'facultyHero', publicPath: '/faculty' },

  // ── Our Achievement ────────────────────────────────────
  { id: 'academics-achievements', group: 'Our Achievement', label: 'Academic Achievements', template: 'gallery', heroKey: 'academicAchievementHero', dataKey: 'academics-achievements', publicPath: '/academics-achievements' },
  { id: 'sports-achievements', group: 'Our Achievement', label: 'Sports Achievements', template: 'gallery', heroKey: 'sportsAchievementHero', dataKey: 'sports-achievements', publicPath: '/sports-achievements' },

  // ── Admissions ─────────────────────────────────────────
  { id: 'academic-calendar', group: 'Admissions', label: 'Academic Calendar', template: 'content', heroKey: 'academicCalendarHero', dataKey: 'academic-calendar', publicPath: '/admission/academic-calendar' },
  { id: 'eligibility', group: 'Admissions', label: 'Eligibility', template: 'content', heroKey: 'eligibilityHero', dataKey: 'eligibility', publicPath: '/admission/eligibility' },
  { id: 'fees-structure', group: 'Admissions', label: 'Fee Structure', template: 'content', heroKey: 'feesHero', dataKey: 'fees-structure', publicPath: '/admission/fees-structure' },
  { id: 'required-documents', group: 'Admissions', label: 'Required Documents', template: 'content', heroKey: 'requiredDocumentsHero', dataKey: 'required-documents', publicPath: '/admission/required-documents' },
  { id: 'admission-form', group: 'Admissions', label: 'Admission Form', route: '/admin/admission-form', publicPath: '/admission/admission-form' },

  // ── Celebration ────────────────────────────────────────
  { id: 'brahmutsav', group: 'Celebration', label: 'Brahmutsav', template: 'gallery', heroKey: 'brahmutsavHero', dataKey: 'brahmutsav', publicPath: '/brahmutsav' },
  { id: 'school-fun-fair', group: 'Celebration', label: 'School Fun Fair (Brahmajatra)', template: 'gallery', heroKey: 'schoolFunFairHero', dataKey: 'school-fun-fair', publicPath: '/school-fun-fair' },
  { id: 'rakshabandhan', group: 'Celebration', label: 'Rakshabandhan', template: 'gallery', heroKey: 'rakshabandhanHero', dataKey: 'rakshabandhan', publicPath: '/rakshabandhan' },
  { id: 'dahi-handi', group: 'Celebration', label: 'Dahi Handi', template: 'gallery', heroKey: 'dahiHandiHero', dataKey: 'dahi-handi', publicPath: '/dahi-handi' },
  { id: 'diwali', group: 'Celebration', label: 'Diwali', template: 'gallery', heroKey: 'diwaliHero', dataKey: 'diwali', publicPath: '/diwali' },
  { id: 'ashadhi-ekadashi', group: 'Celebration', label: 'Ashadhi Ekadashi', template: 'gallery', heroKey: 'ashadhiEkadashiHero', dataKey: 'ashadhi-ekadashi', publicPath: '/ashadhi-ekadashi' },
  { id: 'ganesh-utsav', group: 'Celebration', label: 'Ganesh Utsav', template: 'gallery', heroKey: 'ganeshUtsavHero', dataKey: 'ganesh-utsav', publicPath: '/ganesh-utsav' },
  { id: 'teachers-day', group: 'Celebration', label: "Teachers's Day", template: 'gallery', heroKey: 'teachersDayHero', dataKey: 'teachers-day', publicPath: '/teachers-day' },
  { id: 'shiv-jayanti', group: 'Celebration', label: 'Shiv Jayanti', template: 'gallery', heroKey: 'shivJayantiHero', dataKey: 'shiv-jayanti', publicPath: '/shiv-jayanti' },
  { id: 'guru-pournima', group: 'Celebration', label: 'Guru Pournima', template: 'gallery', heroKey: 'guruPournimaHero', dataKey: 'guru-pournima', publicPath: '/guru-pournima' },
  { id: 'independence-day', group: 'Celebration', label: 'Independence Day', template: 'gallery', heroKey: 'independenceDayHero', dataKey: 'independence-day', publicPath: '/independence-day' },

  // ── Activities ─────────────────────────────────────────
  { id: 'ganesh-idol-making-activity', group: 'Activities', label: 'Ganesh Idol Making Activity', template: 'gallery', heroKey: 'ganeshIdolMakingHero', dataKey: 'ganesh-idol-making-activity', publicPath: '/ganesh-idol-making-activity' },
  { id: 'aakash-kandil-making', group: 'Activities', label: 'Aakash Kandil Making', template: 'gallery', heroKey: 'aakashKandilMakingHero', dataKey: 'aakash-kandil-making', publicPath: '/aakash-kandil-making' },
  { id: 'rakhi-making', group: 'Activities', label: 'Rakhi Making', template: 'gallery', heroKey: 'rakhiMakingHero', dataKey: 'rakhi-making', publicPath: '/rakhi-making' },
  { id: 'killa-making', group: 'Activities', label: 'Killa Making', template: 'gallery', heroKey: 'killaMakingHero', dataKey: 'killa-making', publicPath: '/killa-making' },
  { id: 'sport-events', group: 'Activities', label: 'Sport Events', template: 'gallery', heroKey: 'sportEventsHero', dataKey: 'sport-events', publicPath: '/sport-events' },
  { id: 'educational-trips', group: 'Activities', label: 'Educational Trips', template: 'gallery', heroKey: 'educationalTripsHero', dataKey: 'educational-trips', publicPath: '/educational-trips' },

  // ── Facilities ─────────────────────────────────────────
  { id: 'food', group: 'Facilities', label: 'Food', template: 'content', heroKey: 'foodHero', dataKey: 'food', publicPath: '/food' },
  { id: 'hostel', group: 'Facilities', label: 'Hostel', template: 'content', heroKey: 'hostelHero', dataKey: 'hostel', publicPath: '/hostel' },
  { id: 'medical', group: 'Facilities', label: 'Medical', template: 'content', heroKey: 'medicalHero', dataKey: 'medical', publicPath: '/medical' },
  { id: 'sports', group: 'Facilities', label: 'Sports', template: 'content', heroKey: 'sportsHero', dataKey: 'sports', publicPath: '/sports' },

  // ── Contact ────────────────────────────────────────────
  { id: 'contact', group: 'Contact', label: 'Contact Page', route: '/admin/contact-page', publicPath: '/contact' },
];

export const pageById = (id) => PAGES.find((p) => p.id === id);

/** Admin link for a registry entry. */
export const linkFor = (p) => p.route || `/admin/edit/${p.id}`;

/** Ordered list of groups, preserving first-seen order. */
export const GROUP_ORDER = [...new Set(PAGES.map((p) => p.group))];
