<template>
  <div class="error-page">
    <main class="error-page__main" id="main-content">
      <div class="error-page__inner">
        <p class="error-page__code">{{ statusCode }}</p>
        <h1>{{ title }}</h1>
        <p class="error-page__text">
          Такой страницы нет — возможно, адрес устарел или в нём опечатка.
          Начните с главной или посмотрите разделы ниже.
        </p>

        <nav class="error-page__links" aria-label="Разделы сайта">
          <NuxtLink to="/">Главная</NuxtLink>
          <NuxtLink to="/uslugi">Услуги</NuxtLink>
          <NuxtLink to="/raboty">Наши работы</NuxtLink>
          <NuxtLink to="/faq">Вопрос-ответ</NuxtLink>
          <NuxtLink to="/contacts">Контакты</NuxtLink>
        </nav>

        <div class="error-page__cta">
          <AppButton to="/" variant="primary">На главную</AppButton>
          <a class="error-page__phone" :href="`tel:${SITE.phoneTel}`">{{ SITE.phoneDisplay }}</a>
        </div>
        <p class="error-page__note">{{ SITE.name }} · {{ SITE.address }}</p>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import type { NuxtError } from "#app";
import { SITE } from "~/data/site";

const props = defineProps<{ error: NuxtError }>();

const statusCode = computed(() => props.error?.statusCode || 500);
const title = computed(() =>
  statusCode.value === 404 ? "Страница не найдена" : "Что-то пошло не так",
);

useHead({
  title: `${title.value} | ${SITE.name}`,
  meta: [{ name: "robots", content: "noindex, nofollow" }],
});
</script>

<style scoped>
.error-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg);
  padding: 48px 0;
}

.error-page__main {
  width: 100%;
}

.error-page__inner {
  max-width: 640px;
  margin: 0 auto;
  padding: 0 var(--container-pad);
  text-align: center;
}

.error-page__code {
  margin: 0 0 8px;
  font-family: var(--font-display);
  font-size: clamp(3.5rem, 10vw, 6rem);
  font-weight: 600;
  line-height: 1;
  color: var(--color-accent);
}

h1 {
  margin: 0 0 14px;
  font-size: clamp(1.6rem, 4vw, 2.4rem);
  line-height: 1.15;
  color: var(--color-ink);
}

.error-page__text {
  margin: 0 auto 28px;
  max-width: 46ch;
  color: var(--color-text-muted);
  line-height: 1.55;
}

.error-page__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px 18px;
  margin-bottom: 32px;
}

.error-page__links a {
  color: var(--color-accent);
  font-weight: 600;
  text-decoration: none;
}

.error-page__links a:hover {
  color: var(--color-warm);
  text-decoration: underline;
}

.error-page__cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 18px;
}

.error-page__phone {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--color-ink);
  text-decoration: none;
}

.error-page__phone:hover {
  color: var(--color-accent);
}

.error-page__note {
  margin-top: 28px;
  font-size: 0.875rem;
  color: var(--color-text-muted);
}
</style>
