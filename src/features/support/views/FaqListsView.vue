<script setup lang="ts"> 

// --- IMPORTS ---
import { ref } from 'vue'

import FaqListComponent from '../components/FaqListComponent.vue'
import PageStatusMessage from '@/components/PageStatusMessage.vue'
import faqData from '../data/faqs.json'
import OutScribedBanner from '@/components/OutScribedBanner.vue';
import { sanitizeHtml } from '@/utils/markupHelper';


const openIndex = ref<number | null>(0)

const toggleFaq = (index: number) => {
  openIndex.value = openIndex.value === index ? null : index
}

</script>

<template>

  <div class="faq-page">
      
      <!-- Header Section -->
      <div class="page-header">
        <h1 class="page-header__title">Frequently Asked Questions</h1>
        <p class="page-header__subtitle">
          Help topics to get you started on OutScribed including opening & managing account, creating tales, etc. 
        </p>
      </div>
     
 
  <template v-if="faqData.length > 0">


      <div class="faqs-grid">

      <article
        v-for="(item, index) in faqData"
        :key="item.id"
        class="faq-card"
        :class="{ 'is-open': openIndex === index }"
      >
        <button
          type="button"
          class="faq-card__header"
          :aria-expanded="openIndex === index"
          :aria-controls="`faq-panel-${item.question}`"
          @click="toggleFaq(index)"
        >
       
          <span class="faq-card__title-row">
            <h3 class="faq-card__title">{{ item.question }}</h3>
            <span class="faq-card__toggle" aria-hidden="true">
              {{ openIndex === index ? '−' : '+' }}
            </span>
          </span>
        </button>

        <div
          :id="`faq-panel-${item.id}`"
          class="faq-card__panel"
        >
         <div class="rich-text rich-text--faq" v-html="sanitizeHtml(item.answer)"></div>
        </div>
      </article>
      
    </div>

  </template>

  <template v-else>
    <PageStatusMessage
      title="No FAQ Found!"
      message="We did not find any frequently asked question."
      icon="inbox"
      :is-standalone="true"
      />
  </template>

</div>

 <OutScribedBanner placement="bottom"/>
</template>

<style scoped lang="less">
@import "@/assets/css/variables.less";
@import "@/assets/css/rich-text.less";

.faq-page {
  width: @mid-width;
  max-width: calc(100% - 20px);
  margin: 0 auto;
}

.faqs-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.85rem;
}

.faq-card {
  border: 1px solid var(--border-color);
  border-radius: 14px;
  background-color: var(--background-color);
  overflow: hidden;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: var(--heading-text-color);
  }

  &__header {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0.85rem 1rem;
    background: transparent;
    border: 0;
    text-align: left;
    cursor: pointer;
    color: var(--heading-text-color);
  }

  &__avatar {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;

    img {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      object-fit: cover;
      border: 1px solid var(--border-color);
    }
  }

  &__title-row {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }

  &__title {
    margin: 0;
    font-size: 1.15rem;
    font-weight: 400;
    letter-spacing: 0.02em;
    color: var(--heading-text-color);
  }

  &__toggle {
    flex-shrink: 0;
    width: 26px;
    height: 26px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--border-color);
    border-radius: 50%;
    font-size: 1rem;
    line-height: 1;
    color: var(--heading-text-color);
  }

  &__panel {
    display: none;
    padding: 1rem 1.15rem 1.25rem;
    border-top: 1px solid var(--border-color);
  }

  &.is-open &__panel {
    display: block;
  }

}


  </style>