Сервер для статической раздачи HTML-страниц инструментов, их метаданных и ассетов. Написан на `Bun` для [envell.duckdns.org](https://envell.duckdns.org).

## Структура проекта

Сервер предполагает следующую структуру папок:

```
instruments/
├── index/
│   └── index.html          # Главная страница
├── instrument-1/
│   ├── index.html          # Страница инструмента
│   ├── logo.png            # Логотип (опционально)
│   ├── metadata.json       # Метаданные (опционально)
│   └── assets/             # Статические файлы (стили, скрипты)
│       └── styles.css
└── instrument-2/
    ├── index.html
    ├── logo.png
    └── assets/
        └── script.js
```

## API

### `/api`

- **`/instruments`** — возвращает массив `Instrument[]` c данными об инструментах.

### `/assets`

- **`/*`** — возвращает статические файлы из папки `assets` текущего инструмента. Папка назначения определяется по заголовку `Referer`.

### `/logo`

- **`/:instrument`** — возвращает `logo.png` из папки указанного инструмента.

### `/`

- **`/`** — возвращает `index.html` из папки `instruments/index`.
- **`/:instrument`** — возвращает `index.html` из папки `instruments/:instrument`. Если страница не найдена, выполняется редирект на `/`.

## Пример метаданных (`metadata.json`)

```json
  {
    "name": "Название инструмента",
    "description": "Описание",
    "tags": ["тег1", "тег2"]
  }
```

## Запуск

```bash
bun install
bun start:prod 
```