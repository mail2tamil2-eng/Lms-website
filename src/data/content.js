// All figures, ratings and quotes below are sample content for layout.
// Replace them with real Novac data before launch.

export const CATEGORIES = ['All', 'Design', 'AI & Data', 'Marketing', 'Photography', 'Video & 3D', 'Business']

export const COURSES = [
  { id: 1, title: 'UI/UX Design Foundations: Research to Prototype', cat: 'Design', level: 'Beginner', hours: 18, rating: 4.8, reviews: 2140, instructor: 'Sofia Ramirez', tag: 'Bestseller', img: '/images/c1-uiux.jpg', alt: 'Wireframes and a tablet showing an app design on a desk' },
  { id: 2, title: 'Applied Generative AI for Everyday Work', cat: 'AI & Data', level: 'Intermediate', hours: 12, rating: 4.9, reviews: 1860, instructor: 'Mei Tanaka', tag: 'New', img: '/images/c2-genai.jpg', alt: 'Glowing network of connected nodes' },
  { id: 3, title: 'Growth Marketing Strategy with Real Campaigns', cat: 'Marketing', level: 'All levels', hours: 9, rating: 4.7, reviews: 1320, instructor: 'Arjun Menon', img: '/images/c3-growth.jpg', alt: 'Team planning a campaign with sticky notes on glass' },
  { id: 4, title: 'Golden Hour: Cinematic City Photography', cat: 'Photography', level: 'Beginner', hours: 7, rating: 4.8, reviews: 940, instructor: 'David Okafor', img: '/images/c4-photo.jpg', alt: 'Camera framing a city skyline at sunset' },
  { id: 5, title: 'Motion Design Principles', cat: 'Video & 3D', level: 'Intermediate', hours: 10, rating: 4.9, reviews: 610, instructor: 'Sofia Ramirez', tag: 'New', img: '/images/c5-motion.jpg', alt: 'Colourful floating 3D shapes' },
  { id: 6, title: 'SQL for Analysts: From Zero to Dashboards', cat: 'AI & Data', level: 'Beginner', hours: 14, rating: 4.8, reviews: 1520, instructor: 'Mei Tanaka', img: '/images/c6-sql.jpg', alt: 'Close-up of a glowing data network' },
  { id: 7, title: 'Leading Teams Through Change', cat: 'Business', level: 'All levels', hours: 6, rating: 4.7, reviews: 780, instructor: 'Arjun Menon', img: '/images/c7-leading.jpg', alt: 'Team leader presenting to colleagues in an office at night' },
  { id: 8, title: '3D Modelling for Product Shots', cat: 'Video & 3D', level: 'Beginner', hours: 11, rating: 4.6, reviews: 430, instructor: 'David Okafor', img: '/images/c8-3d.jpg', alt: 'Close-up of an orange 3D torus' },
]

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
      { value: 6, suffix: '', label: 'categories, from design to leadership' },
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
