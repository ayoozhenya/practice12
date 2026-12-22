// Содержимое карточек соответствует учебным проектам автора.
const projects = [
  { id: 'quiz-app', title: 'Quiz App', type: 'Веб-приложение', category: 'Flask', image: 'assets/images/quiz-app.svg', alt: 'Учебный интерфейс приложения-викторины Quiz App', description: 'Приложение викторин на Flask с регистрацией, ролями, созданием викторин и таблицей результатов.', tags: ['Flask', 'Python', 'SQL'] },
  { id: 'photo-album', title: 'Photo Album', type: 'Учебный проект', category: 'PHP', image: 'assets/images/photo-album.svg', alt: 'Учебная сетка фотографий проекта Photo Album', description: 'Учебный проект на PHP, HTML и SQL. Практика вёрстки страниц и работы с данными.', tags: ['PHP', 'HTML', 'SQL'] },
  { id: 'todo', title: 'ToDo', type: 'Консольное приложение', category: 'Python', image: 'assets/images/todo.svg', alt: 'Список задач в консольном приложении ToDo на Python', description: 'Консольное приложение на Python для практики базовой логики и организации списка задач.', tags: ['Python'] }
];

const projectList = document.querySelector('#project-list');
const searchInput = document.querySelector('#project-search');
const emptyState = document.querySelector('#empty-state');
const dialog = document.querySelector('#project-dialog');
const contactForm = document.querySelector('#contact-form');
const contactSubmit = contactForm.querySelector('button[type="submit"]');
const contactFeedback = document.querySelector('#form-feedback');
const projectForm = document.querySelector('#project-form');
const projectSubmit = projectForm.querySelector('button[type="submit"]');
const projectFeedback = document.querySelector('#project-feedback');
let activeFilter = 'all';
let customProjectCount = 0;

function createTag(label) {
  const tag = document.createElement('span');
  tag.classList.add('tag');
  tag.textContent = label;
  return tag;
}

// Создаём карточку проекта из данных и добавляем в неё кнопки.
function createProjectCard(project) {
  const card = document.createElement('article');
  card.classList.add('project-card');
  card.dataset.projectId = project.id;
  card.dataset.category = project.category;

  const image = document.createElement('img');
  image.classList.add('project-image');
  image.src = project.image;
  image.alt = project.alt;
  image.loading = 'lazy';

  const content = document.createElement('div');
  content.classList.add('project-content');
  const overline = document.createElement('div');
  overline.classList.add('project-overline');
  const type = document.createElement('span');
  type.textContent = project.type;
  const number = document.createElement('span');
  number.textContent = project.number || 'НОВЫЙ';
  overline.append(type, number);

  const title = document.createElement('h3');
  title.textContent = project.title;
  const description = document.createElement('p');
  description.textContent = project.description;
  const tags = document.createElement('div');
  tags.classList.add('tag-list');
  project.tags.forEach((tag) => tags.append(createTag(tag)));

  const actions = document.createElement('div');
  actions.classList.add('card-actions');
  const details = document.createElement('button');
  details.type = 'button';
  details.classList.add('card-action');
  details.dataset.action = 'details';
  details.textContent = 'Подробнее →';
  const remove = document.createElement('button');
  remove.type = 'button';
  remove.classList.add('card-action', 'card-delete');
  remove.dataset.action = 'remove';
  remove.setAttribute('aria-label', `Удалить проект «${project.title}»`);
  remove.textContent = 'Удалить';
  actions.append(details, remove);
  content.append(overline, title, description, tags, actions);
  card.append(image, content);
  return card;
}

function updateProjectCount() {
  const count = projectList.querySelectorAll('.project-card').length;
  document.querySelector('#project-count').textContent = String(count);
}

// Показываем карточки, которые подходят под поиск и фильтр.
function renderProjects() {
  const query = searchInput.value.trim().toLocaleLowerCase('ru');
  let visibleCount = 0;
  projectList.querySelectorAll('.project-card').forEach((card) => {
    const matchesFilter = activeFilter === 'all' || card.dataset.category === activeFilter;
    const matchesSearch = card.textContent.toLocaleLowerCase('ru').includes(query);
    const isVisible = matchesFilter && matchesSearch && !card.classList.contains('is-project-hidden');
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });
  emptyState.hidden = visibleCount > 0;
  updateProjectCount();
  updateTableControls();
}

// Синхронизируем кнопки таблицы с видимостью карточек.
function updateTableControls() {
  document.querySelectorAll('tbody tr[data-project]').forEach((row) => {
    const card = projectList.querySelector(`[data-project-id="${row.dataset.project}"]`);
    const button = row.querySelector('.row-toggle');
    const status = row.querySelector('.table-status');
    button.disabled = !card;
    if (!card) {
      row.classList.add('is-inactive');
      button.textContent = 'Недоступен';
      status.textContent = 'Удалён';
      return;
    }
    const isHidden = card.classList.contains('is-project-hidden');
    row.classList.toggle('is-inactive', isHidden);
    button.textContent = isHidden ? 'Показать' : 'Скрыть';
    status.textContent = isHidden ? 'Скрыт' : 'Учебный';
  });
}

projects.forEach((project, index) => {
  project.number = `0${index + 1} / 03`;
  projectList.append(createProjectCard(project));
});
updateProjectCount();

