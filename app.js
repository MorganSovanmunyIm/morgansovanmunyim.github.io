import { createElement as h, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { ActionLink, ProcessSteps, ProjectGallery, SectionHeading, SiteHeader } from './components.js?v=im-wordmark-v2';
import { processSteps, profile, projects } from './content.js?v=about-fact-v2';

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
        h(ActionLink, { href: profile.github }, 'Find me on GitHub'),
      ),
    ),
  );
}

createRoot(document.getElementById('root')).render(h(Portfolio));
