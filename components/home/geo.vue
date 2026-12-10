<template>
  <section class="geo">
    <div class="container">
      <p class="geo__label">География</p>
      <h2>Где работаем</h2>
      <p class="geo__intro">
        Собственное производство на Затонской, 44/2 — поэтому выезжаем на замер и монтаж по всему
        Красноярску и ближайшему краю без наценки за логистику. Работаем и с квартирами в центре,
        и с домами за городом.
      </p>

      <div class="geo__cols">
        <div class="geo__col">
          <h3>Районы Красноярска</h3>
          <p class="geo__list">
            <template v-for="(d, i) in CITY_DISTRICTS" :key="d">
              <span v-if="i > 0"> · </span>{{ d }}
            </template>
          </p>
        </div>
        <div class="geo__col">
          <h3>Пригороды и край</h3>
          <p class="geo__list">
            <template v-for="(s, i) in CITY_SUBURBS" :key="s">
              <span v-if="i > 0"> · </span>{{ s }}
            </template>
          </p>
        </div>
      </div>

      <ul class="geo__links">
        <li v-for="svc in SERVICES.slice(0, 3)" :key="svc.slug">
          <NuxtLink :to="`/uslugi/${svc.slug}`">{{ svc.name }} →</NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CITY_DISTRICTS, CITY_SUBURBS } from "~/data/site";
import { SERVICES } from "~/data/services";
</script>

<style scoped lang="scss">
.geo {
  padding: var(--gapSection) 0;
  background: var(--color-bg);
}

.container {
  max-width: var(--container);
  margin: 0 auto;
  padding: 0 var(--container-pad);
}

.geo__label {
  margin: 0 0 12px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-warm);
}

h2 {
  margin: 0 0 14px;
  font-size: clamp(2rem, 4vw, 3rem);
  color: var(--color-ink);
}

.geo__intro {
  margin: 0 0 28px;
  max-width: 58ch;
  color: var(--color-text-muted);
  line-height: 1.6;
  font-size: 1.0625rem;
}

.geo__cols {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-bottom: 24px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
}

.geo__col {
  padding: 22px;
  border: 1px solid var(--color-border);
  background: var(--color-surface);

  h3 {
    margin: 0 0 10px;
    font-size: 1rem;
    font-weight: 700;
    color: var(--color-ink);
  }
}

.geo__list {
  margin: 0;
  color: var(--color-text-muted);
  line-height: 1.8;
  font-size: 0.9375rem;
}

.geo__links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 12px 28px;

  a {
    color: var(--color-accent);
    font-weight: 600;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}
</style>
