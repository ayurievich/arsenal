<template>
  <section v-if="reviews.length" class="reviews">
    <div class="container">
      <p class="reviews__label">Отзывы</p>
      <h2>Что говорят клиенты</h2>

      <ul class="reviews__list">
        <li v-for="review in reviews" :key="`${review.author}-${review.date}`" class="reviews__card">
          <div class="reviews__stars" :aria-label="`Оценка: ${review.rating} из 5`">
            <svg
              v-for="star in 5"
              :key="star"
              class="reviews__star"
              :class="{ 'is-on': star <= review.rating }"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                :fill="star <= review.rating ? 'currentColor' : 'none'"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <p class="reviews__text">«{{ review.text }}»</p>
          <p class="reviews__meta">
            <strong>{{ review.author }}</strong>
            <span v-if="review.city"> · {{ review.city }}</span>
            <time :datetime="review.date"> · {{ formatDate(review.date) }}</time>
          </p>
        </li>
      </ul>

      <p class="reviews__note">
        Оставьте отзыв о нас на
        <a
          href="https://yandex.ru/maps/org/arsenal/170560753128/"
          target="_blank"
          rel="noopener noreferrer"
          >Яндекс.Картах</a
        >
        — нам это важно, а другим поможет с выбором.
      </p>
    </div>

    <JsonLd :data="schema" />
  </section>
</template>

<script setup lang="ts">
import { REVIEWS } from "~/data/reviews";
import { SITE } from "~/data/site";
import { useSiteUrl } from "~/composables/useSiteUrl";

const props = withDefaults(defineProps<{ limit?: number }>(), { limit: 0 });

const reviews = computed(() =>
  props.limit > 0 ? REVIEWS.slice(0, props.limit) : REVIEWS,
);

const schema = computed(() => {
  const siteUrl = useSiteUrl();
  if (!siteUrl || !reviews.value.length) return null;
  const avg =
    reviews.value.reduce((sum, r) => sum + r.rating, 0) / reviews.value.length;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        itemListElement: reviews.value.map((r, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Review",
            author: { "@type": "Person", name: r.author },
            datePublished: r.date,
            reviewRating: {
              "@type": "Rating",
              ratingValue: r.rating,
              bestRating: 5,
              worstRating: 1,
            },
            reviewBody: r.text,
            itemReviewed: { "@id": `${siteUrl}/#organization` },
          },
        })),
      },
      {
        "@id": `${siteUrl}/#organization`,
        "@type": "LocalBusiness",
        name: SITE.name,
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: Math.round(avg * 10) / 10,
          reviewCount: reviews.value.length,
          bestRating: 5,
          worstRating: 1,
        },
      },
    ],
  };
});

function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("ru-RU", { month: "long", year: "numeric" });
}
</script>

<style scoped lang="scss">
.reviews {
  padding: var(--gapSection) 0;
  background: var(--color-bg);
}

.container {
  max-width: var(--container);
  margin: 0 auto;
  padding: 0 var(--container-pad);
}

.reviews__label {
  margin: 0 0 12px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-warm);
}

.reviews__list {
  list-style: none;
  margin: 0 0 24px;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
}

.reviews__card {
  padding: 24px;
  border: 1px solid var(--color-border);
  background: var(--color-surface);
}

.reviews__stars {
  display: flex;
  gap: 4px;
  margin-bottom: 14px;
}

.reviews__star {
  width: 16px;
  height: 16px;
  color: var(--color-border);

  &.is-on {
    color: var(--color-warm);
  }
}

.reviews__text {
  margin: 0 0 14px;
  color: var(--color-text-muted);
  line-height: 1.55;
}

.reviews__meta {
  margin: 0;
  font-size: 0.875rem;
  color: var(--color-text-muted);

  strong {
    color: var(--color-ink);
  }
}

.reviews__note {
  margin: 0;
  font-size: 0.9375rem;
  color: var(--color-text-muted);

  a {
    color: var(--color-accent);
    font-weight: 600;
  }
}
</style>
