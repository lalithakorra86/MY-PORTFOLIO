// Keep portfolio wording and lists here so you can update content without editing components.
const portfolioData = {
  name: 'Korra Lalitha',
  initials: 'KL',
  navigation: [
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Education', id: 'education' },
    { label: 'Contact', id: 'contact' },
  ],
  hero: {
    greeting: "Hello, I'm",
    firstName: 'Korra',
    lastName: 'Lalitha',
    photoAlt: 'Portrait of Korra Lalitha wearing a black blazer and white shirt.',
    roles: ['Aspiring Web Developer | Fresher', 'Frontend Learner'],
    introduction: 'I’m building my path in technology and creating thoughtful experiences for the web.',
    primaryAction: 'Explore my work',
    secondaryAction: 'Get in touch',
    resumeAction: 'Download Resume',
    resumeUrl: '/resume.pdf',
  },
  about: {
    eyebrow: 'A little about me',
    title: 'Aspiring Web Developer.',
    highlight: 'Ready to keep growing.',
    paragraphs: [
      'I’m Korra Lalitha, a fresher building a strong foundation in web development with HTML, CSS, JavaScript, React, and Git. I enjoy creating responsive, accessible experiences and am eager to contribute, learn from a development team, and grow through hands-on projects.',
    ],
  },
  skills: {
    eyebrow: 'What I work with',
    title: 'Skills & tools',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive design', 'Git'],
  },
  projects: {
    eyebrow: 'Selected work',
    title: 'Projects',
    note: 'A few things I’ve been learning by making.',
    items: [
      {
        number: '01',
        type: 'FEATURED - AI / FULL STACK',
        featured: true,
        title: 'AI Meeting Intelligence Platform',
        problem: 'Important decisions, discussion context, and follow-up tasks can be hard to find after a long meeting.',
        solution: 'A full-stack meeting workspace that brings live meetings, transcripts, AI-generated insights, and follow-through into one place.',
        features: [
          'Create and schedule meetings, then join live rooms with WebRTC.',
          'Capture transcripts with speaker labels and timestamps.',
          'Generate summaries, key points, decisions, and action items from meeting transcripts.',
          'Assign tasks to teammates and track due dates and progress.',
          'Search meeting history and ask questions with transcript-grounded answers and citations.',
        ],
        tags: ['React', 'Vite', 'JavaScript', 'React Router', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Socket.IO', 'WebRTC', 'LLM / RAG'],
        demoLink: '',
        github: 'https://github.com/lalithakorra86/AI-meeting-intelligence-platform',
      },
      {
        number: '02', type: 'WEB', title: 'Portfolio Website',
        description: 'A personal space to introduce myself, share my work, and keep track of what I’m learning.',
        tags: ['HTML', 'CSS', 'JavaScript', 'React'],
        github: 'https://github.com/lalithakorra86/Lalithakorra.git',
      },
      {
        number: '03', type: 'PRACTICE', title: 'Project coming soon',
        description: 'I’m working on new ideas. Check back soon to see what I build next.',
        tags: ['Learning', 'Building'], link: '',
      },
    ],
  },
  education: {
    eyebrow: 'My learning journey',
    title: 'Education',
    note: 'Add your college, degree, and study years here when you’re ready.',
    items: [],
    certificates: [
      { label: 'Certificate 1', url: '/certificates/certificate-1.pdf', fileName: 'certificate-1.pdf' },
      { label: 'Certificate 2', url: '/certificates/certificate-2.pdf', fileName: 'certificate-2.pdf' },
    ],
  },
  contact: {
    eyebrow: 'Have a question or an idea?',
    title: 'Let’s make',
    highlight: 'something meaningful.',
    message: 'I’d be happy to hear from you.',
    action: 'Email me',
    email: 'your.email@example.com',
    links: [
      { label: 'GitHub', url: 'https://github.com/lalithakorra86' },
      { label: 'LinkedIn', url: 'https://linkedin.com/in/korra-lalitha-812b62433' },
      { label: 'Careerezi', url: 'https://www.careerezi.com/u/korralalitha' },
    ],
  },
  footer: { backToTop: 'Back to top' },
};

export default portfolioData;
