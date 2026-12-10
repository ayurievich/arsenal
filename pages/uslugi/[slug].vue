<template>
  <article class="page">
    <div class="container">
      <AppBreadcrumbs
        :items="[
          { label: 'Главная', to: '/' },
          { label: 'Услуги', to: '/uslugi' },
          { label: svc.name },
        ]"
      />
      <p class="page__label">Услуга</p>
      <h1>{{ svc.h1 }}</h1>
      <p class="page__lead">{{ svc.intro }}</p>

      <figure v-if="svc.heroImage" class="page__hero">
        <picture>
          <source :srcset="svc.heroImage.replace(/\.(jpe?g|png)$/i, '.webp')" type="image/webp" />
          <img
            :src="svc.heroImage"
            :alt="svc.heroAlt"
            loading="eager"
            decoding="async"
            width="768"
            height="984"
            fetchpriority="high"
          />
        </picture>
      </figure>

      <section
        v-for="(section, i) in svc.sections"
        :key="i"
        class="svc-section"
      >
        <h2>{{ section.heading }}</h2>

        <template v-if="section.type === 'text'">
          <p v-for="(p, pi) in section.paragraphs" :key="pi">{{ p }}</p>
        </template>

        <template v-else-if="section.type === 'list'">
          <p v-if="section.intro">{{ section.intro }}</p>
          <ul class="svc-list">
            <li v-for="(item, li) in section.items" :key="li">{{ item }}</li>
          </ul>
        </template>

        <template v-else-if="section.type === 'steps'">
          <ol class="svc-steps">
            <li v-for="(step, si) in section.items" :key="si">
              <span class="svc-steps__num">0{{ si + 1 }}</span>
              <div>
                <h3>{{ step.title }}</h3>
                <p>{{ step.text }}</p>
              </div>
            </li>
          </ol>
        </template>

        <div v-else-if="section.type === 'compare'" class="svc-compare">
          <div class="svc-compare__col">
            <h3>{{ section.left.title }}</h3>
            <ul>
              <li v-for="(p, li) in section.left.points" :key="li">{{ p }}</li>
            </ul>
          </div>
          <div class="svc-compare__col">
            <h3>{{ section.right.title }}</h3>
            <ul>
              <li v-for="(p, ri) in section.right.points" :key="ri">{{ p }}</li>
            </ul>
          </div>
        </div>
      </section>

      <section v-if="works.length" class="svc-section">
        <h2>Примеры работ</h2>
        <WorksGallery :items="works" compact />
        <p class="svc-more">
          <NuxtLink to="/raboty">Смотреть все работы →</NuxtLink>
        </p>
      </section>

      <section v-if="faqItems.length" class="svc-section">
        <h2>Частые вопросы</h2>
        <ServiceFaq :items="faqItems" />
      </section>

      <section v-if="related.length" class="svc-section">
        <h2>Смежные услуги</h2>
        <ul class="svc-related">
          <li v-for="rel in related" :key="rel.slug">
            <NuxtLink :to="`/uslugi/${rel.slug}`">
              <strong>{{ rel.name }}</strong>
              <span>{{ rel.teaser }}</span>
            </NuxtLink>
          </li>
        </ul>
      </section>
      <div class="svc-cta">
        <p>
          Позвоните или оставьте заявку — посчитаем стоимость под ваш объект и запишем на
          бесплатный замер в удобное время.
        </p>
        <AppButton href="#form" variant="primary" @click="onCta">Узнать стоимость</AppButton>
      </div>
    </div>

    <FormSection />

    <JsonLd :data="schemas" />
  </article>
</template>

<script setup lang="ts">
import { findService, SERVICES } from "~/data/services";
import { faqForService } from "~/data/faq";
import { WORKS } from "~/data/works";
import FormSection from "~/components/home/form-section.vue";
import { trackEvent } from "~/utils/analytics";

function onCta() {
  trackEvent("cta_service", { service: svc!.slug });
}

// Пересоздавать компонент при переходе между услугами (иначе setup не перезапустится)
definePageMeta({
  key: (route) => route.fullPath,
});

const route = useRoute();
const svc = findService(route.params.slug as string);

if (!svc) {
  throw createError({
    statusCode: 404,
    statusMessage: "Услуга не найдена",
    fatal: true,
  });
}

