<template>
  <!-- JSON-LD добавляется в <head> через useHead, сам компонент ничего не рендерит -->
  <!-- json-ld -->
</template>

<script setup lang="ts">
type Json = Record<string, unknown>;

const props = defineProps<{
  data: Json | Json[] | null;
}>();

useHead(() => {
  if (!props.data) return {};
  const list = Array.isArray(props.data) ? props.data : [props.data];
  return {
    script: list.map((payload) => ({
      type: "application/ld+json",
      children: JSON.stringify(payload),
    })),
  };
});
</script>
