export interface ProductPricing {
  monthly: number;
  yearly: number; // Discounted per year
  oneTime: number; // Perpetual license
  currency: string;
}

export interface ProductFeature {
  title: string;
  description: string;
  iconName: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: 'HR & Ops' | 'Sales & Marketing' | 'Education' | 'Vertical SaaS' | 'E-Commerce';
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  badge?: string;
  pricing: ProductPricing;
  targetAudience: string[];
  keyFeatures: ProductFeature[];
  screenshots: { url: string; caption: string }[];
  highlights: string[];
  techStack: string[];
  demoUrl?: string;
  seoTitle: string;
  seoDescription: string;
}

export interface ServiceTier {
  name: 'Basic' | 'Standard' | 'Premium';
  price: number;
  period: string;
  description: string;
  deliverables: string[];
  deliveryTime: string;
  isPopular?: boolean;
}

export interface ServiceProcess {
  step: number;
  title: string;
  description: string;
}

export interface Service {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  badge: string;
  tiers: ServiceTier[];
  processSteps: ServiceProcess[];
  techStack: string[];
  deliverablesSummary: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
  productOrService: string;
}

export const COMPANY_INFO = {
  name: 'NextGen Software Solutions',
  tagline: 'Enterprise Ready "Next" Product Suite & Custom Software Engineering',
  phone: '+91 98765 43210',
  whatsappNumber: '919876543210',
  email: 'sales@nextgensoftware.com',
  address: 'Tech Innovation Hub, Cyber Park, Tower B, Bangalore & Mumbai, India',
  stats: [
    { label: 'Products Deployed', value: 11, suffix: '+' },
    { label: 'Happy Clients', value: 450, suffix: '+' },
    { label: 'Custom Projects Delivered', value: 120, suffix: '+' },
    { label: 'Uptime SLA', value: 99.9, suffix: '%' },
  ]
};

