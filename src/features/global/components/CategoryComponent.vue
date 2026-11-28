<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

import { formatCounts } from '@/utils/stringHelpers'
import { type CategoryMetricsDto } from '../types/GlobalTypes';
import { useModalStore } from '@/stores/modalStore'
import { CategoryClasses, CategoryDescriptions, CategorySummaries, resolveCategoryBackground } from '@/utils/descriptors'

const modalStore = useModalStore()

const props = withDefaults(
  defineProps<{
    item: CategoryMetricsDto
    type?: 'focus' | 'pill'
  }>(),
  {
    type: 'pill',
  }
)

const cardBgStyle = computed(() => {
  const filename = CategoryClasses[props.item.category]
  const url = resolveCategoryBackground(filename)
  return {
    backgroundImage: url ? `url("${url}")` : 'none',
  }
})

</script>

<template>
  <article
    class="discovery-card category-card"
    :class="[`discovery-card--${type}`, `category-card--${type}`]"
    :style="cardBgStyle"
  >
    <div class="category-card__scrim" aria-hidden="true"></div>

    <div class="discovery-card__content">
      <h3
        class="discovery-card__title category-card__title"
        :class="`discovery-card__title--${type}`"
      >
        {{ CategoryDescriptions[item.category] }}
      </h3>

      <p
        class="discovery-card__summary category-card__summary"
        :class="`discovery-card__summary--${type}`"
      >
        {{ CategorySummaries[item.category] }}
      </p>

      <div class="discovery-card__actions">
        <RouterLink
          :to="`/outscribe?category=${item.category}`"
          class="discovery-card__outscribe"
        >
          OutScribe
        </RouterLink>

        <RouterLink
          :to="`/tales?category=${item.category}`"
          class="discovery-card__metric-link category-card__count"
        >
          <span class="discovery-card__metric-value">
            {{ formatCounts(item.talesCounter) }}
          </span>
          <span class="discovery-card__metric-label">tales &rarr;</span>
        </RouterLink>
      </div>
    </div>
  </article>
</template>


<style lang="less" scoped>
@import "@/assets/css/variables.less";
@import "@/assets/css/discovery-card.less";

.category-card {
  overflow: hidden;
  background-color: #051125;
  background-size: cover;
  background-position: center;
  border: none;
  color: @white-color;

  &__scrim {
    position: absolute;
    inset: 0;
    z-index: 1;
    transition: opacity 0.25s ease;
  }

  &:hover &__scrim {
    opacity: 0.88;
  }

  &__title {
    color: #9dd2ff;
    text-shadow: 0 1px 8px rgba(0, 0, 0, 0.65);
  }

  &__summary {
    color: @white-color;
    font-weight: 600;
    text-shadow: 0 1px 8px rgba(0, 0, 0, 0.65);
  }

  &__count {
    color: @white-color;
    font-weight: 600;
  }

  &--focus {
    min-height: 220px;

    .category-card__scrim {
      background: linear-gradient(
        180deg,
        rgba(0, 0, 0, 0.35) 0%,
        rgba(0, 0, 0, 0.58) 55%,
        rgba(0, 0, 0, 0.82) 100%
      );
    }

    .category-card__title {
      font-size: clamp(1.35rem, 2.2vw, 1.8rem);
      font-weight: 900;
      line-height: 1.15;
    }

    .category-card__summary {
      font-size: 1.05rem;
    }

    .category-card__count {
      font-size: 1.05rem;
    }
  }

  &--pill {
    min-height: 155px;

    .category-card__scrim {
      background: linear-gradient(
        180deg,
        rgba(0, 0, 0, 0.42) 0%,
        rgba(0, 0, 0, 0.78) 100%
      );
    }

    .category-card__title {
      font-size: 1.15rem;
      font-weight: 700;
      line-height: 1.25;
    }

    .category-card__summary {
      font-size: 0.92rem;
    }

    .category-card__count {
      font-size: 0.95rem;
    }
  }
}
</style>