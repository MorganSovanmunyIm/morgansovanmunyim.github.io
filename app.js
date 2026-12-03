import { createElement as h, useState } from 'react';
import { createRoot } from 'react-dom/client';

const projects = [
  {
    id: 'portfolio',
    title: 'Portfolio starter',
    category: 'Web',
    description: 'A React portfolio demo with project filters and a static GitHub Pages setup.',
    url: 'https://github.com/MorganSovanmunyIm/morgansovanmunyim',
  },
  {
    id: 'analysis-demo',
    title: 'Analysis project example',
    category: 'Data',
    description: 'Demo entry. Replace this with an analysis you completed and describe what you found.',
  },
  {
    id: 'tool-demo',
    title: 'Tool project example',
    category: 'Tools',
    description: 'Demo entry. Replace this with a tool you built and explain who it helped.',
  },
];

const categories = [...new Set(projects.map((project) => project.category))];
const github = 'https://github.com/MorganSovanmunyIm';

function ProjectCard({ project }) {
  return h('li', { className: 'project' },
    h('article', null,
      h('p', { className: 'category' }, project.category),
      h('h3', null, project.title),
      h('p', null, project.description),
      project.url && h('a', { href: project.url }, `View ${project.title}`),
    ),
  );
}

function Portfolio() {
  const [category, setCategory] = useState(null);
  const visibleProjects = category
    ? projects.filter((project) => project.category === category)
    : projects;

  return h('div', { className: 'page' },
    h('header', null,
      h('nav', { 'aria-label': 'Main navigation' },
        h('a', { href: '#work' }, 'Work'),
        h('a', { href: '#about' }, 'About'),
        h('a', { href: github }, 'GitHub'),
      ),
    ),
    h('main', null,
      h('section', { className: 'hero', 'aria-labelledby': 'name' },
        h('h1', { id: 'name' }, 'Morgan Sovanmuny Im'),
        h('p', null, 'A portfolio of my projects and the work behind them.'),
      ),
      h('section', { id: 'work', 'aria-labelledby': 'work-title' },
        h('h2', { id: 'work-title' }, 'Selected work'),
        h('div', { className: 'filters', role: 'group', 'aria-label': 'Filter projects' },
          [null, ...categories].map((option) => h('button', {
            key: option ?? 'all',
            type: 'button',
            'aria-pressed': category === option,
            onClick: () => setCategory(option),
          }, option ?? 'All')),
        ),
        h('p', { className: 'visually-hidden', role: 'status' },
          `${visibleProjects.length} ${visibleProjects.length === 1 ? 'project' : 'projects'} shown`,
        ),
        h('ul', { className: 'projects' },
          visibleProjects.map((project) => h(ProjectCard, { key: project.id, project })),
        ),
      ),
      h('section', { id: 'about', 'aria-labelledby': 'about-title' },
        h('h2', { id: 'about-title' }, 'About'),
        h('p', null, 'I’m Morgan. You can find my repositories and follow my work on GitHub.'),
        h('a', { href: github }, 'View my GitHub profile'),
      ),
    ),
  );
}

createRoot(document.getElementById('root')).render(h(Portfolio));
