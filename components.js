import { createElement as h, useEffect, useRef, useState } from 'react';

const sectionIds = ['work', 'process', 'about', 'contact'];

function useCurrentSection() {
  const [current, setCurrent] = useState('work');

  useEffect(() => {
    const sections = sectionIds.map((id) => document.getElementById(id));
    function update() {
      const readingLine = window.innerHeight * 0.4;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const linkedSection = sections.find((item) => `#${item.id}` === window.location.hash);
      const linkTop = linkedSection?.getBoundingClientRect().top;
      const atEnd = maxScroll > 0 && window.scrollY >= maxScroll - 2;
      if (linkedSection && (Math.abs(linkTop) <= 2 || (atEnd && linkTop >= 0))) {
        setCurrent(linkedSection.id);
        return;
      }

      const section = sections.findLast((item) => item.getBoundingClientRect().top <= readingLine);
      setCurrent(atEnd ? 'contact' : section?.id ?? 'work');
    }

    function updateFromHash() {
      const id = window.location.hash.slice(1);
      if (sectionIds.includes(id)) setCurrent(id);
      else update();
    }

    updateFromHash();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', updateFromHash);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', updateFromHash);
    };
  }, []);

  return current;
}

export function ActionLink({ href, variant = 'primary', arrow = 'right', label, children }) {
  return h('a', { className: `action action--${variant}`, href, 'aria-label': label },
    children,
    arrow && h('span', { className: 'action-arrow', 'aria-hidden': true }, arrow === 'diagonal' ? '↗' : '⟶'),
  );
}

const wordmarkWords = ['morgan', 'curious', 'creative'];

function Wordmark({ profile }) {
  const [active, setActive] = useState(0);
  const resetTimer = useRef(null);
  const touchPress = useRef(false);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  function reset() {
    window.clearTimeout(resetTimer.current);
    setActive(0);
  }

  function reveal(event) {
    if (event.pointerType !== 'mouse') return;
    window.clearTimeout(resetTimer.current);
    const bounds = event.currentTarget.getBoundingClientRect();
    setActive(event.clientX < bounds.left + bounds.width / 2 ? 1 : 2);
  }

  function tap(event) {
    // Preserve the logo's home link; touch users also get a brief word reveal.
    if (touchPress.current && event.detail !== 0) {
      setActive(previous => (previous + 1) % wordmarkWords.length);
      window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setActive(0), 2400);
    }
    touchPress.current = false;
  }

  return h('a', {
    className: 'wordmark',
    href: '#top',
    'aria-label': `${profile.name} home`,
    'data-active': active,
    onPointerMove: reveal,
    onPointerLeave: event => { if (event.pointerType === 'mouse') reset(); },
    onPointerDown: event => { touchPress.current = event.pointerType === 'touch' || event.pointerType === 'pen'; },
    onPointerCancel: () => { touchPress.current = false; },
    onClick: tap,
    onFocus: event => { if (event.currentTarget.matches(':focus-visible')) setActive(1); },
    onBlur: reset,
  },
    h('span', { className: 'wordmark-ink', 'aria-hidden': true },
      h('span', { className: 'wordmark-prefix' }, 'im.'),
      h('span', { className: 'wordmark-suffix' },
        wordmarkWords.map((word, index) => h('span', {
          key: word,
          className: index === active ? 'wordmark-reveal is-active' : 'wordmark-reveal',
        }, word)),
      ),
    ),
  );
}

