<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { CategoryDescriptions, CategoryClasses, resolveCategoryBackground, CategorySummaries } from '@/utils/descriptors'
import { formatCounts } from '@/utils/stringHelpers'
import { useHomeStore } from '../stores/HomeStore'; 
import CategoryComponent from './CategoryComponent.vue';
const homepageStore = useHomeStore();


// Assuming homepageStore.categories is an array of objects like: { name: string, count: number, slug: string }
const categorizedTales = computed(() => {
  const categories = [...homepageStore.categories];
  
  if (categories.length === 0) return { focusCategory: null, pillCategories: [] };

  // Sort descending by count to find the category with the most tales
  categories.sort((a, b) => b.talesCounter - a.talesCounter);

  const focusCategory = categories[0];
  const pillCategories = categories.slice(1, 5); // Takes up to the next 5 top categories as pills

  return { focusCategory, pillCategories };
});

</script>

<template>

   <section
    v-if="categorizedTales.focusCategory && categorizedTales.pillCategories.length"
    class="categories-section"
    aria-labelledby="top-categories-heading"
  >
    
 <header class="section-header section-header--max">
    <h2 class="section-header__title">
      Top Categories
    </h2>
    <div class="section-header__lines">
      <p class="section-header__lines--item"></p>
      <p class="section-header__lines--item"></p>
    </div>
              <RouterLink to="/categories"  class="btn btn--secondary">
                Explore All
              </RouterLink>
 </header>

<div class="discovery-top-container">
   
  <div class="discovery-top-container__focus">
    <CategoryComponent
      :item="categorizedTales.focusCategory"
      type="focus"
    />
  </div>

  <div class="discovery-top-container__pills">
    <CategoryComponent
      v-for="cat in categorizedTales.pillCategories"
      :key="cat.category"
      :item="cat"
      type="pill"
    />
  </div>
</div>

  </section>

</template>

<style lang="less" scoped>
@import "@/assets/css/discovery-container.less";

.discovery-top-container__focus{
    border: none;
}
</style>