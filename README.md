# Creative Family Studio — Landing

Лендинг для Creative Family Studio (семья художников, Украина → Нидерланды).
Экспортирован из Claude Design и очищен для standalone-хостинга.

## Стек
Чистый HTML / CSS / vanilla JS. Без сборки, без зависимостей.

## Запуск локально
Нужен любой статический сервер (просто открыть файл через `file://` тоже работает,
но сервер надёжнее — корректные пути и шрифты).

```bash
# Python (есть на Fedora по умолчанию)
python3 -m http.server 8000
# → открыть http://localhost:8000
```

Или расширение Live Server в VS Code → правый клик по `index.html` → Open with Live Server.

## Структура
```
index.html        # разметка
cfs/styles.css    # стили
cfs/app.js        # интерактив (галерея, лайтбокс, фильтры, форма)
```

## Заметки
- Изображения галереи — заглушки с Unsplash (CDN), не реальные работы художников.
  Для боевого сайта заменить на реальные картины.
- Контактный email восстановлен из Cloudflare-обфускации: creativefamily.nl@gmail.com
- Панель «крутилок» из Claude Design (tweaks) удалена как редакторский слой.