export const PRODUCTS_DATA: Product[] = [
  {
    id: 'next-lead',
    name: 'NextLead',
    slug: 'next-lead',
    category: 'Sales & Marketing',
    tagline: 'Automated CRM & Lead Pipeline Manager for High-Velocity Sales Teams',
    shortDescription: 'Track leads, automate WhatsApp follow-ups, and convert prospective clients seamlessly with full pipeline analytics.',
    fullDescription: 'NextLead is a complete sales enablement and CRM platform designed to capture leads from Meta Ads, Website Forms, and WhatsApp, automatically routing them to sales agents and triggering auto-reminders.',
    icon: 'TrendingUp',
    badge: 'Best Seller',
    pricing: {
      monthly: 1499,
      yearly: 14990,
      oneTime: 49999,
      currency: '₹'
    },
    targetAudience: ['Real Estate Agencies', 'Education Consultants', 'B2B Sales Teams', 'Financial Advisors'],
    keyFeatures: [
      { title: 'WhatsApp Auto-Responder', description: 'Instantly send personalized welcome brochures and links when a lead submits a query.', iconName: 'MessageSquare' },
      { title: 'Visual Kanban Pipeline', description: 'Drag-and-drop deal stages from New Lead to Qualified, Demo Scheduled, and Closed Deal.', iconName: 'Layout' },
      { title: 'Call & Follow-up Logs', description: 'Set daily reminders for sales representatives so no lead gets cold or lost.', iconName: 'PhoneCall' },
      { title: 'Team Performance Metrics', description: 'Monitor response time, call count, and conversion rates across your entire sales team.', iconName: 'BarChart2' }
    ],
    screenshots: [
      { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80', caption: 'Interactive Lead Kanban Board' },
      { url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80', caption: 'WhatsApp Automated Broadcast Center' },
      { url: 'https://images.unsplash.com/photo-1542744094-3a31b272c490?auto=format&fit=crop&w=1200&q=80', caption: 'Real-time Sales Conversion Dashboard' }
    ],
    highlights: ['Includes 1-Click WhatsApp Direct Integration', 'Supports Unlimited Team Members', 'Automated Lead Scoring Engine'],
    techStack: ['React', 'Node.js', 'Firestore', 'WhatsApp Cloud API'],
    seoTitle: 'NextLead CRM - Boost Sales & Automated Lead Tracking',
    seoDescription: 'Transform your sales pipeline with NextLead CRM. Capture, manage, and convert leads via automated WhatsApp follow-ups.'
  },
  {
    id: 'next-hrms',
    name: 'NextHRMS',
    slug: 'next-hrms',
    category: 'HR & Ops',
    tagline: 'Complete All-in-One Human Resource Management System',
    shortDescription: 'Manage employee attendance, payroll generation, leave requests, performance reviews, and onboarding hassle-free.',
    fullDescription: 'NextHRMS modernizes human resource management with automated attendance tracking (geo-fenced mobile check-in & biometric sync), customizable leave policies, automated salary slip generation, and tax declarations.',
    icon: 'Users',
    badge: 'Popular',
    pricing: {
      monthly: 1999,
      yearly: 19990,
      oneTime: 59999,
      currency: '₹'
    },
    targetAudience: ['Growing Companies (10-500 employees)', 'IT Agencies', 'Manufacturing Units', 'Corporate Offices'],
    keyFeatures: [
      { title: 'Geo-Fenced Mobile Attendance', description: 'Employees punch in/out with selfie & location verification on mobile app.', iconName: 'MapPin' },
      { title: 'Automated 1-Click Payroll', description: 'Calculates deductions, allowances, PF, ESIC, and exports bank payout files.', iconName: 'CreditCard' },
      { title: 'Leave & Holiday Workflows', description: 'Multi-level approval engine with custom annual and casual leave buckets.', iconName: 'Calendar' },
      { title: 'Digital Employee Records', description: 'Store identity docs, offer letters, asset logs, and NDA agreements securely.', iconName: 'ShieldCheck' }
    ],
    screenshots: [
      { url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80', caption: 'Employee Overview & Organization Hierarchy' },
      { url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80', caption: '1-Click Payroll & Payslip Generator' }
    ],
    highlights: ['Biometric Device Integration Included', 'Employee Self-Service Portal', 'Compliant with Statutory Standards'],
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    seoTitle: 'NextHRMS - Modern HR Management & Payroll Software',
    seoDescription: 'Streamline employee onboarding, mobile attendance check-ins, and automated payroll with NextHRMS.'
  },
  {
    id: 'next-reach',
    name: 'NextReach',
    slug: 'next-reach',
    category: 'Sales & Marketing',
    tagline: 'Multi-Channel WhatsApp & Email Marketing Automation Suite',
    shortDescription: 'Broadcasting engine to send rich campaigns, promotional templates, and transactional alerts to thousands of leads instantly.',
    fullDescription: 'NextReach turns outreach into revenue. Bulk send personalized messages with buttons, images, and quick replies over Official WhatsApp API and verified SMTP email servers without account ban risks.',
    icon: 'Send',
    badge: 'New Release',
    pricing: {
      monthly: 1299,
      yearly: 12990,
      oneTime: 39999,
      currency: '₹'
    },
    targetAudience: ['E-Commerce Stores', 'Event Organizers', 'Retail Chains', 'Digital Agencies'],
    keyFeatures: [
      { title: 'Official Meta WhatsApp API', description: 'Green badge verified API with interactive call-to-action buttons.', iconName: 'CheckCircle' },
      { title: 'Smart Contact Segmentation', description: 'Group subscribers by purchasing behavior, location, and campaign tags.', iconName: 'Filter' },
      { title: 'Automated Drip Sequences', description: 'Schedule multi-day follow-up messaging sequences for lead nurturing.', iconName: 'Clock' },
      { title: 'Click-Through Analytics', description: 'Track delivered, read, clicked, and unsubscribed rates in real time.', iconName: 'PieChart' }
    ],
    screenshots: [
      { url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80', caption: 'Campaign Builder & WhatsApp Template Editor' }
    ],
    highlights: ['98% Message Open Rate', 'Includes Meta API Setup Guide', 'A/B Testing Campaign Tool'],
    techStack: ['React', 'Python', 'Redis', 'WhatsApp API'],
    seoTitle: 'NextReach - Automated WhatsApp & Email Broadcast Suite',
    seoDescription: 'Scale your customer outreach with official WhatsApp Cloud API broadcasting and intelligent drip automation.'
  },
  {
    id: 'next-academy',
    name: 'NextAcademy',
    slug: 'next-academy',
    category: 'Education',
    tagline: 'Complete School, College & Coaching Institute ERP',
    shortDescription: 'Manage student admissions, fee collections, exam marks, timetables, and parent notification portals effortlessly.',
    fullDescription: 'NextAcademy digitizes educational institutions. From online fee collection with auto-receipt generation to student report cards, staff payroll, and bus tracking, it covers every administrative workflow.',
    icon: 'GraduationCap',
    badge: 'Top Rated',
    pricing: {
      monthly: 2499,
      yearly: 24990,
      oneTime: 79999,
      currency: '₹'
    },
    targetAudience: ['Schools & Colleges', 'Coaching Institutes', 'Vocational Training Centers', 'Tutoring Hubs'],
    keyFeatures: [
      { title: 'Online Fee Gateway Integration', description: 'Parents pay fees via UPI/Card and instantly download GST-compliant receipts.', iconName: 'DollarSign' },
      { title: 'Parent Mobile Portal', description: 'Real-time homework, attendance, exam dates, and notice announcements.', iconName: 'Smartphone' },
      { title: 'Exam & Result Generator', description: 'Automated grade calculations, report card generation, and rank lists.', iconName: 'FileText' },
      { title: 'Library & Inventory Module', description: 'Track book issues, returns, fines, and lab asset registers.', iconName: 'BookOpen' }
    ],
    screenshots: [
      { url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80', caption: 'Student Administration Portal' }
    ],
    highlights: ['Includes Parent & Student Android App', 'WhatsApp Fee Due Reminders', 'Multi-Branch Campus Support'],
    techStack: ['React', 'Node.js', 'MySQL', 'Firebase'],
    seoTitle: 'NextAcademy - School & College ERP Management System',
    seoDescription: 'Empower your educational institute with student admission tracking, fee payment processing, and parent communication.'
  },
  {
    id: 'next-carrent',
    name: 'NextCarRent',
    slug: 'next-carrent',
    category: 'Vertical SaaS',
    tagline: 'Fleet & Car Rental Management System with Booking Engine',
    shortDescription: 'Streamline vehicle fleet availability, customer bookings, rental agreements, GPS tracking, and automated billing.',
    fullDescription: 'NextCarRent gives car rental businesses an online storefront for instant customer bookings alongside a back-office fleet management system to track maintenance, insurance renewals, driver assignment, and fuel costs.',
    icon: 'Car',
    pricing: {
      monthly: 1799,
      yearly: 17990,
      oneTime: 54999,
      currency: '₹'
    },
    targetAudience: ['Self-Drive Car Rental Companies', 'Chauffeur Fleet Operators', 'Taxi Services', 'Luxury Car Rentals'],
    keyFeatures: [
      { title: 'Online Vehicle Booking Portal', description: 'Customers pick dates, view available cars, select add-ons, and pay deposit.', iconName: 'Calendar' },
      { title: 'Digital Agreement & Identity Verification', description: 'Collect driving license, Aadhaar/Passport photo, and digital signature.', iconName: 'FileCheck' },
      { title: 'Vehicle Odometer & Damage Log', description: 'Record pre-trip and post-trip car inspection photos to prevent disputes.', iconName: 'Camera' },
      { title: 'Fleet Maintenance Alert Engine', description: 'Automatic reminders for oil changes, insurance renewal, and permit expiry.', iconName: 'AlertCircle' }
    ],
    screenshots: [
      { url: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80', caption: 'Fleet Maintenance & Live Status Dashboard' }
    ],
    highlights: ['Supports Self-Drive & Chauffeur Pricing', 'Integrated Digital Rental Contract', 'WhatsApp Booking Confirmation'],
    techStack: ['React', 'Tailwind', 'Express', 'MongoDB'],
    seoTitle: 'NextCarRent - Car Rental & Fleet Management Platform',
    seoDescription: 'Manage your car rental business online with vehicle scheduling, digital contracts, and automated invoicing.'
  },
  {
    id: 'next-property',
    name: 'NextProperty',
    slug: 'next-property',
    category: 'Vertical SaaS',
    tagline: 'Real Estate Property Portal & Lead Management Suite',
    shortDescription: 'Showcase property listings with virtual tours, capture buyer inquiries, and manage broker agent commissions.',
    fullDescription: 'NextProperty enables real estate developers and agencies to host listing websites, manage inventory availability, track property site visits, and coordinate agent deals in one central workspace.',
    icon: 'Home',
    pricing: {
      monthly: 1999,
      yearly: 19990,
      oneTime: 59999,
      currency: '₹'
    },
    targetAudience: ['Real Estate Builders', 'Property Brokers', 'Rental Management Agencies', 'Commercial Developers'],
    keyFeatures: [
      { title: 'Interactive Property Catalog', description: 'High-res gallery, 360 virtual tours, floor plans, and amenities checklist.', iconName: 'Image' },
      { title: 'Site Visit Scheduler', description: 'Allow prospective buyers to pick available time slots for site visits.', iconName: 'Calendar' },
      { title: 'Broker & Agent Portal', description: 'Track commission splits, assigned leads, and project brochure downloads.', iconName: 'Briefcase' },
      { title: 'Automated WhatsApp Inquiry Dispatch', description: 'Send instant property PDF brochures directly to lead WhatsApp numbers.', iconName: 'Send' }
    ],
    screenshots: [
      { url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80', caption: 'Property Portfolio Showcase & Lead Tracker' }
    ],
    highlights: ['Includes Dynamic PDF Floorplan Generator', 'Geo-mapped Property Filter', 'Lead Geo-routing'],
    techStack: ['React', 'Vite', 'Node.js', 'PostgreSQL'],
    seoTitle: 'NextProperty - Real Estate Listing & CRM Software',
    seoDescription: 'Sell and rent properties faster with high-converting landing pages, site visit scheduling, and WhatsApp brochure delivery.'
  },
  {
    id: 'next-salon',
    name: 'NextSalon',
    slug: 'next-salon',
    category: 'Vertical SaaS',
    tagline: 'Salon, Spa & Wellness Appointment & POS Billing Software',
    shortDescription: 'Manage client appointments, staff stylist rosters, service packages, inventory stock, and automated SMS reminders.',
    fullDescription: 'NextSalon simplifies salon and spa operations. Allow clients to book hair, skin, and spa treatments online while staff handle POS billing, membership packages, and inventory tracking behind the desk.',
    icon: 'Scissors',
    pricing: {
      monthly: 1199,
      yearly: 11990,
      oneTime: 34999,
      currency: '₹'
    },
    targetAudience: ['Hair Salons', 'Day Spas', 'Beauty Clinics', 'Barbershops', 'Nail Studios'],
    keyFeatures: [
      { title: '24/7 Online Booking Widget', description: 'Embed on Instagram or website for customers to pick preferred stylist & slot.', iconName: 'Clock' },
      { title: 'Fast Touchscreen POS Billing', description: 'GST invoices, discount coupons, gift cards, and split-payment handling.', iconName: 'Receipt' },
      { title: 'Stylist Roster & Commission', description: 'Calculate stylist service revenue splits and daily commission reports.', iconName: 'UserCheck' },
      { title: 'Customer Membership & Loyalty', description: 'Track package balances, prepaid wallet credits, and birthday offers.', iconName: 'Award' }
    ],
    screenshots: [
      { url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80', caption: 'Salon Appointment Grid & POS Invoice Window' }
    ],
    highlights: ['WhatsApp Appointment Reminders (Zero No-shows)', 'Product Inventory Reorder Alerts', 'Multi-chair Management'],
    techStack: ['React', 'Tailwind', 'Firebase'],
    seoTitle: 'NextSalon - Salon & Spa Appointment Booking & POS',
    seoDescription: 'Grow your salon revenue with online booking, fast POS billing, and automated client retention tools.'
  },
  {
    id: 'next-tour',
    name: 'NextTour',
    slug: 'next-tour',
    category: 'Vertical SaaS',
    tagline: 'Travel Agency Package Booking & Itinerary Management Tool',
    shortDescription: 'Create interactive tour itineraries, issue booking confirmations, manage hotel/cab vouchers, and process payments.',
    fullDescription: 'NextTour is built for travel agencies and tour operators. Build stylish PDF itineraries with day-wise schedules, accept online deposits, and keep track of supplier payments.',
    icon: 'Compass',
    pricing: {
      monthly: 1599,
      yearly: 15990,
      oneTime: 47999,
      currency: '₹'
    },
    targetAudience: ['Travel Agencies', 'Tour Operators', 'Trek & Adventure Guides', 'Destination Management Companies'],
    keyFeatures: [
      { title: 'Day-wise Visual Itinerary Builder', description: 'Drag-and-drop photos, hotel details, flight info, and inclusions/exclusions.', iconName: 'Map' },
      { title: 'Voucher & Invoice Generator', description: 'Produce branded passenger vouchers, payment receipts, and travel passes.', iconName: 'FileText' },
      { title: 'Custom Travel Package Quotes', description: 'Quickly adjust pricing options for custom individual or group travel requests.', iconName: 'DollarSign' },
      { title: 'Supplier Payment Ledger', description: 'Track advance deposits paid to hotel partners, cab drivers, and guides.', iconName: 'Layers' }
    ],
    screenshots: [
      { url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80', caption: 'Interactive Tour Itinerary & Quotation Builder' }
    ],
    highlights: ['Instant WhatsApp PDF Quotation Sender', 'Multi-currency Currency Converter', 'Group Departure Management'],
    techStack: ['React', 'Node.js', 'PostgreSQL'],
    seoTitle: 'NextTour - Travel Agency Software & Itinerary Builder',
    seoDescription: 'Create beautiful travel itineraries, automate customer vouchers, and manage booking payments with NextTour.'
  },
  {
    id: 'next-job',
    name: 'NextJob',
    slug: 'next-job',
    category: 'Sales & Marketing',
    tagline: 'Recruitment Agency Portal & Applicant Tracking System (ATS)',
    shortDescription: 'Post job vacancies, parse resume CVs automatically, schedule interviews, and manage candidate pipelines.',
    fullDescription: 'NextJob empowers HR agencies and recruitment firms. Maintain a searchable talent bank, match candidate skillsets with open client job roles, and track interview feedback.',
    icon: 'Briefcase',
    pricing: {
      monthly: 1899,
      yearly: 18990,
      oneTime: 56999,
      currency: '₹'
    },
    targetAudience: ['Staffing & Placement Agencies', 'Corporate Recruiters', 'Executive Search Consultants'],
    keyFeatures: [
      { title: 'AI Resume Parser', description: 'Extract candidate name, contact, experience, skills, and education from PDF/Word.', iconName: 'FileSearch' },
      { title: 'Job Board Portal Page', description: 'Branded career portal where candidates can search and apply directly.', iconName: 'Globe' },
      { title: 'Interview Pipeline Tracker', description: 'Move candidates across Screening, Technical Round, HR Round, and Offer Sent.', iconName: 'Users' },
      { title: 'Automated Email & WhatsApp Alerts', description: 'Notify candidates about interview schedules and status updates.', iconName: 'Bell' }
    ],
    screenshots: [
      { url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80', caption: 'Applicant Tracking Kanban & Candidate Profiler' }
    ],
    highlights: ['Bulk Resume Upload & Indexing', 'Client Submission Feedback Forms', 'Integration with LinkedIn'],
    techStack: ['React', 'Python', 'Elasticsearch'],
    seoTitle: 'NextJob - Recruitment Portal & Applicant Tracking System',
    seoDescription: 'Accelerate hiring with automated resume parsing, candidate talent pools, and interview pipeline management.'
  },
  {
    id: 'next-courses',
    name: 'NextCourses',
    slug: 'next-courses',
    category: 'Education',
    tagline: 'Online Video Learning & Digital Course Selling Platform',
    shortDescription: 'Host and sell digital courses with secure video streaming, quizzes, certificates, and student discussion forums.',
    fullDescription: 'NextCourses is a self-hosted alternative to Teachable/Udemy. Content creators and academies can launch custom-branded online schools without paying transaction fees.',
    icon: 'PlayCircle',
    pricing: {
      monthly: 1699,
      yearly: 16990,
      oneTime: 49999,
      currency: '₹'
    },
    targetAudience: ['Content Creators', 'EdTech Entrepreneurs', 'Corporate Trainers', 'Coaches & Instructors'],
    keyFeatures: [
      { title: 'DRM Video Protection', description: 'Prevent unauthorized video downloads and screen recordings.', iconName: 'Lock' },
      { title: 'Drip Content Release', description: 'Unlock module lessons automatically based on enrollment schedule.', iconName: 'Unlock' },
      { title: 'Quizzes & Automated Certificates', description: 'Test student knowledge and generate downloadable branded certificates upon completion.', iconName: 'Award' },
      { title: 'Affiliate Marketing Engine', description: 'Allow affiliates to promote your courses and track commissions.', iconName: 'Share2' }
    ],
    screenshots: [
      { url: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1200&q=80', caption: 'Student Learning Interface & Video Player' }
    ],
    highlights: ['Zero Transaction Fee Revenue Model', 'Custom Domain & Branding Support', 'Mobile Responsive Player'],
    techStack: ['React', 'Next.js', 'AWS CloudFront', 'Firestore'],
    seoTitle: 'NextCourses - Sell Online Courses on Your Own Platform',
    seoDescription: 'Launch your branded digital academy with secure video streaming, quizzes, course completion certificates, and 100% earnings.'
  },
  {
    id: 'next-boxdoodh',
    name: 'NextBoxDoodh',
    slug: 'next-boxdoodh',
    category: 'Vertical SaaS',
    tagline: 'Dairy Milk & Daily Subscription Delivery Management Software',
    shortDescription: 'Manage daily milk delivery routes, customer subscription schedules, pause/resume requests, and monthly billing.',
    fullDescription: 'NextBoxDoodh powers dairy farms and home-delivery businesses. Customers manage their daily milk quantities via a mobile app, while delivery boys follow optimized delivery routes.',
    icon: 'Package',
    pricing: {
      monthly: 1399,
      yearly: 13990,
      oneTime: 42999,
      currency: '₹'
    },
    targetAudience: ['Dairy Farms', 'Organic Milk Brands', 'Water Bottle Suppliers', 'Newspaper & Daily Subscription Services'],
    keyFeatures: [
      { title: 'Customer Mobile App for Pause/Vacation', description: 'Customers adjust daily quantity or pause deliveries when traveling with 1 click.', iconName: 'Calendar' },
      { title: 'Delivery Boy Route Optimization', description: 'App guides delivery personnel with building-by-building drop lists.', iconName: 'Navigation' },
      { title: 'Prepaid Wallet & Postpaid Monthly Bills', description: 'Automated SMS bills generated on 1st of every month with UPI payment link.', iconName: 'CreditCard' },
      { title: 'Container & Crate Return Tracker', description: 'Track glass bottle or milk can deposits and returns across customers.', iconName: 'Repeat' }
    ],
    screenshots: [
      { url: 'https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?auto=format&fit=crop&w=1200&q=80', caption: 'Daily Delivery Dispatch & Monthly Billing Console' }
    ],
    highlights: ['Automated WhatsApp Monthly Bill Dispatch', 'Delivery Boy Location Tracking', 'Bottle Inventory Loss Management'],
    techStack: ['React Native', 'Node.js', 'MongoDB'],
    seoTitle: 'NextBoxDoodh - Milk Subscription & Daily Delivery Software',
    seoDescription: 'Automate daily dairy milk delivery schedules, delivery boy route sheets, customer pause requests, and monthly billing.'
  },
  {
    id: 'next-commerce',
    name: 'NextCommerce',
    slug: 'next-commerce',
    category: 'E-Commerce',
    tagline: 'High-Performance Headless E-Commerce Storefront & Admin',
    shortDescription: 'Launch lightning-fast online stores with inventory sync, cart checkout, order tracking, and payment gateways.',
    fullDescription: 'NextCommerce offers a ultra-fast shopping experience that outperforms standard Shopify setups. Comes complete with catalog management, discount engines, abandoned cart recovery, and mobile push notifications.',
    icon: 'ShoppingBag',
    badge: 'Popular',
    pricing: {
      monthly: 2199,
      yearly: 21990,
      oneTime: 69999,
      currency: '₹'
    },
    targetAudience: ['D2C Brands', 'Fashion Boutiques', 'Electronics Retailers', 'Wholesale Distributors'],
    keyFeatures: [
      { title: 'Sub-Second Page Load Speed', description: 'Engineered with React Vite for instant product filters and search response.', iconName: 'Zap' },
      { title: 'Multi-Payment Gateway Integration', description: 'Pre-configured with Razorpay, PhonePe, Stripe, and Cash on Delivery (COD).', iconName: 'CreditCard' },
      { title: 'Abandoned Cart WhatsApp Recovery', description: 'Automatically send checkout links to users who left items in cart.', iconName: 'RefreshCw' },
      { title: 'Order & Courier Dispatch Sync', description: 'Integrate with Shiprocket / Delhivery to auto-print shipping labels.', iconName: 'Truck' }
    ],
    screenshots: [
      { url: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80', caption: 'E-Commerce Admin Dashboard & Order Management' }
    ],
    highlights: ['Includes WhatsApp Order Status Updates', 'PWA Support (Installable Web App)', 'Unlimited Products & Variants'],
    techStack: ['React', 'Vite', 'Node.js', 'PostgreSQL'],
    seoTitle: 'NextCommerce - Fast Headless E-Commerce Platform',
    seoDescription: 'Supercharge your online store with sub-second page loads, abandoned cart WhatsApp recovery, and integrated shipping.'
  }
];

export const SERVICES_DATA: Service[] = [
  {
    id: 'website-development',
    name: 'Website Development',
    slug: 'website-development',
    shortDescription: 'Modern, high-converting websites crafted with React, Vite, and custom animations to captivate visitors.',
    fullDescription: 'We build custom, ultra-fast websites designed to rank high on Google and turn visitors into paying customers. Every website is built mobile-first, SEO-optimized, and engineered with smooth animations.',
    icon: 'Globe',
    badge: 'Core Service',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Three.js', 'Vite', 'Firebase', 'Next.js'],
    deliverablesSummary: [
      'Custom UI/UX Figma Design Prototype',
      'Fully Responsive Mobile & Desktop Layouts',
      'SEO Optimization & Meta Tag Structure',
      'Fast Load Time (<1.5s Google Lighthouse)',
      'Contact Forms with Email & WhatsApp Notification',
      '1 Year Free Hosting & Domain Setup Assistance'
    ],
    processSteps: [
      { step: 1, title: 'Discovery & Wireframing', description: 'We analyze your business goals, target audience, and map out page blueprints.' },
      { step: 2, title: 'UI/UX Visual Design', description: 'Creating interactive Figma prototypes with modern dark/light mode themes.' },
      { step: 3, title: 'Frontend & Backend Engineering', description: 'Coding clean, modular React/TypeScript code with GSAP micro-animations.' },
      { step: 4, title: 'Testing & Optimization', description: 'Cross-browser testing, mobile responsiveness audit, and SEO validation.' },
      { step: 5, title: 'Launch & Handoff', description: 'Deploying to live servers with admin dashboard training and documentation.' }
    ],
    tiers: [
      {
        name: 'Basic',
        price: 14999,
        period: 'One-time',
        description: 'Ideal for small businesses needing a clean, static showcase site.',
        deliverables: [
          'Up to 5 Pages (Home, About, Services, Gallery, Contact)',
          'Mobile Responsive Layout',
          'Basic SEO & Meta Setup',
          'Contact Form with Email Alerts',
          'WhatsApp Chat Button Integration',
          '1 Month Maintenance Support'
        ],
        deliveryTime: '5-7 Days'
      },
      {
        name: 'Standard',
        price: 29999,
        period: 'One-time',
        isPopular: true,
        description: 'Best for growing companies requiring CMS, blog, or interactive features.',
        deliverables: [
          'Up to 12 Pages + Admin CMS Panel',
          'Custom Animations (Framer Motion / GSAP)',
          'Lead Capture Forms + Database Integration',
          'Blog / News / Portfolio Publishing Module',
          'Google Analytics & Meta Pixel Integration',
          'Speed Optimization (Score > 90)',
          '3 Months Maintenance Support'
        ],
        deliveryTime: '10-14 Days'
      },
      {
        name: 'Premium',
        price: 59999,
        period: 'One-time',
        description: 'For enterprises seeking bespoke 3D visuals, e-commerce, or complex APIs.',
        deliverables: [
          'Unlimited Dynamic Pages + Custom Admin Dashboard',
          '3D Three.js / WebGL Interactive Hero Visuals',
          'E-Commerce / Payment Gateway Integration',
          'Multi-language & Dynamic Content CMS',
          'Custom Web Applications & API Integrations',
          'Dedicated Project Manager & Priority 24/7 SLA',
          '12 Months Extended Maintenance Support'
        ],
        deliveryTime: '21-30 Days'
      }
    ]
  },
  {
    id: 'android-app-development',
    name: 'Android App Development',
    slug: 'android-app-development',
    shortDescription: 'Native & cross-platform Android mobile applications engineered for peak performance and user engagement.',
    fullDescription: 'From concept to Play Store release, we craft intuitive Android apps with sleek interfaces, real-time push notifications, offline storage support, and secure payment gate integrations.',
    icon: 'Smartphone',
    badge: 'Mobile First',
    techStack: ['React Native', 'Flutter', 'Kotlin', 'Firebase', 'REST APIs', 'Node.js', 'SQLite'],
    deliverablesSummary: [
      'Native-Feel Android App APK & AAB Bundle',
      'Google Play Store Publishing & Approval Support',
      'Firebase Cloud Messaging Push Notifications',
      'Offline Caching & Data Sync',
      'Secure User Authentication (Google, Phone OTP, Email)',
      'Backend API & Admin Panel'
    ],
    processSteps: [
      { step: 1, title: 'App Architecture & Specs', description: 'Defining user flows, app architecture, database structure, and APIs.' },
      { step: 2, title: 'Mobile UI/UX Prototype', description: 'Designing Android Material 3 mobile screens and micro-interactions.' },
      { step: 3, title: 'Mobile Development', description: 'Building app frontend logic, state management, and backend endpoints.' },
      { step: 4, title: 'Beta Testing', description: 'Testing across various Android versions and device screen resolutions.' },
      { step: 5, title: 'Play Store Publishing', description: 'Handling Google Play Store submission policies, graphics, and release.' }
    ],
    tiers: [
      {
        name: 'Basic',
        price: 24999,
        period: 'One-time',
        description: 'Starter mobile app for business directories or informational catalogs.',
        deliverables: [
          'Up to 6 Mobile Screens',
          'User Auth (Google & Email)',
          'Push Notifications via Firebase',
          'Basic Backend API setup',
          'Google Play Store Deployment Support',
          '1 Month Maintenance Support'
        ],
        deliveryTime: '10-14 Days'
      },
      {
        name: 'Standard',
        price: 49999,
        period: 'One-time',
        isPopular: true,
        description: 'Feature-packed app with payment gateway, maps, and real-time database.',
        deliverables: [
          'Up to 15 Mobile Screens',
          'Razorpay / Stripe Payment Integration',
          'Live GPS / Location Services',
          'In-App Chat or WhatsApp Dispatch',
          'Full Web Admin Control Panel',
          '3 Months Maintenance Support'
        ],
        deliveryTime: '20-25 Days'
      },
      {
        name: 'Premium',
        price: 99999,
        period: 'One-time',
        description: 'Complex mobile ecosystems like Uber, Zomato, or high-scale SaaS mobile apps.',
        deliverables: [
          'Unlimited Mobile Screens + Dual Apps (User + Delivery/Driver)',
          'Real-time WebSockets & Live Tracking',
          'Offline Sync Engine',
          'Advanced Analytics & Fraud Detection',
          'Scalable Microservice Backend Infrastructure',
          '12 Months Extended Technical Maintenance'
        ],
        deliveryTime: '35-45 Days'
      }
    ]
  },
  {
    id: 'custom-software-development',
    name: 'Custom Software Development',
    slug: 'custom-software-development',
    shortDescription: 'Tailor-made web portals, ERPs, CRMs, and backend infrastructure built around your exact business workflow.',
    fullDescription: 'When off-the-shelf software falls short, we engineer custom software solutions built ground-up to solve your unique operational bottlenecks, automate repetitive manual tasks, and scale your business without limits.',
    icon: 'Code',
    badge: 'Enterprise',
    techStack: ['Node.js', 'Python', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'AWS', 'Redis'],
    deliverablesSummary: [
      'Architectural Blueprint & Technical Specification Document',
      'Bespoke Web Application & Management Dashboards',
      'Role-Based Access Control (RBAC) & Security Audit',
      'Automated PDF Reports & Excel Export Tools',
      'Third-party API & Hardware Device Integrations',
      'Dedicated Server Deployment & DevOps Setup'
    ],
    processSteps: [
      { step: 1, title: 'Workflow Audit & Requirement Mapping', description: 'Deep-dive session with stakeholders to map existing business processes.' },
      { step: 2, title: 'System Architecture Design', description: 'Designing database models, API schemas, and security permissions.' },
      { step: 3, title: 'Agile Development Sprints', description: 'Bi-weekly demo releases allowing key stakeholders to provide feedback.' },
      { step: 4, title: 'Security & Stress Testing', description: 'Penetration testing, load stress testing, and data integrity checks.' },
      { step: 5, title: 'Deployment & Staff Onboarding', description: 'On-premise or cloud deployment with live hands-on team training.' }
    ],
    tiers: [
      {
        name: 'Basic',
        price: 34999,
        period: 'One-time',
        description: 'Single-module software tool (e.g., custom billing system or inventory checker).',
        deliverables: [
          'Single Business Module (e.g., Inventory or Invoicing)',
          'Role-Based Login (Admin + Staff)',
          'Database Setup & Automated Backups',
          'Export Data to PDF / CSV',
          '2 Months Technical Support'
        ],
        deliveryTime: '14-18 Days'
      },
      {
        name: 'Standard',
        price: 74999,
        period: 'One-time',
        isPopular: true,
        description: 'Multi-module management software with analytics dashboard.',
        deliverables: [
          'Up to 4 Integrated Business Modules',
          'Interactive Data Analytics Dashboard',
          'Third-party API Integration (WhatsApp, Payment, SMS)',
          'Multi-branch / Multi-location Support',
          '4 Months Technical Support'
        ],
        deliveryTime: '25-35 Days'
      },
      {
        name: 'Premium',
        price: 149999,
        period: 'One-time',
        description: 'Full enterprise ERP system with custom mobile app extensions.',
        deliverables: [
          'Complete Custom ERP System with Unlimited Modules',
          'Cross-Platform Companion Mobile App',
          'Custom AI Automation / LLM Integrations',
          'High Availability Cloud Architecture (AWS/GCP)',
          '12 Months Dedicated SLA & Support'
        ],
        deliveryTime: '45-60 Days'
      }
    ]
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't1',
    name: 'Rajesh Sharma',
    role: 'Director',
    company: 'Apex Real Estate Consultants',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    quote: 'Sending the direct NextLead product link on WhatsApp to prospective clients changed our sales game! Clients land on the exact detail page and fill out their requirements immediately.',
    rating: 5,
    productOrService: 'NextLead'
  },
  {
    id: 't2',
    name: 'Priya Sundaram',
    role: 'Operations Head',
    company: 'Vedic Wellness Spas',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    quote: 'NextSalon solved all our appointment overlap headaches. Our customers love booking online and receiving instant WhatsApp confirmation messages.',
    rating: 5,
    productOrService: 'NextSalon'
  },
  {
    id: 't3',
    name: 'Vikram Mehta',
    role: 'Founder',
    company: 'FreshCow Organics',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    quote: 'NextBoxDoodh simplified our morning milk route management. Delivery boys finish their routes 30% faster and monthly bill collections are 100% automated now.',
    rating: 5,
    productOrService: 'NextBoxDoodh'
  },
  {
    id: 't4',
    name: 'Ananya Gupta',
    role: 'CEO',
    company: 'BrightMind Academy',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    quote: 'Their Custom Software Development team built our complex student management portal within 3 weeks. Phenomenal speed, aesthetics, and technical support!',
    rating: 5,
    productOrService: 'Custom Software Development'
  }
];

export const GENERAL_FAQS = [
  {
    question: 'How do shareable deep links work for WhatsApp sales?',
    answer: 'Every product and service has a dedicated URL (e.g., website.com/products/next-lead). When your sales rep qualifies a lead, they copy the link directly from the website or Admin dashboard and send it over WhatsApp. The lead lands directly on that product’s interactive detail page with all features, screenshots, pricing plans, and a pre-filled WhatsApp enquiry button.'
  },
  {
    question: 'Can we switch pricing plans (Monthly vs Yearly vs One-Time)?',
    answer: 'Yes! All "Next" products offer flexible pricing models. Selecting Yearly saves up to 20% compared to monthly subscriptions. Alternatively, you can purchase a One-Time perpetual license for complete ownership.'
  },
  {
    question: 'What is included in Custom Development Services?',
    answer: 'Our development services (Website, Android, and Custom Software) include full Figma UI/UX prototyping, frontend & backend engineering, testing, cloud deployment, and dedicated post-launch maintenance support.'
  },
  {
    question: 'Where do lead form submissions go?',
    answer: 'All lead enquiries submitted via product or service pages are saved directly into your Firebase Firestore database (`leads` collection) and locally accessible via the built-in Admin Panel dashboard. In addition, reps receive instant WhatsApp alerts.'
  }
];