// Обрабатываем просмотр и удаление карточек одним обработчиком.
projectList.addEventListener('click', (event) => {
  const action = event.target.closest('button[data-action]');
  if (!action) return;
  const card = action.closest('.project-card');
  const project = projects.find((item) => item.id === card.dataset.projectId);
  if (action.dataset.action === 'remove') {
    card.remove();
    if (project) projects.splice(projects.indexOf(project), 1);
    renderProjects();
    return;
  }
  if (!project) return;
  document.querySelector('#dialog-type').textContent = project.type;
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('#dialog-description').textContent = project.description;
  const dialogTags = document.querySelector('#dialog-tags');
  dialogTags.replaceChildren();
  project.tags.forEach((tag) => dialogTags.append(createTag(tag)));
  dialog.showModal();
});

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && dialog.open) dialog.close();
});

// При выборе фильтра обновляем активную кнопку и список.
document.querySelectorAll('.filter-button').forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll('.filter-button').forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle('is-active', isActive);
      filterButton.setAttribute('aria-pressed', String(isActive));
    });
    renderProjects();
  });
});
searchInput.addEventListener('input', renderProjects);

projectForm.addEventListener('input', () => {
  projectFeedback.textContent = '';
  projectFeedback.className = 'project-form-feedback';
  projectSubmit.disabled = !projectForm.checkValidity();
});
projectForm.addEventListener('change', () => {
  projectSubmit.disabled = !projectForm.checkValidity();
});
// Проверяем форму и создаём новую карточку без перезагрузки.
projectForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!projectForm.checkValidity()) {
    projectFeedback.textContent = 'Заполните название, технологию и описание проекта.';
    projectFeedback.classList.add('is-error');
    projectForm.reportValidity();
    projectSubmit.disabled = !projectForm.checkValidity();
    return;
  }
  customProjectCount += 1;
  const data = new FormData(projectForm);
  const title = String(data.get('title')).trim();
  const category = String(data.get('technology'));
  const description = String(data.get('description')).trim();
  const project = {
    id: `custom-${customProjectCount}`,
    title,
    type: 'Добавлен вручную',
    category,
    image: 'assets/images/todo.svg',
    alt: `Иллюстрация карточки учебного проекта «${title}»`,
    description,
    tags: [category],
    number: 'НОВЫЙ'
  };
  projects.push(project);
  projectList.append(createProjectCard(project));
  projectForm.reset();
  projectSubmit.disabled = true;
  projectFeedback.textContent = `Карточка «${title}» добавлена.`;
  projectFeedback.classList.add('is-success');
  activeFilter = 'all';
  document.querySelectorAll('.filter-button').forEach((button) => {
    const isActive = button.dataset.filter === 'all';
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
  searchInput.value = '';
  renderProjects();
});

const themeButton = document.querySelector('.theme-toggle');
// Переключаем тему и сохраняем выбор в браузере.
function setTheme(isDark) {
  document.body.classList.toggle('theme-dark', isDark);
  themeButton.setAttribute('aria-pressed', String(isDark));
  themeButton.setAttribute('aria-label', isDark ? 'Включить светлую тему' : 'Включить тёмную тему');
  try { localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light'); } catch (error) { /* Хранилище может быть отключено браузером. */ }
}
try { setTheme(localStorage.getItem('portfolio-theme') === 'dark'); } catch (error) { setTheme(false); }
themeButton.addEventListener('click', () => setTheme(!document.body.classList.contains('theme-dark')));

// Строки таблицы можно выделять мышью или клавиатурой.
document.querySelectorAll('tbody tr:not(.group-row)').forEach((row) => {
  row.setAttribute('aria-pressed', 'false');
  const toggleSelection = () => {
    const selected = row.classList.toggle('is-selected');
    row.setAttribute('aria-pressed', String(selected));
  };
  row.addEventListener('click', (event) => {
    if (!event.target.closest('.row-toggle')) toggleSelection();
  });
  row.addEventListener('keydown', (event) => {
    if (event.target === row && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      toggleSelection();
    }
  });
});
document.querySelectorAll('.row-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const row = button.closest('tr');
    const linkedCard = projectList.querySelector(`[data-project-id="${row.dataset.project}"]`);
    if (!linkedCard) return;
    const isHidden = !linkedCard.classList.contains('is-project-hidden');
    linkedCard.classList.toggle('is-project-hidden', isHidden);
    renderProjects();
  });
});
updateTableControls();

function updateContactSubmitState() {
  contactSubmit.disabled = !contactForm.checkValidity();
}
contactForm.addEventListener('input', () => {
  contactFeedback.textContent = '';
  contactFeedback.className = 'form-feedback';
  updateContactSubmitState();
});
contactForm.addEventListener('change', updateContactSubmitState);
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    contactFeedback.textContent = 'Проверьте обязательные поля и формат email.';
    contactFeedback.classList.add('is-error');
    contactForm.reportValidity();
    updateContactSubmitState();
  } else {
    contactFeedback.textContent = 'Спасибо! Форма заполнена корректно. Для отправки подключите почтовый сервис.';
    contactFeedback.classList.add('is-success');
    contactForm.reset();
    updateContactSubmitState();
  }
});
