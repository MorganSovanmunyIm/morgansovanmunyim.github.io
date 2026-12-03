const github = 'https://github.com/MorganSovanmunyIm';

export const profile = {
  name: 'Morgan Sovanmuny Im',
  initials: 'M·I',
  nameLines: ['Morgan', 'Sovanmuny', 'Im'],
  introduction: 'A portfolio of my projects and the work behind them.',
  about: 'I’m Morgan. You can find my repositories and follow my work on GitHub.',
  github,
  resumeUrl: null,
};

export const projects = [
  {
    id: 'portfolio',
    title: 'Portfolio starter',
    tags: ['Web'],
    summary: 'A React project gallery with category filters, built for GitHub Pages.',
    cover: {
      src: './assets/portfolio-starter.webp',
      alt: 'The original dark green portfolio showing category filters and sample project cards.',
      width: 960,
      height: 600,
    },
    url: `${github}/morgansovanmunyim`,
    linkLabel: 'View project',
  },
];

export const processSteps = [
  { title: 'Research', motif: 'spark', description: 'Understand the people, the problem, and the constraints.' },
  { title: 'Design', motif: 'orbit', description: 'Turn research findings into ideas and prototypes.' },
  { title: 'Test', motif: 'target', description: 'Watch how people use a prototype and where they get stuck.' },
  { title: 'Iterate', motif: 'loops', description: 'Revise the design with feedback, then test again.' },
];
