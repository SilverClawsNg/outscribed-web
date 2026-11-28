<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { CategoryDescriptions, CategoryClasses, resolveCategoryBackground, CategorySummaries } from '@/utils/descriptors'
import { formatCounts } from '@/utils/stringHelpers'
import { useHomeStore } from '../stores/HomeStore'; 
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
    v-if="categorizedTales.focusCategory"
    class="categories-section"
    aria-labelledby="categories-heading"
  >
    <header class="section-header section-header--max">
      <h2 id="categories-heading" class="section-header__title">
       Top Categories
      </h2>
      <div class="section-header__lines">
        <p class="section-header__lines--item"></p>
        <p class="section-header__lines--item"></p>
      </div>
      <RouterLink to="/categories" class="btn btn--secondary">
        Explore All
      </RouterLink>
    </header>

    <div class="cat-layout">
      <!-- LEFT / TOP: FOCUS CATEGORY -->
      <article
        class="cat-focus"
       :style="{
            backgroundImage: resolveCategoryBackground(CategoryClasses[categorizedTales.focusCategory.category])
              ? `url(${resolveCategoryBackground( CategoryClasses[categorizedTales.focusCategory.category])})`
              : 'none',
          }"
      >
        <div class="cat-focus__scrim" aria-hidden="true"></div>

        <div class="cat-focus__content">
          <h3 class="cat-focus__title">
            {{ CategoryDescriptions[categorizedTales.focusCategory.category]}}
          </h3>
          <p class="cat-focus__desc">
            {{ CategorySummaries[categorizedTales.focusCategory.category] }}
          </p>

          <div class="cat-focus__actions">
            
            <RouterLink
              :to="`/outscribe?category=${categorizedTales.focusCategory.category}`"
              class="cat-card__outscribe"
            >
              OutScribe
            </RouterLink>
            <RouterLink
              :to="`/tales?category=${categorizedTales.focusCategory.category}`"
              class="cat-card__count-link"
            >
              {{ formatCounts(categorizedTales.focusCategory.talesCounter) }} tales &rarr;
            </RouterLink>

          </div>
        </div>
      </article>

      <!-- RIGHT / BOTTOM: 2x2 PILL GRID -->
      <div v-if="categorizedTales.pillCategories.length" class="cat-pills">
        <article
          v-for="cat in categorizedTales.pillCategories"
          :key="cat.category"
          class="cat-pill"
          :style="{
            backgroundImage: resolveCategoryBackground(CategoryClasses[cat.category])
              ? `url(${resolveCategoryBackground( CategoryClasses[cat.category])})`
              : 'none',
          }"
        >
          <div class="cat-pill__scrim" aria-hidden="true"></div>

          <div class="cat-pill__content">
            <h3 class="cat-pill__title">
              {{ CategoryDescriptions[cat.category]}}
            </h3>
            <p class="cat-pill__desc">
              {{ CategorySummaries[cat.category] }}
            </p>

            <div class="cat-pill__actions">
                
              <RouterLink
                :to="`/outscribe?category=${cat.category}`"
                class="cat-card__outscribe"
              >
                OutScribe
              </RouterLink>
              <RouterLink
                :to="`/tales?category=${cat.category}`"
                class="cat-card__count-link"
              >
                {{ formatCounts(cat.talesCounter) }} tales &rarr;
              </RouterLink>

            </div>
          </div>
        </article>
      </div>
    </div>
  </section>

</template>

<style lang="less" scoped>
@import "@/assets/css/variables.less";

/* =============================================================
- CATEGORIES SECTION (Side-by-Side >= 992px, Stacked < 992px)
- ============================================================= */

.categories-section {
  width: 100%;
  max-width: @max-width; // 1300px
  margin: 3.5rem auto 0;
}

.cat-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.9rem;
  margin-top: 1.25rem;
}

.cat-focus {
  position: relative;
  border-radius: 6px;
  border: 1px solid #051125;
  overflow: hidden;
  background-color: #051125;
  background-size: cover;
  background-position: center;
  color: #f5f5f5;
  min-height: 220px;
  display: flex;
  align-items: stretch;

  &__scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(5, 17, 37, 0.52) 0%,
      rgba(3, 55, 80, 0.68) 55%,
      rgba(5, 17, 37, 0.74) 100%
    );
    z-index: 1;
  }

  &__content {
    position: relative;
    z-index: 2;
    width: 100%;
    padding: 1.5rem 1.35rem;
    display: flex;
    flex-direction: column;
  }


  &__title {
    margin: 0 0 0.55rem;
    font-size: clamp(1.35rem, 2.2vw, 1.8rem);
    font-weight: 900;
    line-height: 1.15;
     color: #9dd2ff;
  }

  &__desc {
    margin: 0 0 1.25rem;
    font-size: 0.92rem;
    font-weight: 700;
    line-height: 1.52;
    color: @white-color;
  }

  &__actions {
    margin-top: auto;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
    padding-top: 0.5rem;
  }
}

.cat-pills {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.9rem;
}

.cat-pill {
  position: relative;
  border-radius: 6px;
  border: 1px solid #051125;
  overflow: hidden;
  background-color: #051125;
  background-size: cover;
  background-position: center;
  color: #f5f5f5;
  min-height: 155px;
  display: flex;
  align-items: stretch;

  &__scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(5, 17, 37, 0.64) 0%,
      rgba(5, 17, 37, 0.72) 100%
    );
    z-index: 1;
  }

  &__content {
    position: relative;
    z-index: 2;
    width: 100%;
    padding: 1.05rem 1.15rem;
    display: flex;
    flex-direction: column;
  }

  &__title {
    margin: 0 0 0.35rem;
    font-size: 1.02rem;
    font-weight: 700;
    line-height: 1.25;
     color: #9dd2ff;
  }

  &__desc {
    margin: 0 0 0.85rem;
    font-size: 0.83rem;
    font-weight: 600;
    line-height: 1.45;
    color: @white-color;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  &__actions {
    margin-top: auto;
    display: flex;
    align-items: center;
    gap: 1rem;
  }
}

.cat-card__count-link {
  font-size: 1.1rem;
  font-weight: 600;
  color: @white-color;

}

.cat-card__outscribe {
  display: inline-flex;
  align-items: center;
  padding: 0.35rem 0.78rem;
  border-radius: 99999px;
  background-color: #d99b00;
  color: #111111;
   background-color: @link-color;
  color: @white-color;
  font-size: 0.78rem;
  font-weight: 700;
  text-decoration: none;
  transition: filter 0.15s ease;

    &::before {
      content: "+";
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 1.25rem;
      font-weight: 700;
      line-height: 1;
      transform: translateY(-1px);
      color: inherit;
      margin-right: 0.25rem;
    }

  &:hover {
    filter: brightness(1.06);
  }
}



@media (max-width: 1320px) {
  .categories-section {
    width: calc(100% - 20px);
    max-width: calc(100% - 20px);
  }
}

@media (min-width: 600px) {
  .cat-pills {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 992px) {
  .cat-layout {
    grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.28fr);
    gap: 1rem;
    align-items: stretch;
  }

  .cat-focus__content {
    padding: 1.75rem 1.65rem;
  }
}
</style>