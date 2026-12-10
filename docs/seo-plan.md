# SEO-план

Ниша: окна / остекление, Красноярск. Только органика, без рекламного бюджета.
Стратегия: открыть индексацию → технические разметки → лендинги услуг → контент → off-page.

## Рендеринг

Nuxt 3 SSR — публичные страницы отдаются с HTML. SPA-миграция не нужна.

## Метаданные

Каждая индексируемая страница: уникальные title/description, robots по `indexable`,
абсолютный canonical из `NUXT_PUBLIC_SITE_URL`, OG (`ogLocale ru_RU`, `ogSiteName`,
`ogImage` — на лендингах своё фото), `lang=ru`, favicon, theme-color.
Единая точка — `composables/usePageSeo.ts`.

## Staging / закрытый сайт

`NUXT_PUBLIC_INDEXABLE=false` → `noindex, nofollow` на всех страницах + robots
`Disallow: /` + пустой sitemap. Флаг в **локальном** `.env` (деплой перезатирает
серверный). `deploy.sh` печатает значение и предупреждает, если сайт закрыт.

## Production

`NUXT_PUBLIC_INDEXABLE=true` + `NUXT_PUBLIC_SITE_URL=https://okna-arsenal24.ru`
(apex без www, www → 301 на apex на nginx, HSTS).

## Структура URL

```
/                      главная (гео-секция: районы + пригороды)
/uslugi                хаб услуг (карточки + «как складывается стоимость»)
/uslugi/<slug>         6 лендингов услуг — основной источник органики
/raboty                портфолио с фильтром по категориям
/faq                   вопросы, сгруппированы по темам + ссылки на услуги
/company  /contacts    о компании / контакты (обе с картой)
/privacy  /cookies     index,follow, но вне sitemap
```

Лендинги (`data/services.ts`): `osteklenie-balkonov`, `okna-pvh-v-kvartiru`,
`okna-v-dom`, `laminaciya-okon`, `vhodnye-gruppy`, `osteklenie-proizvodstv`.
Текст 600–1000 слов, уникальные H2-скелеты, свои FAQ и фото, ротация районов —
иначе дубли. Цифры цен брать из `data/faq.ts`, не выдумывать.

## Sitemap / robots

Динамические Nitro-роуты `sitemap.xml` и `robots.txt`. Только канонические
200-страницы; `/privacy`, `/cookies` исключены из sitemap. `lastmod` — статические
даты (`updatedAt` у услуг), не `new Date()`. Исключить `/bot.php`.

## Структурированные данные

Билдеры — `composables/useSchemas.ts`, вставка — `components/JsonLd.vue`.

- Organization + LocalBusiness + WebSite + `hasOfferCatalog` (глобально, `app.vue`)
- BreadcrumbList на всех внутренних
- Service + FAQPage на лендингах услуг, FAQPage на `/faq`, ImageGallery на `/raboty`
- Review + AggregateRating (`components/ReviewsSection.vue`) — **только когда отзывы
  реально есть** в `data/reviews.ts`. Пустой массив → блок и разметка не рендерятся.
  Выдумывать отзывы нельзя.

## Перелинковка

Главная ↔ услуги ↔ работы ↔ FAQ ↔ компания ↔ контакты; CTA на `/#form`;
breadcrumbs; футер (колонка «Услуги»); подписи фото в лайтбоксе → страница услуги;
`serviceSlug` у работ, `worksIds`/`related` у услуг. Каждый лендинг достижим
с главной за ≤2 клика.

## Изображения

Оригиналы в `public/works/`, превью 720px + webp генерит `npm run thumbs`
(`scripts/gen-works-media.mjs`), подключаются через `<picture>` в
`components/WorksGallery.vue` и на лендингах. Порядок добавления — `docs/works-photos.md`.
Hero above-the-fold: `fetchpriority=high`, не lazy; остальное — `loading=lazy`,
обязательно `width`/`height` (CLS) и осмысленный `alt`.

## Производительность

Шрифты Google — `preconnect` + `<link media>` c `display=swap` вместо блокирующего
`@import` (было в `assets/sass/fonts.sass`, удалён). `preconnect` на `mc.yandex.ru`
при включённой Метрике и на `yandex.ru` под картой.

## Аналитика

Яндекс.Метрика (`NUXT_PUBLIC_YANDEX_METRIKA_ID`). Цели в `utils/analytics.ts`:
`form_start` / `form_success` / `form_error`, `cta_hero`, `cta_service` (лендинги),
`contacts_view`, `tel_click` (телефоны в шапке, drawer и футере).
Без ID счётчика цели не пишутся.

## Off-page

См. `docs/offpage-checklist.md`: Яндекс.Бизнес + Google Business Profile, 2ГИС,
Яндекс.Вебмастер + Search Console, отзывы, локальные цитаты.

## Риски

- `.env` локальный перезаписывает серверный: вернувшийся `false` тихо закрывает сайт.
- 301 www включать только когда сертификат покрывает www (`certbot certificates`).
- Дубли лендингов — только при слабой дифференциации текстов.
- Любые цифры (цены, сроки, гарантии) — из `data/faq.ts` / реальных фактов.
