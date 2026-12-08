<script setup lang="ts">
import { RouterLink } from 'vue-router'

import { formatCounts } from '@/utils/stringHelpers'
import { type CountryMetricsDto } from '../types/GlobalTypes';
import { useModalStore } from '@/stores/modalStore'
import { CountryDescriptions, CountryFlags } from '@/utils/descriptors'
import SvgIcons from '@/components/SvgIcons.vue'

const modalStore = useModalStore()

interface Props {
  country: CountryMetricsDto;
  type?: 'focus' | 'pill';
}

const props = withDefaults(defineProps<Props>(), {
  type: 'pill'
});

</script>
<template>
  <article
    class="discovery-card"
    :class="[`discovery-card--${type}`]"
  >
    <div class="discovery-card__content">
      <h3
        class="discovery-card__title"
        :class="[`discovery-card__title--${type}`]"
      >
        <span class="flag" aria-hidden="true">{{ CountryFlags(country.country) }}</span>
        <span>{{ CountryDescriptions[country.country] }}</span>
      </h3>

      <div
        class="discovery-card__actions"
        :class="[`discovery-card__actions--${type}`]"
      >
        <button
          type="button"
          class="btn btn--outscribe btn--outscribe-plain"
          title="OutScribe a new tale"
          @click="modalStore.push('CreateTale', 'Create Tale', { country: country.country })"
        >
          OutScribe
        </button>

        <RouterLink
          :to="`/tales?country=${country.country}`"
          class="discovery-card__metric-link"
          :class="{ disabled: country.talesCounter === 0 }"
          title="Filter Tales"
        >
          <span class="discovery-card__metric-value">
            {{ formatCounts(country.talesCounter) }}
          </span>
          <span class="discovery-card__metric-label">Tales &rarr;</span>
        </RouterLink>
      </div>
    </div>
  </article>
</template>
<style lang="less" scoped>
@import "@/assets/css/discovery-card.less";
</style>