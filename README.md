# Практическая работа №12 — сайт-портфолио

Адаптивное учебное портфолио на HTML5, CSS3 и JavaScript без фреймворков и сборщика.

## Запуск

Откройте `index.html` в браузере или запустите в корне проекта `python3 -m http.server 8000` и перейдите на http://localhost:8000.

## Структура

- `index.html` — разметка сайта.
- `css/style.css`, `css/style.min.css` — исходные и минифицированные стили.
- `js/script.js`, `js/script.min.js` — исходная и минифицированная логика.
- `assets/images/` — SVG-иллюстрации и favicon.
- `.github/workflows/pages.yml` — публикация сайта через GitHub Actions.

## Возможности

Поиск и фильтрация проектов, добавление и удаление карточек, модальное окно, переключение темы с сохранением, интерактивная таблица и проверка формы обратной связи. Форма показывает результат проверки на странице; серверная отправка не подключена.

Учебные проекты — Quiz App на Flask, Photo Album на PHP, HTML и SQL, ToDo на Python.

## Ссылки

- [GitHub](https://github.com/ayoozhenya/practice12)
- [GitHub Pages](https://ayoozhenya.github.io/practice12/)
- [Figma](https://www.figma.com/design/H4fdmKFVfhBU8Oft1dKtp6)

## Проверки

| Проверка | Результат |
| --- | --- |
| Nu HTML Checker | 0 ошибок, 1 предупреждение о поддержке dialog в проверенной версии |
| Lighthouse Desktop | Performance 100, Accessibility 92, Best Practices 100, SEO 100 |
| Lighthouse Mobile | Performance 99, Accessibility 92, Best Practices 100, SEO 100 |
| Chrome DevTools Console | 0 сообщений |
| JavaScript | node --check без ошибок |
| Браузеры | Chrome, Safari, Firefox и Edge проверены; Firefox и Edge подтверждены студентом |

Повторный Lighthouse 22 декабря 2026 года показал Performance 100 на Desktop и Mobile, Accessibility 92, Best Practices 100 и SEO 100 на обеих версиях. Баллы могут меняться между запусками.

## Figma и публикация

Макет содержит Desktop 1440, Mobile 390, компоненты и спецификацию CSS tokens. На бесплатном тарифе свойства доступны в панели Design; Dev Mode / Inspect требует платного доступа. При повторном обращении Figma вернула HTTP 403.

GitHub Actions публикует только файлы сайта. Паспорт и материалы защиты хранятся локально и в публичный репозиторий не включаются.
