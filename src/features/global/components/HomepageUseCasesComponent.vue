<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useUseCases } from '@/composables/useUseCases'

const { featuredUseCases, resolveAvatarUrl } = useUseCases()

const openIndex = ref<number | null>(0)

const toggleScenario = (index: number) => {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>

  <header class="section-header section-header--max">
      <h2 id="use-cases-heading" class="section-header__title">
        Use Cases
      </h2>
      <div class="section-header__lines">
        <p class="section-header__lines--item"></p>
        <p class="section-header__lines--item"></p>
      </div>
      <RouterLink to="/use-cases" class="btn btn--secondary">
        Explore All
      </RouterLink>
    </header>
    
  <section class="use-cases-section" aria-labelledby="use-cases-heading">
  

    <p class="use-cases-intro">
      OutScribed focuses on the use of short stories as a means of expression. Here are some practical real-world scenarios where OutScribed tales excel.
    </p>

    <div class="use-cases-grid">

 <UseCaseComponent
        v-for="(item, index) in featuredUseCases"
        :key="item.id"
        :item="item"
        :is-open="openIndex === index"
        :avatar-url="resolveAvatarUrl(item.avatar)"
        @toggle="toggleScenario(index)"
      />

      <article
        v-for="(item, index) in featuredUseCases"
        :key="item.id"
        class="use-case-card"
        :class="{ 'is-open': openIndex === index }"
      >
        <button
          type="button"
          class="use-case-card__header"
          :aria-expanded="openIndex === index"
          :aria-controls="`use-case-panel-${item.slug}`"
          @click="toggleScenario(index)"
        >
          <span class="use-case-card__avatar">
            <img
              :src="resolveAvatarUrl(item.avatar)"
              :alt="item.title"
              width="136"
              height="136"
              loading="lazy"
            />
          </span>

          <span class="use-case-card__title-row">
            <h3 class="use-case-card__title">{{ item.title }}</h3>
            <span class="use-case-card__toggle" aria-hidden="true">
              {{ openIndex === index ? '−' : '+' }}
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
    </div>
  </section>
</template>

<style lang="less" scoped>
@import "@/assets/css/use-case.less";

// -------------------------------------------------------------
// Desktop (>= 992px): Full 3-Column Broadsheet Portrait Cards
// -------------------------------------------------------------
.use-cases-grid {
    max-width: calc(100% - 20px);
    margin: 0 auto;
    
    @media @desktop, @laptop{
            width: @max-width;
        }

        @media @tablet{
           width: @mid-width;
        }

        @media @phablet{
            width: @mod-width;
        }

        @media @phone{
            width: 100%;
        }
}
@media (min-width: 992px) {
  .use-cases-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5rem;
    align-items: stretch;
  }

  .use-case-card {
    display: flex;
    flex-direction: column;
    border-radius: 16px;

    &__header {
      flex-direction: column;
      align-items: stretch;
      padding: 0;
      cursor: default;
      pointer-events: none; // Static card header on desktop
    }

    &__avatar {
      padding: 1.5rem 1rem 1.25rem;

      img {
        width: 136px;
        height: 136px;
        border: 0;
      }
    }

    &__title-row {
      justify-content: center;
      padding: 0.9rem 1rem;
      border-top: 1px solid var(--border-color);
      border-bottom: 1px solid var(--border-color);
    }

    &__title {
      text-align: center;
      font-size: 0.92rem;
      letter-spacing: 0.04em;
    }

    &__toggle {
      display: none;
    }

    &__panel {
      display: block; // Always expanded on desktop
      border-top: 0;
      padding: 1.25rem 1.35rem 1.5rem;
    }
  }
}
</style>