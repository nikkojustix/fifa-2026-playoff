# Плей-офф ЧМ-2026 — чистая версия

Файлы:
- `index.html` — чистая HTML-разметка.
- `styles.css` — вся стилизация.
- `script.js` — данные матчей, логика сетки, авторизация Supabase, сохранение результатов, автовыбор победителя, серия пенальти.
- `supabase-schema.sql` — таблица и RLS-политики для Supabase.

Функционал:
- горизонтальная турнирная сетка;
- флаги сборных;
- ручной выбор победителя кликом;
- автовыбор победителя по основному счёту;
- при ничьей появляются поля пенальти рядом со счётом;
- автовыбор победителя по пенальти;
- автоматическое заполнение следующих раундов;
- расписание перенесено под сетку;
- фильтр расписания по стадиям.
- публичный просмотр результатов;
- редактирование и сохранение результатов только после авторизации Supabase.

## Supabase + GitHub Pages

1. Создайте проект в Supabase.
2. Выполните SQL из `supabase-schema.sql` в Supabase SQL Editor.
3. Создайте пользователя в Supabase Auth или включите email/password signup.
4. В `script.js` замените:
   - `https://YOUR_PROJECT_REF.supabase.co` на Project URL;
   - `YOUR_SUPABASE_ANON_KEY` на anon public key.
5. Опубликуйте `index.html`, `styles.css`, `script.js`, `img/` и `supabase-schema.sql` в репозитории GitHub Pages.

Anon key можно хранить в публичном фронтенде: запись защищают RLS-политики Supabase.

Для Codex:
- точки входа: `index.html`, `styles.css`, `script.js`;
- данные команд и матчей находятся в начале `script.js`;
- раскладка матчей находится в объекте `matchGrid`;
- стили карточек матчей находятся в секциях `.match`, `.team`, `.score`, `.shootout-score`;
- стили нижнего расписания — `.schedule`, `.schedule-list`, `.schedule-item`.
