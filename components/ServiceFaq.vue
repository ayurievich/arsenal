<template>
  <div class="service-faq">
    <div
      v-for="(item, index) in items"
      :key="index"
      class="service-faq__item"
      :class="{ 'is-open': openIndex === index }"
    >
      <h3 class="service-faq__heading">
        <button
          type="button"
          class="service-faq__question"
          :id="`sfaq-btn-${uid}-${index}`"
          :aria-expanded="openIndex === index"
          :aria-controls="`sfaq-panel-${uid}-${index}`"
          @click="toggle(index)"
        >
          <span class="service-faq__question-text">{{ item.question }}</span>
          <span class="service-faq__icon" aria-hidden="true">{{ openIndex === index ? "−" : "+" }}</span>
        </button>
      </h3>
      <div
        :id="`sfaq-panel-${uid}-${index}`"
        role="region"
        :aria-labelledby="`sfaq-btn-${uid}-${index}`"
        v-show="openIndex === index"
        class="service-faq__answer"
      >
        <p>{{ item.answer }}</p>
      </div>
    </div>

    <JsonLd :data="schema" />
  </div>
</template>

<script setup lang="ts">
import type { FaqItem } from "~/data/faq";

const props = defineProps<{
  items: FaqItem[];
}>();

const uid = useId();
const openIndex = ref<number | null>(null);

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? null : index;
}

const schema = computed(() => faqSchema(props.items));
</script>

<style scoped lang="scss">
.service-faq {
  border-top: 1px solid var(--color-border);
}

.service-faq__item {
  border-bottom: 1px solid var(--color-border);
}

.service-faq__heading {
  margin: 0;
}

.service-faq__question {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  padding: 18px 0;
  background: none;
  border: none;
  cursor: pointer;
  text-align: left;
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--color-ink);

  &:hover,
  &:focus-visible {
    color: var(--color-accent);
  }
}

.service-faq__icon {
  flex: none;
  color: var(--color-warm);
  font-size: 1.3rem;
  line-height: 1;
}

.service-faq__answer {
  padding: 0 0 18px;
  max-width: 68ch;

  p {
    margin: 0;
    color: var(--color-text-muted);
    line-height: 1.6;
  }
}
</style>
