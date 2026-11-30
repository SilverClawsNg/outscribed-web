<script setup lang="ts">
import { CategoryClasses, CategoryDescriptions } from '@/utils/descriptors.ts'
import { mediaHelper } from '@/utils/mediaHelper'
import { type TaleListDto } from '../types/TalesTypes';
import TaleTextComponent from './TaleTextComponent.vue';
import { resolveCategoryBackground } from '@/utils/descriptors.ts'

import { computed } from 'vue'
import type { Category } from '@/utils/enumHelper.ts';

const props = defineProps<{
  tale: TaleListDto
}>()

const fallbackSrc = computed(() => {
  const slug = CategoryClasses[props.tale.category as Category]
  return slug ? resolveCategoryBackground(slug) : ''
})


</script>

<template>
  <article class="tale-card">
   <RouterLink
  :to="`/tale/${tale.slug}`"
  class="tale-card__media"
  :class="{ 'tale-card__media--fallback-desktop': !tale.photo && Boolean(fallbackSrc) }"
  :aria-label="`Read ${tale.title}`"
>
  <img
    v-if="tale.photo"
    :src="mediaHelper.getUrl(tale.photo, 'tales', 'thumb')"
    :alt="tale.title"
    width="450"
    height="337"
    loading="lazy"
  />
  <template v-else-if="fallbackSrc">
    <img
      :src="fallbackSrc"
      :alt="`${CategoryDescriptions[tale.category]} category illustration`"
      class="tale-card__fallback-img"
      width="450"
      height="337"
      loading="lazy"
    />
    <span class="tale-card__category-tag">
      {{ CategoryDescriptions[tale.category] }}
    </span>
  </template>
  <div v-else class="tale-card__fallback" aria-hidden="true">
    <span>{{ CategoryDescriptions[tale.category] }}</span>
  </div>
</RouterLink>

    <div class="tale-card__body">
      <TaleTextComponent :tale="tale" type="pill" />
    </div>
  </article>
</template>

<style lang="less" scoped>
@import "@/assets/css/variables.less";

.tale-card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  overflow: hidden;
  background-color: var(--background-color);
  transition: border-color 0.2s ease;
 

  &:hover {
    border-color: var(--heading-text-color);
  }

  &__media {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background-color: var(--surface-background-color);
    text-decoration: none;

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    &:hover img {
      transform: scale(1.03);
    }

    
&--fallback-desktop {
  @media @phone, @phablet {
    display: none;
  }
}

  }

  &__body {
    flex: 1 1 auto;
    padding: 1.15rem 1.2rem 1.25rem;
    display: flex;
    flex-direction: column;
    
  }
}

</style>