'use strict';

const DATA_URL = 'data/portfolio.json';

const byId = (id) => document.getElementById(id);

function makeElement(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function makeLink(text, url, className) {
  const link = makeElement('a', text, className);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

function makeChips(items) {
  const list = makeElement('ul', '', 'chips');
  items.forEach((item) => {
    list.appendChild(makeElement('li', item, 'chip'));
  });
  return list;
}

async function loadPortfolio() {
  const status = byId('status');
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error('Server responded with ' + response.status);
    }
    const data = await response.json();
    renderPortfolio(data);
    status.hidden = true;
    byId('main').hidden = false;
    setupTheme();
    setupMenu();
    setupFilter();
    setupBackToTop();
  } catch (error) {
    status.className = 'status error';
    status.textContent = 'Could not load portfolio data. Check that data/portfolio.json exists and is valid JSON, then refresh the page. (' + error.message + ')';
  }
}

function renderPortfolio(data) {
  renderHero(data.personalInfo);
  renderAbout(data.personalInfo);
  renderSkills(data.skills);
  renderProjects(data.projects);
  renderEducation(data.education);
  renderContact(data.personalInfo, data.socialLinks);
  renderNav();
  renderFooter(data.personalInfo, data.footer);
}

function renderHero(info) {
  document.title = info.fullName + ' | ' + info.role;
  byId('brand').textContent = info.fullName;
  byId('heroRole').textContent = info.role;
  byId('heroName').textContent = info.fullName;
  byId('heroTagline').textContent = info.tagline;
  const button = byId('heroCta');
  button.textContent = info.ctaText;
  button.href = info.ctaLink;
  const image = byId('heroImage');
  image.src = info.profileImage;
  image.alt = info.profileImageAlt;
}

function renderAbout(info) {
  const left = makeElement('div');
  info.about.forEach((paragraph) => {
    left.appendChild(makeElement('p', paragraph));
  });
  left.appendChild(makeElement('p', info.goals));

  const right = makeElement('div');
  right.appendChild(makeElement('h3', 'Interests'));
  right.appendChild(makeChips(info.interests));

  const box = byId('aboutBody');
  box.textContent = '';
  box.appendChild(left);
  box.appendChild(right);
}

function renderSkills(skills) {
  const grid = byId('skillsGrid');
  grid.textContent = '';
  skills.forEach((skill) => {
    const card = makeElement('article', '', 'card');
    card.appendChild(makeElement('h3', skill.category));
    card.appendChild(makeChips(skill.items));
    grid.appendChild(card);
  });
}

function renderProjects(projects) {
  const grid = byId('projectsGrid');
  grid.textContent = '';
  projects.forEach((project) => {
    const card = makeElement('article', '', 'card project-card');
    card.dataset.tech = project.technologies.join(',');

    const image = makeElement('img');
    image.src = project.image;
    image.alt = project.imageAlt || project.title;
    image.loading = 'lazy';
    image.width = 640;
    image.height = 400;

    const body = makeElement('div', '', 'project-body');
    body.appendChild(makeElement('h3', project.title));
    body.appendChild(makeElement('p', project.description));
    body.appendChild(makeChips(project.technologies));

    const links = makeElement('div', '', 'project-links');
    if (project.demo) {
      links.appendChild(makeLink('Live demo', project.demo, 'btn'));
      links.appendChild(makeLink('Source code', project.link, 'btn btn-outline'));
    } else {
      links.appendChild(makeLink('View project', project.link, 'btn'));
    }
    body.appendChild(links);

    card.appendChild(image);
    card.appendChild(body);
    grid.appendChild(card);
  });
  renderFilters(projects);
}

function renderFilters(projects) {
  const box = byId('projectFilters');
  box.textContent = '';
  const technologies = ['All'];
  projects.forEach((project) => {
    project.technologies.forEach((tech) => {
      if (!technologies.includes(tech)) {
        technologies.push(tech);
      }
    });
  });
  technologies.forEach((tech) => {
    const button = makeElement('button', tech, 'filter-btn');
    button.type = 'button';
    button.dataset.filter = tech;
    button.setAttribute('aria-pressed', tech === 'All' ? 'true' : 'false');
    box.appendChild(button);
  });
}

function renderEducation(education) {
  const list = byId('eduList');
  list.textContent = '';
  education.forEach((item) => {
    const card = makeElement('article', '', 'card');
    card.appendChild(makeElement('h3', item.program));
    let line = item.institution;
    if (item.years) {
      line = line + ' · ' + item.years;
    }
    card.appendChild(makeElement('p', line, 'years'));
    card.appendChild(makeElement('p', item.description));
    list.appendChild(card);
  });
}

function renderContact(info, socialLinks) {
  const email = byId('contactEmail');
  email.textContent = '';
  const emailLink = makeElement('a', info.email);
  emailLink.href = 'mailto:' + info.email;
  email.appendChild(emailLink);

  const list = byId('socialList');
  list.textContent = '';
  socialLinks.forEach((item) => {
    const row = makeElement('li');
    row.appendChild(makeLink(item.label, item.url));
    list.appendChild(row);
  });
}

function renderNav() {
  const sections = [
    ['about', 'About'],
    ['skills', 'Skills'],
    ['projects', 'Projects'],
    ['education', 'Education'],
    ['contact', 'Contact']
  ];
  const list = byId('navList');
  list.textContent = '';
  sections.forEach((section) => {
    const row = makeElement('li');
    const link = makeElement('a', section[1]);
    link.href = '#' + section[0];
    row.appendChild(link);
    list.appendChild(row);
  });
}

function renderFooter(info, footer) {
  let text = '© ' + new Date().getFullYear() + ' ' + info.fullName + '.';
  if (footer && footer.text) {
    text = text + ' ' + footer.text;
  }
  byId('footerText').textContent = text;
}

function setupTheme() {
  const root = document.documentElement;
  const button = byId('themeToggle');

  function applyTheme(mode) {
    root.dataset.theme = mode;
    button.textContent = mode === 'dark' ? 'Light' : 'Dark';
    button.setAttribute('aria-label', 'Switch to ' + (mode === 'dark' ? 'light' : 'dark') + ' mode');
    try {
      localStorage.setItem('theme', mode);
    } catch (error) {}
  }

  let saved = 'dark';
  try {
    saved = localStorage.getItem('theme') || 'dark';
  } catch (error) {}
  applyTheme(saved);

  button.addEventListener('click', () => {
    applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  });
}

function setupMenu() {
  const nav = byId('siteNav');
  const toggle = byId('menuToggle');

  function setOpen(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  toggle.addEventListener('click', () => {
    setOpen(!nav.classList.contains('open'));
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
}

function setupFilter() {
  byId('projectFilters').addEventListener('click', (event) => {
    const button = event.target.closest('.filter-btn');
    if (!button) return;
    const tech = button.dataset.filter;

    document.querySelectorAll('.filter-btn').forEach((other) => {
      other.setAttribute('aria-pressed', other === button ? 'true' : 'false');
    });

    let shown = 0;
    document.querySelectorAll('.project-card').forEach((card) => {
      const matches = tech === 'All' || card.dataset.tech.split(',').includes(tech);
      card.hidden = !matches;
      if (matches) shown++;
    });
    byId('noResults').hidden = shown > 0;
  });
}

function setupBackToTop() {
  const button = byId('toTop');
  window.addEventListener('scroll', () => {
    button.hidden = window.scrollY < 400;
  });
  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

document.addEventListener('DOMContentLoaded', loadPortfolio);
