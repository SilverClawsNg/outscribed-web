<script setup lang="ts">
import { computed } from 'vue'
import type { DailyPromptDto } from '../types/PromptTypes';
import { formatCounts } from '@/utils/stringHelpers';
import { CategoryDescriptions } from '@/utils/descriptors';

const props = defineProps<{
  item: DailyPromptDto
  isOpen: boolean
}>()

defineEmits<{
  toggle: []
  outscribe: [prompt: DailyPromptDto]
}>()

const formattedDate = computed(() => {
  const [year, month, day] = props.item.activeDate.split('-')
  if (!year || !month || !day) return props.item.activeDate

  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)))
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
})
</script>

<template>
  <article
    class="prompt-card"
    :class="{ 'is-open': isOpen }"
  >
    <button
      type="button"
      class="prompt-card__header"
      :aria-expanded="isOpen"
      :aria-controls="`prompt-panel-${item.dailyPromptId}`"
      @click="$emit('toggle')"
    >
      <div class="prompt-card__meta">
        <span class="prompt-card__date">{{ formattedDate }}</span>
        <span class="divider divider--circle"></span>
        <span class="prompt-card__category">{{ CategoryDescriptions[item.suggestedCategory] }}</span>
      </div>

      <div class="prompt-card__title-row">
        <p
          class="prompt-card__text"
          :class="{ 'is-clamped': !isOpen }"
        >
          {{ item.text }}
        </p>

        <span class="prompt-card__toggle" aria-hidden="true">
          {{ isOpen ? '−' : '+' }}
        </span>
      </div>
    </button>

    <div
      v-if="isOpen"
      :id="`prompt-panel-${item.dailyPromptId}`"
      class="prompt-card__panel"
    >
      <div class="prompt-card__actions">
        <button
          type="button"
          class="prompt-card__cta"
          @click="$emit('outscribe', item)"
        >
          <span>+ OutScribe</span>
        </button>

        <RouterLink
          v-if="item.ishydrated && item.talesCounter > 0"
          :to="{ path: '/tales', query: { prompt: item.activeDate } }"
          class="prompt-card__tales-link"
        >
          <span>
            Read {{ formatCounts(item.talesCounter) }} {{ item.talesCounter === 1 ? 'Tale' : 'Tales' }}
          </span>
          <span aria-hidden="true">&rarr;</span>
        </RouterLink>
      </div>
    </div>
  </article>
</template>

<style scoped lang="less">
@import "@/assets/css/variables.less";

.prompt-card {
  border: 1px solid rgba(5, 17, 37, 0.14);
  border-radius: 6px;
  background-color: #ffffff;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &.is-open {
    border-color: var(--surface-border-color);
    box-shadow: 0 8px 20px -12px rgba(5, 17, 37, 0.25);
  }

  &__header {
    width: 100%;
    padding: 1.25rem 1.5rem;
    border: none;
    background: transparent;
    text-align: left;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
  }

  &__meta {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: #033750;
  }

  &__dot {
    opacity: 0.45;
  }

  &__title-row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1.25rem;
  }

  &__text {
    margin: 0;
    font-size: 1.02rem;
    line-height: 1.58;
    font-weight: 500;
    color: #051125;

    &.is-clamped {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  }

  &__toggle {
    flex-shrink: 0;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 1px solid rgba(5, 17, 37, 0.2);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
    font-weight: 600;
    color: #051125;
    line-height: 1;
  }

  &__panel {
    padding: 0 1.5rem 1.35rem;
    border-top: 1px solid rgba(5, 17, 37, 0.08);
    padding-top: 1rem;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
  }

  &__cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.65rem 1.35rem;
    border: none;
    border-radius: 99999px;
    background-color: @link-color;
    color: #f5f5f5;
    font-size: 0.9rem;
    font-weight: 700;
    cursor: pointer;
    transition: transform 0.15s ease, filter 0.15s ease;

    &:hover {
      filter: brightness(1.06);
      transform: translateY(-1px);
    }
  }

  &__tales-link {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.9rem;
    font-weight: 700;
    color: #033750;
    text-decoration: none;
    transition: transform 0.15s ease, color 0.15s ease;

    &:hover {
      color: #051125;
      transform: translateX(2px);
    }
  }
}
</style>