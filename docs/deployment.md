# Развёртывание и откат

Домен `okna-arsenal24.ru` подключён, сайт **открыт для индексации**
(`NUXT_PUBLIC_INDEXABLE=true`). Деплой — `./deploy.sh '<password>'`.

## Важно про .env

`deploy.sh` при каждом деплое **перезатирает `.env` на сервере локальным
`.env`**. Поэтому все значения (включая `NUXT_PUBLIC_INDEXABLE`) менять
в локальном `.env`, а не на сервере — иначе следующий деплой откатит их назад.

Скрипт деплоя печатает значения не-секретных переменных и предупреждает,
если `NUXT_PUBLIC_INDEXABLE != true` — сайт закроется от поисковиков.

Ключевые переменные локального `.env`:

| Переменная | Значение |
| --- | --- |
| `NUXT_PUBLIC_SITE_URL` | `https://okna-arsenal24.ru` |
| `NUXT_PUBLIC_INDEXABLE` | `true` (false → noindex + `Disallow: /` + пустой sitemap) |
| `NUXT_PUBLIC_YANDEX_METRIKA_ID` | ID счётчика Метрики (пусто → аналитика не пишется) |
| `TELEGRAM_BOT_TOKEN` | секрет, форма заявки |

## Деплой

```bash
./deploy.sh '<password>'
```

Делает: `git reset --hard origin/main` → копирование `.env` → `npm ci` →
`npm run build` → `pm2 restart arsenal` → проверка ключей env.

## После деплоя — быстрая проверка

```bash
curl -s  https://okna-arsenal24.ru/robots.txt           # Allow: / + ссылка на sitemap
curl -s  https://okna-arsenal24.ru/sitemap.xml | head   # непустой, все URL на apex
curl -sI https://www.okna-arsenal24.ru/ | head -3       # 301 на https://okna-arsenal24.ru
curl -s  https://okna-arsenal24.ru/ | grep -o 'noindex' # пусто = индексация открыта
curl -sI https://okna-arsenal24.ru/netu/                # 404 (русская страница ошибки)
```

Статусы 200 ожидаются на `/`, `/uslugi`, всех `/uslugi/<slug>`, `/raboty`,
`/faq`, `/company`, `/contacts`.

## Nginx

[nginx-arsenal.conf](../nginx-arsenal.conf): apex + www на 80/443, www → 301 на apex,
HSTS (без `includeSubDomains`), `X-Content-Type-Options: nosniff`, catch-all `444`
для запросов без нашего Host. Проверять конфиг до перезагрузки:

```bash
sudo nginx -t && sudo systemctl reload nginx
sudo certbot certificates   # сертификат должен покрывать apex и www
```

## Откат

Прежний релиз: `git reset --hard <commit>` на сервере + `npm ci && npm run build &&
pm2 restart arsenal`. `.env` при откате не трогать.

## Локальные команды

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
npm run thumbs   # после добавления фото в public/works (docs/works-photos.md)
```
