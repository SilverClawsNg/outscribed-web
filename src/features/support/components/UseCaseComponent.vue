<script setup lang="ts">
import type { UseCaseDto } from '../types/SupportTypes';

defineProps<{
  item: UseCaseDto
  isOpen: boolean
  avatarUrl: string
}>()

defineEmits<{
  toggle: []
}>()
</script>

<template>
  <article
    class="use-case-card"
    :class="{ 'is-open': isOpen }"
  >
    <button
      type="button"
      class="use-case-card__header"
      :aria-expanded="isOpen"
      :aria-controls="`use-case-panel-${item.slug}`"
      @click="$emit('toggle')"
    >
      <span class="use-case-card__avatar">
        <img
          :src="avatarUrl"
          :alt="item.title"
          width="136"
          height="136"
          loading="lazy"
        />
      </span>

      <span class="use-case-card__title-row">
        <h3 class="use-case-card__title">{{ item.title }}</h3>
        <span class="use-case-card__toggle" aria-hidden="true">
          {{ isOpen ? '−' : '+' }}
        </span>
      </span>
    </button>

    <div
      :id="`use-case-panel-${item.slug}`"
      class="use-case-card__panel"
    >
      <div class="use-case-card__step">
        <h4>The Situation</h4>
        <p>{{ item.situation }}</p>
      </div>

      <div class="use-case-card__step">
        <h4>The OutScribed Approach</h4>
        <p>{{ item.approach }}</p>
      </div>

      <div class="use-case-card__step">
        <h4>Why It Works</h4>
        <p>{{ item.whyItWorks }}</p>
      </div>
    </div>
  </article>
</template>

<style scoped lang="less">
@import "@/assets/css/use-case.less";
</style>