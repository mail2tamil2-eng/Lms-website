// All figures, ratings and quotes below are sample content for layout.
// Replace them with real Novac data before launch.

export const CATEGORIES = ['All', 'Business', 'Technology', 'Artificial Intelligence', 'Design', 'Marketing', 'Finance', 'Photography', 'Personal Development', 'Data Science', 'Animation & 3D', 'Leadership', 'Software Development']

// Home page category tiles. Course counts are sample marketplace figures for layout.
export const CATEGORY_TILES = [
  { name: 'Business', count: 1120, icon: 'briefcase', tone: 'lavender' },
  { name: 'Technology', count: 1480, icon: 'chip', tone: 'mint' },
  { name: 'Artificial Intelligence', count: 640, icon: 'sparkle', tone: 'ink' },
  { name: 'Design', count: 1240, icon: 'pen', tone: 'peach' },
  { name: 'Marketing', count: 780, icon: 'megaphone', tone: 'butter' },
  { name: 'Finance', count: 520, icon: 'bank', tone: 'plain' },
  { name: 'Photography', count: 310, icon: 'camera', tone: 'butter' },
  { name: 'Personal Development', count: 690, icon: 'sprout', tone: 'mint' },
  { name: 'Data Science', count: 560, icon: 'chart', tone: 'lavender' },
  { name: 'Animation & 3D', count: 280, icon: 'cube', tone: 'blue' },
  { name: 'Leadership', count: 340, icon: 'users', tone: 'plain' },
  { name: 'Software Development', count: 1360, icon: 'code', tone: 'peach' },
]

const IMG = {
  design: ['/images/c1-uiux.jpg', 'Wireframes and a tablet showing an app design on a desk'],
  ai: ['/images/c2-genai.jpg', 'Glowing network of connected nodes'],
  data: ['/images/c6-sql.jpg', 'Close-up of a glowing data network'],
  marketing: ['/images/c3-growth.jpg', 'Team planning a campaign with sticky notes on glass'],
  photo: ['/images/c4-photo.jpg', 'Camera framing a city skyline at sunset'],
  motion: ['/images/c5-motion.jpg', 'Colourful floating 3D shapes'],
  three: ['/images/c8-3d.jpg', 'Close-up of an orange 3D torus'],
  business: ['/images/c7-leading.jpg', 'Team leader presenting to colleagues in an office at night'],
}

