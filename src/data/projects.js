import waterBillingImg from '../assets/project-water-billing.png';

export const projects = [
  {
    id: 'ambagiorgis-water-billing',
    featured: true,
    category: 'Full-Stack Platform',
    title: 'Ambagiorgis Town Smart Water Billing & Management System',
    description:
      'A digital water billing and management platform designed to improve customer management, meter reading, billing, payment tracking, and administrative operations.',
    problemSolved:
      'Replaces error-prone manual paper ledgers and slow billing cycles with a centralized, auditable digital workflow for municipal water utilities.',
    features: [
      'Customer account & meter registry management',
      'Automated tiered tariff calculation & invoice generation',
      'Payment tracking, arrears monitoring, and audit logs',
      'Role-based administrative dashboard with Redis-backed caching',
    ],
    technologies: ['React', 'Django', 'PostgreSQL', 'Docker', 'Redis'],
    image: waterBillingImg,
    githubUrl: 'https://github.com/lidetugebeye1212-dotcom/AMBAGIORGIS-TOWN-SMART-WATER-BILLING-AND-MANAGEMENT-SYSTEM',
    liveUrl: null,
  },
  {
    id: 'dmu-one-card',
    featured: true,
    category: 'Android Mobile App & Backend API',
    title: 'DMU One Card — Mobile Meal Scanner System',
    description:
      'A university meal-card solution with an Android scanner application connected to a Django REST backend. Staff scan student ID cards to verify meal eligibility and record cafeteria transactions.',
    problemSolved:
      'Digitizes cafeteria meal distribution by validating student cards in real time, checking meal schedules, preventing duplicate meal claims, and keeping reliable transaction records.',
    features: [
      'Android mobile scanner for student ID card scanning',
      'Django REST API for secure student and card verification',
      'Meal-session and eligibility validation by the backend',
      'Duplicate meal-claim prevention and transaction history',
    ],
    technologies: ['Android', 'Kotlin', 'Django', 'Django REST Framework', 'Python', 'PostgreSQL'],
    image: null,
    githubUrl: 'https://github.com/lidetugebeye1212-dotcom/DMU-onecard-system',
    liveUrl: null,
  },
  {
    id: 'fasil-castle',
    featured: true,
    category: 'Tourism & Ticketing',
    title: 'Fasil Castle Ticket Booking Application',
    description:
      'A full-stack ticket-booking application for visitors to Fasil Ghebbi, a UNESCO World Heritage site in Gondar.',
    problemSolved:
      'Connects the visitor booking journey with staff ticket verification in one reliable application.',
    features: [
      'Visitor ticket booking and schedule selection',
      'Django REST API for booking and validation',
      'Staff-oriented ticket check-in workflow',
      'Responsive React user interface',
    ],
    technologies: ['React', 'Django REST Framework', 'PostgreSQL', 'JavaScript'],
    image: null,
    githubUrl: 'https://github.com/lidetugebeye1212-dotcom/fasil-castle',
    liveUrl: null,
  },
  {
    id: 'hotel-management',
    featured: true,
    category: 'Enterprise Web Application',
    title: 'Hotel Management System',
    description:
      'A full-stack hotel operations system built with Java JSP and Servlets using MVC architecture.',
    problemSolved:
      'Centralizes room inventory, reservations, guests, payments, and administrative reporting.',
    features: [
      'Room booking and availability management',
      'Guest check-in, check-out, and billing',
      'Payment tracking and revenue reporting',
      'MVC separation for maintainable server-side logic',
    ],
    technologies: ['Java', 'JSP', 'Servlets', 'PostgreSQL', 'MVC'],
    image: null,
    githubUrl: 'https://github.com/lidetugebeye1212-dotcom/HotelManagementSystem',
    liveUrl: null,
  },
  {
    id: 'advanced-e-book',
    featured: false,
    category: 'Digital Content Platform',
    title: 'Advanced E-Book System',
    description:
      'A structured digital-book platform for managing and delivering electronic reading content.',
    problemSolved:
      'Provides a centralized, organized environment for e-book content and digital catalog operations.',
    features: [
      'Digital catalog and content management',
      'Searchable book records',
      'User-oriented reading experience',
      'Structured backend data model',
    ],
    technologies: ['Web Development', 'Database', 'Full-Stack'],
    image: null,
    githubUrl: 'https://github.com/lidetugebeye1212-dotcom/Advanced-E-book-System',
    liveUrl: null,
  },
  {
    id: 'payroll',
    featured: false,
    category: 'Business & Payroll',
    title: 'Payroll Management Project',
    description:
      'A web-based payroll project for organizing employee compensation and payroll workflows.',
    problemSolved:
      'Reduces repetitive payroll administration through centralized employee and compensation records.',
    features: [
      'Employee record management',
      'Payroll data organization',
      'Web-based administrative interface',
      'Structured compensation reporting',
    ],
    technologies: ['PHP', 'JavaScript', 'CSS', 'Web Database'],
    image: null,
    githubUrl: 'https://github.com/lidetugebeye1212-dotcom/payrollproject',
    liveUrl: null,
  },
  {
    id: 'ai-job-recommendation',
    featured: false,
    category: 'AI & Machine Learning',
    title: 'AI-Powered Job Recommendation & Applicant Matching',
    description:
      'An AI-enabled platform that analyzes resumes and matches job seekers with relevant opportunities.',
    problemSolved:
      'Improves candidate discovery by extracting skills, scoring compatibility, and identifying skill gaps.',
    features: [
      'Automated resume skill extraction',
      'Job compatibility scoring',
      'Personalized opportunity recommendations',
      'Skill-gap analysis for job seekers',
    ],
    technologies: ['Python', 'FastAPI', 'React', 'NLP', 'Scikit-learn'],
    image: null,
    githubUrl: null,
    liveUrl: null,
  },
];
