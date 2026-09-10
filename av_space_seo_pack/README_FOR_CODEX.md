# README FOR CODEX

> Служебный каталог. Не загружать `av_space_seo_pack` на публичный хостинг.

Внедрить SEO в существующий сайт `a-v.space`, НЕ меняя текущий визуальный дизайн, анимации и структуру карточек.

## Обязательно
- Канонический хост: `https://www.a-v.space`
- Не выдумывать телефон, email, адрес, часы работы, рейтинг.
- Не делать keyword stuffing.
- Не добавлять формы, блог, FAQ и отзывы.
- Сохранить responsive и все текущие анимации.

## В `<head>` индексируемых страниц
Добавить/обновить:
```html
<title>...</title>
<meta name="description" content="...">
<link rel="canonical" href="...">
<meta name="robots" content="index,follow">
<meta property="og:type" content="website">
<meta property="og:site_name" content="AV">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta property="og:url" content="...">
<meta property="og:image" content="https://www.a-v.space/assets/house-dark-hero-wide.webp">
```

Для `works.html` и `contacts.html` временно:
```html
<meta name="robots" content="noindex,follow">
```

## H1
На каждой странице один реальный H1.

Главная:
`Установка систем безопасности в Калининграде`

VIDEO:
`Установка видеонаблюдения в Калининграде`

ACCESS:
`Установка СКУД в Калининграде`

INTERCOM:
`Установка видеодомофонов в Калининграде`

SECURITY:
`Монтаж охранных систем в Калининграде`

Большие визуальные VIDEO / ACCESS / INTERCOM / SECURITY можно оставить, но не как единственный H1.

## Технически
Положить `robots.txt` и `sitemap.xml` в корень сайта.

В `robots.txt` добавить `Clean-param` для UTM-меток Яндекса. Если служебный
каталог всё же оказался на хостинге, закрыть `/av_space_seo_pack/`, а затем
удалить каталог с сервера.

Проверить редиректы:
- `https://a-v.space/*` -> 301 -> `https://www.a-v.space/*`
- `http://a-v.space/*` -> 301 -> `https://www.a-v.space/*`
- `http://www.a-v.space/*` -> 301 -> `https://www.a-v.space/*`

Избегать цепочек редиректов.

## После деплоя
Проверить:
- `/robots.txt`
- `/sitemap.xml`
- canonical на всех страницах
- HTTP 200 на индексируемых страницах
- отсутствие `noindex` на `/`, `/video.html`, `/access.html`, `/intercom.html`, `/security.html`

## Требует данных владельца
- ID счётчика Яндекс Метрики;
- коды подтверждения Яндекс Вебмастера и Google Search Console;
- настройка 301-редиректов выполняется на стороне хостинга.