const slugify = (t) => t.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const RAW = [
  [1, 'UI/UX Design Foundations: Research to Prototype', 'Design', 'Beginner', 18, 4.8, 2140, 'Sofia Ramirez', 'Bestseller', 'design', 'Go from user interviews to a clickable prototype, using the same steps product teams use every week.', ['User research', 'Wireframing', 'Figma prototyping', 'Usability testing']],
  [2, 'Applied Generative AI for Everyday Work', 'Artificial Intelligence', 'Intermediate', 12, 4.9, 1860, 'Mei Tanaka', 'New', 'ai', 'Use AI assistants to draft, summarise and analyse faster, and learn where they go wrong.', ['Prompt writing', 'AI for documents', 'AI for data', 'Responsible use']],
  [3, 'Growth Marketing Strategy with Real Campaigns', 'Marketing', 'All levels', 9, 4.7, 1320, 'Arjun Menon', null, 'marketing', 'Plan, launch and measure campaigns with a simple growth loop you can reuse.', ['Growth loops', 'Channel testing', 'Funnels', 'Reporting']],
  [4, 'Golden Hour: Cinematic City Photography', 'Photography', 'Beginner', 7, 4.8, 940, 'David Okafor', null, 'photo', 'Shoot moody city scenes at sunrise and sunset, then edit them into a consistent set.', ['Exposure', 'Composition', 'Light', 'Colour grading']],
  [5, 'Motion Design Principles', 'Animation & 3D', 'Intermediate', 10, 4.9, 610, 'Sofia Ramirez', 'New', 'motion', 'Learn timing, easing and choreography so your interfaces and videos feel alive.', ['Timing and easing', 'Choreography', 'Micro-interactions', 'Export for web']],
  [6, 'SQL for Analysts: From Zero to Dashboards', 'Data Science', 'Beginner', 14, 4.8, 1520, 'Mei Tanaka', null, 'data', 'Write queries that answer real business questions, then turn them into a dashboard.', ['SELECT and filters', 'Joins', 'Aggregations', 'Dashboards']],
  [7, 'Leading Teams Through Change', 'Leadership', 'All levels', 6, 4.7, 780, 'Arjun Menon', null, 'business', 'Help your team through reorganisations, new tools and new goals without losing momentum.', ['Change planning', 'Clear communication', 'Handling resistance', 'Team rituals']],
  [8, '3D Modelling for Product Shots', 'Animation & 3D', 'Beginner', 11, 4.6, 430, 'David Okafor', null, 'three', 'Model, light and render clean product images for stores and ads.', ['Modelling basics', 'Materials', 'Studio lighting', 'Rendering']],
  [9, 'Design Systems in Figma', 'Design', 'Intermediate', 13, 4.8, 1180, 'Sofia Ramirez', 'Bestseller', 'design', 'Build tokens, components and documentation that a whole product team can share.', ['Design tokens', 'Components and variants', 'Documentation', 'Handoff']],
  [10, 'Accessible Interfaces for Everyone', 'Design', 'All levels', 6, 4.9, 540, 'Lena Fischer', null, 'design', 'Design and review screens that work for people using keyboards, screen readers and zoom.', ['Colour contrast', 'Keyboard flows', 'Screen readers', 'Accessible forms']],
  [11, 'Python for Data Analysis', 'Data Science', 'Beginner', 20, 4.8, 2310, 'Mei Tanaka', 'Bestseller', 'data', 'Clean, explore and chart data with Python and pandas, step by step.', ['Python basics', 'pandas', 'Data cleaning', 'Charts']],
  [12, 'Machine Learning Without the Maths Panic', 'Artificial Intelligence', 'Intermediate', 16, 4.7, 870, 'Ravi Kumar', null, 'ai', 'Train, test and explain simple models, with intuition first and formulas second.', ['Supervised learning', 'Model evaluation', 'Feature design', 'Explaining results']],
  [13, 'SEO and Content That Ranks', 'Marketing', 'Beginner', 8, 4.6, 990, 'Arjun Menon', null, 'marketing', 'Find what people search for and write pages that answer it well.', ['Keyword research', 'On-page SEO', 'Content briefs', 'Measuring results']],
  [14, 'Brand Storytelling for Social Media', 'Marketing', 'All levels', 5, 4.7, 660, 'Lena Fischer', 'New', 'marketing', 'Turn your brand into short stories people want to watch, share and save.', ['Story structure', 'Short video', 'Content calendar', 'Community']],
  [15, 'Portrait Photography with Natural Light', 'Photography', 'Beginner', 6, 4.8, 720, 'David Okafor', null, 'photo', 'Make flattering portraits using windows, shade and a single reflector.', ['Reading light', 'Posing', 'Lens choice', 'Retouching']],
  [16, 'Mobile Photo Editing Masterclass', 'Photography', 'All levels', 4, 4.5, 380, 'Lena Fischer', null, 'photo', 'Edit photos on your phone that look like they came from a full studio setup.', ['Editing workflow', 'Presets', 'Colour', 'Sharing']],
  [17, 'Video Editing for Creators', 'Animation & 3D', 'Beginner', 9, 4.7, 1040, 'Sofia Ramirez', null, 'motion', 'Cut, pace and polish videos for YouTube, reels and course content.', ['Editing basics', 'Pacing', 'Sound', 'Titles and captions']],
  [18, 'Product Management Essentials', 'Business', 'Intermediate', 12, 4.8, 1410, 'Ravi Kumar', 'Bestseller', 'business', 'Decide what to build, write clear specs and ship with your team.', ['Discovery', 'Prioritisation', 'Writing specs', 'Roadmaps']],
  [19, 'Negotiation Skills at Work', 'Personal Development', 'All levels', 5, 4.6, 590, 'Arjun Menon', null, 'business', 'Prepare for salary talks, vendor deals and tough meetings with a simple plan.', ['Preparation', 'Anchoring', 'Listening', 'Closing']],
  [20, 'Excel to Insight: Spreadsheet Skills', 'Finance', 'Beginner', 8, 4.7, 1650, 'Ravi Kumar', null, 'data', 'Use formulas, pivot tables and charts to answer questions from your own data.', ['Formulas', 'Pivot tables', 'Lookups', 'Charts']],
  [21, 'Personal Finance and Investing Basics', 'Finance', 'Beginner', 7, 4.7, 1290, 'Ravi Kumar', null, 'data', 'Build a budget, an emergency fund and a simple long-term investing plan.', ['Budgeting', 'Saving goals', 'Index funds', 'Risk']],
  [22, 'Financial Modelling in Spreadsheets', 'Finance', 'Intermediate', 12, 4.8, 640, 'Ravi Kumar', null, 'data', 'Model revenue, costs and cash flow so you can test business decisions before you make them.', ['Three statements', 'Forecasting', 'Scenarios', 'Valuation basics']],
  [23, 'Cloud Computing Fundamentals', 'Technology', 'Beginner', 10, 4.7, 1730, 'Ravi Kumar', 'Bestseller', 'ai', 'Understand servers, storage, networks and costs in the cloud, without the jargon.', ['Cloud basics', 'Storage and compute', 'Networking', 'Cost control']],
  [24, 'Cybersecurity Essentials for Everyone', 'Technology', 'All levels', 5, 4.8, 2050, 'Lena Fischer', null, 'data', 'Protect your accounts, devices and company data from the most common attacks.', ['Passwords and 2FA', 'Phishing', 'Safe devices', 'Incident reporting']],
  [25, 'JavaScript for Complete Beginners', 'Software Development', 'Beginner', 16, 4.8, 2480, 'Mei Tanaka', 'Bestseller', 'ai', 'Write your first programs and make web pages respond to clicks and typing.', ['Variables and types', 'Functions', 'The DOM', 'Debugging']],
  [26, 'Building Web Apps with React', 'Software Development', 'Intermediate', 18, 4.9, 1310, 'Sofia Ramirez', 'New', 'design', 'Build a real app with components, state and data fetching, then ship it online.', ['Components', 'State and props', 'Data fetching', 'Deployment']],
  [27, 'Productivity and Focus at Work', 'Personal Development', 'All levels', 4, 4.6, 980, 'Lena Fischer', null, 'business', 'Plan your week, protect deep work time and finish what matters most.', ['Weekly planning', 'Deep work', 'Saying no', 'Habits']],
  [28, 'Starting a Small Business', 'Business', 'Beginner', 9, 4.7, 870, 'Arjun Menon', null, 'marketing', 'Test an idea, find first customers and set up the basics of a small business.', ['Idea testing', 'First customers', 'Pricing', 'Simple finances']],
  [29, 'Coaching Skills for Managers', 'Leadership', 'Intermediate', 6, 4.8, 520, 'Arjun Menon', null, 'business', 'Run one-to-ones that help people grow, with questions and feedback that land.', ['One-to-ones', 'Powerful questions', 'Feedback', 'Growth plans']],
]

