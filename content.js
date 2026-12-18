const github = 'https://github.com/MorganSovanmunyIm';

export const profile = {
  name: 'Morgan Sovanmuny Im',
  initials: 'M·I',
  nameLines: ['Morgan', 'Sovanmuny', 'Im'],
  introduction: 'A portfolio of my projects and the work behind them.',
  about: [
    'I’ve always been a naturally curious person. I enjoy understanding how people think, exploring different perspectives and finding meaning in the little details that often go unnoticed.',
    'My journey into design has taken a few unexpected turns, from retail and Montessori education to reception, running my own Etsy shop and dental administration. Although each experience was different, they’ve all shaped how I see the world and connect with people.',
    'I’m currently studying Interactive Design with a focus on User Experience at SAIT, where I’ve found a way to bring my curiosity, creativity and analytical side together. What I love about design is that there’s always something new to discover, a different perspective to consider or a better question to ask.',
    'I’m still learning, growing and figuring things out along the way, and honestly, that’s one of my favourite parts of the journey.',
  ],
  funFact: 'I’m Morgan Im. A designer with a conveniently pun-worthy last name.',
  interests: [
    { title: 'A gamer', description: 'Always up for a little friendly competition.' },
    { title: 'A cat mom', description: 'Bean and Luna are my little world.' },
    { title: 'A foodie', description: 'There’s always room for good food.' },
    { title: 'A dreamer', description: 'Constantly caught between reality and my endless list of what-ifs.' },
  ],
  github,
  email: 'Im.morgansovanmuny@gmail.com',
  linkedin: 'https://www.linkedin.com/in/morgan-i-072b062b1/',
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
