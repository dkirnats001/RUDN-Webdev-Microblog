INSERT INTO users (email, display_name) VALUES
  ('anna@example.com', 'Анна'),
  ('boris@example.com', 'Борис'),
  ('vera@example.com', 'Вера');

INSERT INTO posts (title, body, author_id) VALUES
  ('Первый пост', 'Привет, микроблог!', 1),
  ('Express и маршруты', 'Сегодня добавил GET /users.', 2),
  ('Заметки о SQL', 'Разбираюсь с JOIN.', 3),
  ('Ошибки в Express', 'Как обрабатывать ошибки?', 2),
  ('Выходные', 'Кто идёт в парк?', 1);

INSERT INTO comments (post_id, author_id, body) VALUES
  (1, 2, 'Привет!'),
  (1, 3, 'Добро пожаловать!'),
  (2, 1, 'Жду продолжения.'),
  (3, 2, 'Попробуй LEFT JOIN.'),
  (4, 3, 'Добавь middleware для ошибок.');
