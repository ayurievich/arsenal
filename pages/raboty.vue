<template>
  <section class="page">
    <div class="container">
      <AppBreadcrumbs :items="[{ label: 'Главная', to: '/' }, { label: 'Наши работы' }]" />
      <p class="page__label">Портфолио</p>
      <h1>Наши работы в Красноярске</h1>
      <p class="page__lead">
        Реальные объекты: панорамное остекление, входные группы, окна в срубах и каркасных домах.
        Нажмите на фото, чтобы открыть в полном размере.
      </p>

      <div class="works-filters" role="group" aria-label="Фильтр работ по категориям">
        <button
          v-for="f in FILTERS"
          :key="f.value"
          type="button"
          class="works-filters__chip"
          :class="{ 'is-active': activeFilter === f.value }"
          :aria-pressed="activeFilter === f.value"
          @click="activeFilter = f.value"
        >
          {{ f.label }}
        </button>
      </div>

      <WorksGallery :items="filteredWorks" />

      <h2 class="works-heading">Как мы ведём объект</h2>
      <div class="works-text">
        <p>
          Каждый объект ведёт один специалист: от звонка и замера до сдачи работы. Замерщик
          приезжает бесплатно, фиксирует размеры и сразу считает смету — вы видите итоговую
          стоимость до подписания договора.
        </p>
        <p>
          Конструкции изготавливаем на собственном производстве в Красноярске (Затонская, 44/2),
          поэтому сроки предсказуемы: от 2 недель, а монтаж готовых окон обычно занимает один день.
          Бригада работает по ГОСТу: пароизоляционные ленты, пропенка швов, откосы и подоконники —
          и убирает за собой. На монтаж даём гарантию 1 год.
        </p>
        <p>
          На фотографиях — реальные объекты Красноярска и края: панорамные фасады, срубы на сваях,
          входные группы магазинов, ламинация под дерево и графит. Нажмите на фото, чтобы открыть
          его в полном размере и перейти к соответствующей услуге.
        </p>
      </div>

      <div class="page__cta">
        <AppButton href="/#form" variant="primary">Бесплатный замер</AppButton>
        <AppButton to="/uslugi" variant="secondary">Услуги</AppButton>
      </div>
    </div>

    <JsonLd :data="schemas" />
  </section>
</template>

<script setup lang="ts">
import { WORKS } from "~/data/works";

const CATEGORY_LABELS: Record<string, string> = {
  doma: "Дома и коттеджи",
  balkony: "Балконы и лоджии",
  dveri: "Двери и входные группы",
  laminaciya: "Ламинация",
};

// Показываем только те категории, где реально есть фото — фильтр не должен вести в пустоту
const FILTERS = [
  { value: "all", label: "Все работы" },
  ...Object.entries(CATEGORY_LABELS)
    .filter(([cat]) => WORKS.some((w) => w.category === cat))
    .map(([value, label]) => ({ value, label })),
];

const activeFilter = ref<string>("all");
const filteredWorks = computed(() =>
  activeFilter.value === "all"
    ? WORKS
    : WORKS.filter((w) => w.category === activeFilter.value),
);

usePageSeo({
  title: "Наши работы — остекление в Красноярске | Окна Арсенал",
  description:
    "Фото работ «Окна Арсенал»: панорамные окна, двери ПВХ, остекление домов и срубов в Красноярске и крае. ☎ +7 (962) 072-76-34",
  path: "/raboty",
});

const schemas = computed<Record<string, unknown>[]>(() => {
  const siteUrl = useSiteUrl();
  const list: Record<string, unknown>[] = [];
  const crumbs = breadcrumbSchema([
    { label: "Главная", path: "/" },
    { label: "Наши работы", path: "/raboty" },
  ]);
  if (crumbs) list.push(crumbs);
  if (siteUrl) {
    list.push({
      "@context": "https://schema.org",
      "@type": "ImageGallery",
      name: "Наши работы — Окна Арсенал",
      description: "Портфолио остекления объектов в Красноярске",
      url: absoluteUrl("/raboty"),
      image: WORKS.map((item) => absoluteUrl(item.src)),
    });
  }
  return list;
});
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

.works-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 28px;
}

.works-filters__chip {
  padding: 10px 18px;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text-muted);
  font: 600 0.875rem/1.2 var(--font-sans);
  cursor: pointer;
  transition: border-color var(--motion-fast) ease, color var(--motion-fast) ease;

  &:hover,
  &:focus-visible {
    border-color: var(--color-accent);
    color: var(--color-accent);
  }

  &.is-active {
    background: var(--color-accent);
    border-color: var(--color-accent);
    color: #fff;
  }
}

.works-heading {
  margin: 48px 0 16px;
  font-family: var(--font-display);
  font-size: clamp(1.3rem, 2.5vw, 1.7rem);
  font-weight: 600;
  color: var(--color-ink);
  text-transform: none;
}

.works-text {
  max-width: 68ch;

  p {
    margin: 0 0 14px;
    color: var(--color-text-muted);
    line-height: 1.6;
  }
}

.page__cta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: var(--gap5);
}
</style>