export const COURSES = RAW.map(([id, title, cat, level, hours, rating, reviews, instructor, tag, img, summary, skills]) => ({
  id, slug: slugify(title), title, cat, level, hours, rating, reviews, instructor, tag,
  img: IMG[img][0], alt: IMG[img][1], summary, skills,
}))

// Courses shown on the home page catalog
export const FEATURED = COURSES.slice(0, 8)

export const INSTRUCTORS = {
  'Sofia Ramirez': 'Product designer who has led design teams at two software companies.',
  'Mei Tanaka': 'Data lead who teaches analysts to work with SQL, Python and AI tools.',
  'Arjun Menon': 'Marketing and team leader who has grown products from launch to scale.',
  'David Okafor': 'Photographer and 3D artist who shoots for brands and travel magazines.',
  'Lena Fischer': 'Designer and content creator focused on accessible, people-first work.',
  'Ravi Kumar': 'Product manager and analyst who has shipped data products for ten years.',
}

// Sample outline built from each course's skills. Replace with each course's real curriculum.
export function curriculum(course) {
  const per = Math.max(3, Math.round((course.hours * 60) / (course.skills.length + 2) / 25))
  const mod = (title, lessons) => ({ title, lessons })
  return [
    mod('Getting started', ['Welcome and how this course works', 'Set up your tools', 'Your first quick win']),
    ...course.skills.map((s) => mod(s, Array.from({ length: Math.min(per, 5) }, (_, i) => (i === 0 ? `What ${s.toLowerCase()} means in practice` : i === 1 ? `Guided lab: ${s.toLowerCase()}` : i === 2 ? 'Common mistakes and fixes' : i === 3 ? 'Practice exercise' : 'Check your understanding')))),
    mod('Final project', ['Project brief', 'Build your project', 'Mentor review and next steps']),
  ]
}

