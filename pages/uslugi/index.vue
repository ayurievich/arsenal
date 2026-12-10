<template>
  <section class="page">
    <div class="container">
      <AppBreadcrumbs :items="[{ label: 'Главная', to: '/' }, { label: 'Услуги' }]" />
      <p class="page__label">Услуги</p>
      <h1>Услуги по остеклению в Красноярске</h1>
      <p class="page__lead">
        Остекление квартир, балконов, домов и объектов. Подберём профиль Montblanc и рассчитаем
        стоимость на бесплатном замере. По каждому направлению — отдельная страница с ценами,
        примерами и ответами на вопросы.
      </p>

      <ul class="service-grid">
        <li v-for="svc in SERVICES" :key="svc.slug">
          <NuxtLink :to="`/uslugi/${svc.slug}`" class="service-card">
            <h2 class="service-card__title">{{ svc.name }}</h2>
            <p class="service-card__text">{{ svc.teaser }}</p>
            <span class="service-card__link">Подробнее →</span>
          </NuxtLink>
        </li>
      </ul>

      <h2 class="price-heading">Как складывается стоимость</h2>
      <div class="price-panel">
        <article class="price-block">
          <h3>1. Замер и размеры</h3>
          <p>
            Цена считается по фактическим размерам проёма — поэтому первый шаг всегда бесплатный
            выезд замерщика, а не «цена за метр» из интернета.
          </p>
        </article>
        <article class="price-block">
          <h3>2. Профиль и стеклопакет</h3>
          <p>
            Montblanc Eco Line, Lux Line или Multi Line; одно-, двухкамерный стеклопакет или
            триплекс для шумных улиц. Одностворчатое окно — от 10 500 ₽, двустворчатое —
            от 12 900 ₽.
          </p>
        </article>
        <article class="price-block">
          <h3>3. Комплектация под ключ</h3>
          <p>
            Подоконники, откосы, фурнитура, ламинация, демонтаж и вывоз мусора. Фиксируем состав
            в смете до начала работ — итог не меняется.
          </p>
        </article>
      </div>

      <div class="page__cta">
        <AppButton href="/#form" variant="primary">Бесплатный замер</AppButton>
        <AppButton to="/contacts" variant="secondary">Контакты</AppButton>
      </div>
    </div>

    <JsonLd :data="crumbsSchema" />
  </section>
</template>

<script setup lang="ts">
import { SERVICES } from "~/data/services";

usePageSeo({
  title: "Услуги по остеклению в Красноярске | Окна Арсенал",
  description:
    "Остекление квартир, балконов, домов, коттеджей и производств. Окна с ламинацией. Профили Montblanc. Бесплатный замер. ☎ +7 (962) 072-76-34",
  path: "/uslugi",
});

const crumbsSchema = breadcrumbSchema([
  { label: "Главная", path: "/" },
  { label: "Услуги", path: "/uslugi" },
]);
</script>

<style scoped lang="scss">
.page {
  padding: 32px 0 64px;
  background: var(--color-bg);
}

.container {
  max-width: var(--container);
  margin: 0 auto;
  padding: 0 var(--container-pad);
}

.page__label {
  margin: 0 0 8px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-warm);
}

h1 {
  margin: 0 0 12px;
  font-size: clamp(1.75rem, 3.5vw, 2.6rem);
  line-height: 1.1;
  color: var(--color-ink);
}

.page__lead {
  margin: 0 0 32px;
  max-width: 52ch;
  color: var(--color-text-muted);
  line-height: 1.55;
  font-size: 1.0625rem;
}

.service-grid {
  list-style: none;
  margin: 0 0 48px;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
}

.service-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 24px;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  text-decoration: none;
  transition: border-color var(--motion-base) ease, transform var(--motion-fast) ease;

  &:hover,
  &:focus-visible {
    border-color: var(--color-accent);
    transform: translateY(-2px);
  }
}

.service-card__title {
  margin: 0 0 10px;
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-ink);
  text-transform: none;
}

.service-card__text {
  margin: 0 0 16px;
  color: var(--color-text-muted);
  line-height: 1.5;
  font-size: 0.9375rem;
  flex: 1;
}

.service-card__link {
  color: var(--color-accent);
  font-weight: 600;
  font-size: 0.9375rem;
}

.price-heading {
  margin: 0 0 16px;
  font-family: var(--font-display);
  font-size: clamp(1.3rem, 2.5vw, 1.7rem);
  font-weight: 600;
  color: var(--color-ink);
  text-transform: none;
}

.price-panel {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  margin-bottom: 32px;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
}

.price-block {
  padding: 24px;
  border-right: 1px solid var(--color-border);

  &:last-child {
    border-right: 0;
  }

  @media (max-width: 860px) {
    border-right: 0;
    border-bottom: 1px solid var(--color-border);

    &:last-child {
      border-bottom: 0;
    }
  }

  h3 {
    margin: 0 0 10px;
    font-size: 1rem;
    font-weight: 700;
    color: var(--color-ink);
  }

  p {
    margin: 0;
    color: var(--color-text-muted);
    line-height: 1.55;
    font-size: 0.9375rem;
  }
}

.page__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
