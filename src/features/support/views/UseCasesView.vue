<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useUseCases } from '@/composables/useUseCases'
import OutScribedBanner from '@/components/OutScribedBanner.vue'

const { allUseCases, resolveAvatarUrl } = useUseCases()

const openIndex = ref<number | null>(0)

const toggleScenario = (index: number) => {
  openIndex.value = openIndex.value === index ? null : index
}

</script>

<template>

  <section class="use-cases-page">

     <!-- Header Section -->
      <div class="page-header">
        <h1 class="page-header__title">Ways to OutScribe</h1>
        <p class="page-header__subtitle">
          Explore real-world scenarios showing how everyday ideas, debates, and memories become compelling stories.
        </p>
      </div>

  <template v-if="allUseCases.length > 0">

      <div class="use-cases-grid">

      <article
        v-for="(item, index) in allUseCases"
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

  </template>

  <template v-else>
    <PageStatusMessage
      title="No Use Case Found!"
      message="We did not find any use case."
      icon="inbox"
      :is-standalone="true"
      />
  </template>
   
  </section>
   <OutScribedBanner placement="bottom"/>
</template>

<style scoped lang="less">
@import "@/assets/css/use-case.less";

.use-cases-page{
  width: @mid-width;
 max-width: calc(100% - 20px);
 margin: 0 auto;
}

  </style>