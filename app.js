import { createElement as h, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { ActionLink, ProcessSteps, ProjectGallery, SectionHeading, SiteHeader } from './components.js?v=im-wordmark-v2';
import { processSteps, profile, projects } from './content.js?v=contact-links-v1';

function Hero() {
  return h('section', { className: 'hero shell', 'aria-labelledby': 'name' },
    h('div', { className: 'hero-copy' },
      h('div', { className: 'hero-kicker' },
        h('span', { className: 'eyebrow' }, 'Portfolio'),
        h('span', { className: 'hero-rule', 'aria-hidden': true }, '✦'),
      ),
      h('h1', { id: 'name', 'aria-label': profile.name },
        profile.nameLines.map((line, index) => h(index === 1 ? 'em' : 'span', { key: line }, line)),
      ),
      h('p', null, profile.introduction),
      h('div', { className: 'hero-actions' },
        h(ActionLink, { href: '#work' }, 'View my work'),
        h(ActionLink, { href: '#about', variant: 'outline', arrow: false }, 'About me'),
      ),
    ),
  );
}

function AboutMe() {
  return h('section', { className: 'shell about', id: 'about', tabIndex: -1, 'aria-labelledby': 'about-title' },
    h('header', { className: 'about-heading' },
      h('div', { className: 'section-kicker' },
        h('span', { className: 'eyebrow' }, 'About me'),
        h('span', { className: 'section-rule', 'aria-hidden': true }),
        h('span', { className: 'rule-star', 'aria-hidden': true }, '✦'),
      ),
      h('h2', { id: 'about-title' }, 'Hi! I’m ', h('em', null, 'Morgan Im.')),
    ),
    h('div', { className: 'about-layout' },
      h('div', { className: 'about-copy' },
        profile.about.map(paragraph => h('p', { key: paragraph }, paragraph)),
      ),
      h('div', { className: 'about-fact' },
        h('p', { className: 'eyebrow' }, 'A little fun fact'),
        h('p', null, profile.funFact),
      ),
    ),
    h('section', { className: 'about-interests', 'aria-labelledby': 'interests-title' },
      h('h3', { id: 'interests-title' }, 'I’m ', h('em', null, 'also…')),
      h('ul', { className: 'personal-grid' },
        profile.interests.map(interest => h('li', { className: 'personal-item', key: interest.title },
          h('h4', null, interest.title),
          h('p', null, interest.description),
        )),
      ),
    ),
  );
}

function ContactIcon({ name }) {
  const icons = {
    email: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z M22 6l-10 7L2 6',
    linkedin: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z M2 9h4v12H2z M4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z',
    github: 'M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.6A5.1 5.1 0 0 0 19 5.4 4.7 4.7 0 0 0 18.9 2S17.8 1.7 15 3.5a13 13 0 0 0-7 0C5.2 1.7 4.1 2 4.1 2A4.7 4.7 0 0 0 4 5.4a5.1 5.1 0 0 0-1.3 3.5c0 5.1 3.2 6.3 6.2 6.6a3.4 3.4 0 0 0-.9 2.6V22',
  };
  return h('svg', {
    className: 'contact-icon', viewBox: '0 0 24 24', fill: 'none',
    stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round',
    strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false',
  }, h('path', { d: icons[name] }));
}

function ContactLinks() {
  const links = [
    { icon: 'email', title: 'Email', href: `mailto:${profile.email}` },
    { icon: 'linkedin', title: 'LinkedIn', href: profile.linkedin },
    { icon: 'github', title: 'GitHub', href: profile.github },
  ];
  return h('nav', { className: 'contact-links', 'aria-label': 'Contact links' },
    links.map(link => h(ActionLink, {
      key: link.icon, href: link.href, variant: 'outline', arrow: false,
    }, h(ContactIcon, { name: link.icon }), link.title)),
  );
}

function Portfolio() {
  useEffect(() => {
    // The target may mount after the browser first tries to resolve the fragment.
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  return h('div', { id: 'top' },
    h('a', { className: 'skip-link', href: '#main' }, 'Skip to content'),
    h('div', { className: 'hero-band dark-surface' },
      h('picture', { className: 'hero-art' },
        h('source', { media: '(max-width: 43.74rem)', srcSet: './assets/lily-narrow.webp' }),
        h('img', { src: './assets/lily-hero.webp', alt: '', fetchPriority: 'high' }),
      ),
      h(SiteHeader, { profile }),
      h(Hero),
    ),
    h('main', { id: 'main', className: 'editorial-band', tabIndex: -1 },
      h('section', { className: 'shell work', id: 'work', tabIndex: -1, 'aria-labelledby': 'work-title' },
        h(SectionHeading, {
          id: 'work-title',
          eyebrow: 'Featured work',
          title: 'Selected',
          emphasis: 'Work',
          description: 'A closer look at what I built and the decisions behind it.',
        }),
        h(ProjectGallery, { projects }),
      ),
      h('section', { className: 'shell process', id: 'process', tabIndex: -1, 'aria-labelledby': 'process-title' },
        h(SectionHeading, {
          id: 'process-title',
          eyebrow: 'My approach',
          title: 'Research. Design.',
          emphasis: 'Iterate.',
          description: 'From understanding the problem to testing and refining a solution.',
        }),
        h(ProcessSteps, { steps: processSteps }),
      ),
      h(AboutMe),
    ),
    h('footer', { className: 'contact dark-surface', id: 'contact', tabIndex: -1, 'aria-labelledby': 'contact-title' },
      h('div', { className: 'shell contact-content' },
        h('h2', { id: 'contact-title' },
          'Let’s create something', h('br'), h('em', null, 'thoughtful'), ' together.',
        ),
        h(ContactLinks),
      ),
    ),
  );
}

createRoot(document.getElementById('root')).render(h(Portfolio));
