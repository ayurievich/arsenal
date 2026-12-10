<template>
  <section class="page">
    <div class="container">
      <AppBreadcrumbs :items="[{ label: 'Главная', to: '/' }, { label: 'Вопрос-ответ' }]" />
      <p class="page__label">FAQ</p>
      <h1>Вопросы об окнах ПВХ и монтаже</h1>
      <p class="page__lead">
        Ответы на частые вопросы о сроках, уходе, остеклении балконов, оплате и гарантии.
        Не нашли свой вопрос — позвоните или напишите, ответим лично.
      </p>

      <div v-for="group in groups" :key="group.category" class="faq-group">
        <h2 class="faq-group__title">{{ group.category }}</h2>
        <div class="faq-list">
          <div
            v-for="item in group.items"
            :key="item.question"
            class="faq-item"
            :class="{ 'is-open': openIndex === item.question }"
          >
            <h3 class="faq-item__heading">
              <button
                type="button"
                class="faq-question"
                :id="`faq-btn-${item.question.slice(0, 12)}`"
                :aria-expanded="openIndex === item.question"
                :aria-controls="`faq-panel-${item.question.slice(0, 12)}`"
                @click="toggle(item.question)"
              >
                <span class="faq-question__text">{{ item.question }}</span>
                <span class="faq-question__icon" aria-hidden="true">{{
                  openIndex === item.question ? "−" : "+"
                }}</span>
              </button>
            </h3>
            <div
              :id="`faq-panel-${item.question.slice(0, 12)}`"
              role="region"
              :aria-labelledby="`faq-btn-${item.question.slice(0, 12)}`"
              v-show="openIndex === item.question"
              class="faq-answer"
            >
              <p>{{ item.answer }}</p>
              <p v-if="item.services?.length" class="faq-answer__links">
                Относится к:
                <template v-for="(slug, i) in item.services" :key="slug">
                  <span v-if="i > 0"> · </span>
                  <NuxtLink :to="`/uslugi/${slug}`">{{ serviceName(slug) }}</NuxtLink>
                </template>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="page__cta">
        <AppButton href="/#form" variant="primary">Задать свой вопрос</AppButton>
      </div>
    </div>

    <JsonLd :data="schemas" />
  </section>
</template>

<script setup lang="ts">
import { FAQ_ITEMS } from "~/data/faq";
import { findService } from "~/data/services";

const CATEGORY_ORDER = [
  "Выбор и заказ",
  "Монтаж и сроки",
  "Цены и оплата",
  "Эксплуатация и уход",
  "Гарантии",
] as const;

const groups = CATEGORY_ORDER.map((category) => ({
  category,
  items: FAQ_ITEMS.filter((item) => item.category === category),
})).filter((g) => g.items.length > 0);

const openIndex = ref<string | null>(null);

function toggle(question: string) {
  openIndex.value = openIndex.value === question ? null : question;
}

function serviceName(slug: string) {
  return findService(slug)?.name || slug;
}

usePageSeo({
  title: "Вопросы об окнах ПВХ — ответы | Окна Арсенал, Красноярск",
  description:
    "Ответы на популярные вопросы о пластиковых окнах и дверях: установка, уход, остекление балконов, цены и гарантия. ☎ +7 (962) 072-76-34",
  path: "/faq",
});

const schemas = computed<Record<string, unknown>[]>(() => {
  const list: Record<string, unknown>[] = [];
  const faq = faqSchema(FAQ_ITEMS);
  if (faq) list.push(faq);
  const crumbs = breadcrumbSchema([
    { label: "Главная", path: "/" },
    { label: "Вопрос-ответ", path: "/faq" },
  ]);
  if (crumbs) list.push(crumbs);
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
  margin: 0 0 28px;
  color: var(--color-text-muted);
  max-width: 52ch;
  line-height: 1.55;
}

.faq-group {
  margin-bottom: 36px;
}

.faq-group__title {
  margin: 0 0 8px;
  font-family: var(--font-display);
  font-size: clamp(1.15rem, 2vw, 1.4rem);
  font-weight: 600;
  color: var(--color-ink);
  text-transform: none;
}

.faq-list {
  border-top: 1px solid var(--color-border);
}

.faq-item {
  border-bottom: 1px solid var(--color-border);
  background: transparent;
}

.faq-item__heading {
  margin: 0;
  font-size: inherit;
  font-weight: inherit;
}

.faq-question {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 0;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--color-ink);

  &:hover {
    color: var(--color-accent);
  }
}

.faq-question__icon {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--color-accent);
  font-size: 1.25rem;
  font-weight: 500;
}

.faq-answer p {
  margin: 0;
  padding: 0 0 20px;
  max-width: 68ch;
  color: var(--color-text-muted);
  line-height: 1.6;
}

.faq-answer__links {
  font-size: 0.9375rem;

  a {
    color: var(--color-accent);
    font-weight: 600;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}

.page__cta {
  margin-top: 32px;
}
</style>