usePageSeo({
  title: svc!.title,
  description: svc!.description,
  path: `/uslugi/${svc!.slug}`,
  ogImage: svc!.heroImage,
});

const works = computed(() =>
  WORKS.filter((w) => svc!.worksIds.includes(w.id)),
);

const faqItems = computed(() => faqForService(svc!.slug, svc!.faq));

const related = computed(() =>
  SERVICES.filter((s) => svc!.related.includes(s.slug)),
);

const schemas = computed<Record<string, unknown>[]>(() => {
  const list: Record<string, unknown>[] = [];
  const service = serviceSchema(svc!);
  if (service) list.push(service);
  const crumbs = breadcrumbSchema([
    { label: "Главная", path: "/" },
    { label: "Услуги", path: "/uslugi" },
    { label: svc!.name, path: `/uslugi/${svc!.slug}` },
  ]);
  if (crumbs) list.push(crumbs);
  return list;
});
</script>

<style scoped lang="scss">
.page {
  padding: 32px 0 0;
  background: var(--color-bg);
}

// Узкая центрированная колонка: длинные строки на всю ширину читаются тяжело
.container {
  max-width: 880px;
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
  max-width: 58ch;
  color: var(--color-text-muted);
  line-height: 1.6;
  font-size: 1.0625rem;
}

.page__hero {
  margin: 0 auto 8px;
  max-width: 768px;

  picture {
    display: block;
  }

  img {
    width: 100%;
    height: auto;
    display: block;
    border-radius: var(--radius-md);
  }
}

.svc-cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 44px;
  padding: 22px 24px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);

  p {
    margin: 0;
    max-width: 52ch;
    color: var(--color-text-muted);
    line-height: 1.5;
  }
}

.svc-section {
  margin-top: 40px;

  h2 {
    margin: 0 0 16px;
    font-family: var(--font-display);
    font-size: clamp(1.3rem, 2.5vw, 1.7rem);
    font-weight: 600;
    color: var(--color-ink);
    text-transform: none;
  }

  p {
    margin: 0 0 14px;
    max-width: 68ch;
    color: var(--color-text-muted);
    line-height: 1.6;
  }
}

.svc-list {
  margin: 0;
  padding: 0 0 0 20px;
  color: var(--color-text-muted);
  line-height: 1.6;
  max-width: 68ch;

  li {
    margin-bottom: 8px;
  }
}

.svc-steps {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--color-border);

  li {
    display: grid;
    grid-template-columns: 56px 1fr;
    gap: 16px;
    padding: 20px 0;
    border-bottom: 1px solid var(--color-border);
  }
}

.svc-steps__num {
  font-family: var(--font-display);
  font-size: 0.875rem;
  color: var(--color-warm);
  padding-top: 4px;
}

.svc-steps h3 {
  margin: 0 0 6px;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-ink);
}

.svc-steps p {
  margin: 0;
  color: var(--color-text-muted);
  line-height: 1.55;
}

.svc-compare {
  display: grid;
  grid-template-columns: 1fr 1fr;
  border: 1px solid var(--color-border);
  background: var(--color-surface);

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
}

.svc-compare__col {
  padding: 22px;

  &:first-child {
    border-right: 1px solid var(--color-border);
  }

  @media (max-width: 700px) {
    &:first-child {
      border-right: 0;
      border-bottom: 1px solid var(--color-border);
    }
  }

  h3 {
    margin: 0 0 12px;
    font-size: 1rem;
    font-weight: 700;
    color: var(--color-ink);
  }

  ul {
    margin: 0;
    padding: 0 0 0 18px;
    color: var(--color-text-muted);
    line-height: 1.55;
    font-size: 0.9375rem;

    li {
      margin-bottom: 6px;
    }
  }
}

.svc-more {
  margin-top: 16px;

  a {
    color: var(--color-accent);
    font-weight: 600;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}

.svc-related {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }

  a {
    display: flex;
    flex-direction: column;
    gap: 8px;
    height: 100%;
    padding: 20px;
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    text-decoration: none;
    transition: border-color var(--motion-base) ease;

    &:hover {
      border-color: var(--color-accent);
    }
  }

  strong {
    color: var(--color-ink);
    font-family: var(--font-display);
    font-size: 1rem;
  }

  span {
    color: var(--color-text-muted);
    font-size: 0.875rem;
    line-height: 1.5;
  }
}
</style>