export function SiteHeader({ profile }) {
  const [open, setOpen] = useState(false);
  const menuButton = useRef(null);
  const current = useCurrentSection();
  const links = [
    { href: '#work', label: 'Work' },
    { href: '#process', label: 'Process' },
    { href: '#about', label: 'About' },
    ...(profile.resumeUrl ? [{ href: profile.resumeUrl, label: 'Résumé' }] : []),
    { href: '#contact', label: 'Contact' },
  ];

  function closeOnEscape(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      menuButton.current.focus();
    }
  }

  function followMenuLink(event) {
    if (!open || !menuButton.current.getClientRects().length ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const href = event.currentTarget.getAttribute('href');
    if (href.startsWith('#')) {
      document.getElementById(href.slice(1))?.focus({ preventScroll: true });
    }
    setOpen(false);
  }

  return h('header', { className: 'shell site-header' },
    h(Wordmark, { profile }),
    h('span', { className: 'masthead-rule', 'aria-hidden': true }),
    h('nav', { className: 'site-nav', 'aria-label': 'Main navigation', onKeyDown: closeOnEscape },
      h('button', {
        className: 'menu-toggle',
        ref: menuButton,
        type: 'button',
        'aria-expanded': open,
        'aria-controls': 'primary-links',
        onClick: () => setOpen(!open),
      }, 'Menu'),
      h('ul', { className: 'nav-links', id: 'primary-links', 'data-open': open || undefined },
        links.map(({ href, label }) => h('li', { key: label },
          h('a', {
            href,
            'aria-current': href === `#${current}` ? 'location' : undefined,
            onClick: followMenuLink,
          }, label),
        )),
      ),
    ),
    h('div', { className: 'masthead-action' },
      h(ActionLink, { href: '#work', arrow: 'diagonal' }, 'View my work'),
    ),
  );
}

export function SectionHeading({ id, eyebrow, title, emphasis, description }) {
  return h('header', { className: 'section-heading' },
    h('div', { className: 'section-kicker' },
      h('span', { className: 'eyebrow' }, eyebrow),
      h('span', { className: 'section-rule', 'aria-hidden': true }),
      h('span', { className: 'rule-star', 'aria-hidden': true }, '✦'),
    ),
    h('div', { className: 'section-title-row' },
      h('h2', { id }, title, ' ', h('em', null, emphasis)),
      description && h('p', null, description),
    ),
  );
}

function ProjectCard({ project }) {
  return h('li', { className: 'project-item' },
    h('article', { className: 'project-card' },
      project.cover && h('div', { className: 'project-cover' },
        h('img', { ...project.cover, loading: 'lazy', decoding: 'async' }),
      ),
      h('div', { className: 'project-body' },
        project.tags.length > 0 && h('ul', { className: 'project-tags', role: 'list', 'aria-label': 'Categories' },
          project.tags.map((tag) => h('li', { key: tag }, tag)),
        ),
        h('h3', null, project.title),
        h('p', null, project.summary),
        project.url && h(ActionLink, {
          href: project.url,
          variant: 'text',
          label: `${project.linkLabel} — ${project.title}`,
        }, project.linkLabel),
      ),
    ),
  );
}

export function ProjectGallery({ projects }) {
  const [category, setCategory] = useState(null);
  const categories = [...new Set(projects.flatMap((project) => project.tags))];
  const visibleProjects = category
    ? projects.filter((project) => project.tags.includes(category))
    : projects;

  return h('div', { className: 'project-gallery' },
    categories.length > 1 && h('div', { className: 'filters', role: 'group', 'aria-label': 'Filter projects' },
      [null, ...categories].map((option) => h('button', {
        key: option ?? 'all-projects',
        type: 'button',
        'aria-pressed': option === category,
        onClick: () => setCategory(option),
      }, option ?? 'All')),
    ),
    h('p', { className: 'visually-hidden', role: 'status' },
      `${visibleProjects.length} ${visibleProjects.length === 1 ? 'project' : 'projects'} shown`,
    ),
    h('ul', { className: 'project-grid', role: 'list', 'data-count': visibleProjects.length },
      visibleProjects.map((project) => h(ProjectCard, { key: project.id, project })),
    ),
  );
}

function ProcessMotif({ name }) {
  return h('span', { className: `process-motif process-motif--${name}`, 'aria-hidden': true },
    h('span'), h('span'),
  );
}

export function ProcessSteps({ steps }) {
  return h('ol', { className: 'process-steps', role: 'list' },
    steps.map(({ title, motif, description }) => h('li', { className: 'process-step', key: title },
      h(ProcessMotif, { name: motif }),
      h('h3', null, title),
      h('p', null, description),
    )),
  );
}