export const LOGOS = ['northwind', 'LUMINA', 'kestrel', 'orbitly', 'Fernhill', 'meridian']

export const COPY = {
  teams: {
    eyebrow: 'Novac for Teams',
    title: ['Upskill your teams.', 'Prove the impact.'],
    sub: 'Role-based learning paths, hands-on labs and skills reports for your whole company. Start with one pilot team, then roll out to everyone.',
    primary: 'Book a demo',
    secondary: 'Explore the catalog',
    switchHint: 'Learning for yourself?',
    switchCta: 'See individual plans',
    stepsTitle: 'From first course to measurable skills',
    steps: [
      { n: '01', title: 'Assign paths by role', body: 'Give every team a curriculum that fits its job, with due dates and gentle reminders.' },
      { n: '02', title: 'Learn by doing', body: 'Guided labs and real projects, reviewed by mentors — not just videos.' },
      { n: '03', title: 'Prove the impact', body: 'Skills reports by person and team, ready for your next leadership review.' },
    ],
    stats: [
      { value: 87, suffix: '%', label: 'of sample learners used a new skill at work within a month' },
      { value: 4.8, suffix: '', decimals: 1, label: 'average sample course rating' },
      { value: 12, suffix: '', label: 'categories, from design to software' },
    ],
    quotes: [
      { q: 'We could finally show leadership which skills had grown.', who: 'Sample L&D lead', role: 'Team plan' },
      { q: 'Assigning paths by role saved our managers hours every month.', who: 'Sample engineering manager', role: 'Business plan' },
    ],
    pricingTitle: 'Plans that grow with your company',
    pricingSub: 'Start with a free pilot. Pay per seat as you roll out.',
    plans: [
      { name: 'Team', price: '[PRICE]', unit: '/ seat', note: '5–50 learners', feats: ['Full course catalog', 'Learning paths by role', 'Progress dashboard'], cta: 'Start a free pilot' },
      { name: 'Business', price: '[PRICE]', unit: '/ seat', note: 'Most popular', feats: ['Everything in Team', 'Skills reports by team', 'Guided labs', 'Live cohort workshops'], cta: 'Book a demo', featured: true },
      { name: 'Enterprise', price: 'Custom', unit: '', note: '250+ learners', feats: ['Everything in Business', 'Single sign-on and HR sync', 'Dedicated success manager'], cta: 'Contact sales' },
    ],
    faqs: [
      { q: 'Can we run a pilot first?', a: 'Yes. Start with one team, assign a path and review the skills report before you roll out to more people.' },
      { q: 'How do managers track progress?', a: 'The admin dashboard shows progress and skill levels by person, team and path, and reports can be exported.' },
      { q: 'Can people keep learning if they leave the team plan?', a: 'Yes. Anyone can move to an individual plan and keep their certificates and progress.' },
      { q: 'Do you support single sign-on and HR sync?', a: '[CONFIRM: which sign-on and HR integrations Novac supports]' },
    ],
    ctaTitle: 'See Novac with your own teams',
    ctaSub: 'Book a 30-minute demo. We will build a sample rollout plan for your company.',
    ctaButton: 'Book a demo',
    ctaPlaceholder: 'Work email',
    ctaDone: 'Thanks — we will email you to find a time.',
  },
  individuals: {
    eyebrow: 'Career skills, taught through practice',
    title: ['Learn today.', 'Lead tomorrow.'],
    sub: 'Courses, career programs and hands-on projects in tech, business and creative skills. Preview any course free.',
    primary: 'Join for free',
    secondary: 'Browse courses',
    switchHint: 'Buying for your company?',
    switchCta: 'See team plans',
    stepsTitle: 'A clear path from curious to certified',
    steps: [
      { n: '01', title: 'Pick a goal', body: 'Choose a course or a full career program — designer, analyst, AI builder and more.' },
      { n: '02', title: 'Practise for real', body: 'Projects and guided labs build work you can show, with mentor feedback.' },
      { n: '03', title: 'Get certified', body: 'Finish the path and earn a certificate you can share with employers.' },
    ],
    stats: [
      { value: 87, suffix: '%', label: 'of sample learners used a new skill within a month' },
      { value: 4.8, suffix: '', decimals: 1, label: 'average sample course rating' },
      { value: 20, suffix: ' min', label: 'a day is enough to finish a path' },
    ],
    quotes: [
      { q: 'The projects gave me work I could show in interviews.', who: 'Sample learner A', role: 'Product Designer path' },
      { q: 'Twenty minutes a day was enough to finish the path.', who: 'Sample learner B', role: 'Data Analyst path' },
    ],
    pricingTitle: 'Simple plans, cancel anytime',
    pricingSub: 'Try Plus free for 7 days. Unlimited courses, labs and certificates.',
    plans: [
      { name: 'Free', price: '₹0', unit: '', note: 'Forever', feats: ['Free course previews', 'Live class replays', 'Community Q&A'], cta: 'Start free' },
      { name: 'Plus', price: '[PRICE]', unit: '/ month', note: '7-day free trial', feats: ['Unlimited courses', 'Guided labs', 'Shareable certificates', 'Career programs'], cta: 'Start free trial', featured: true },
      { name: 'Teams', price: '[PRICE]', unit: '/ seat', note: '5+ learners', feats: ['Everything in Plus', 'Team dashboard', 'Skills reports'], cta: 'See team plans', toTeams: true },
    ],
    faqs: [
      { q: 'Can I try a course before paying?', a: 'Yes. Preview the opening lessons of any course for free, and pay only when you are ready to continue.' },
      { q: 'What do I get with Plus?', a: 'Unlimited courses, guided labs and certificates. Try it free for 7 days and cancel anytime.' },
      { q: 'How do career programs work?', a: 'Each program is a path of courses with real projects. Mentors review your work, and you earn a certificate when you finish.' },
      { q: 'Can my company pay for it?', a: 'Yes. Team plans add shared paths and progress reports. Switch to “For teams” above to see them.' },
    ],
    ctaTitle: 'Take the next step in your career',
    ctaSub: 'Preview any course free. Pay only when you are ready.',
    ctaButton: 'Join for free',
    ctaPlaceholder: 'Email address',
    ctaDone: 'You are in! Check your inbox to confirm your account.',
  },
}
