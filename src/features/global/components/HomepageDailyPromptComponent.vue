<script setup lang="ts">
import { computed, watch, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useHomeStore } from '../stores/HomeStore'; 
import { useModalStore } from '@/stores/modalStore'
import { CategoryDescriptions } from '@/utils/descriptors'
import type { CreateTalePayload } from '@/features/tales/types/TalesTypes'
import SvgIcons from '@/components/SvgIcons.vue';
import { formatCounts } from '@/utils/stringHelpers';

const homepageStore = useHomeStore();
const dailyPrompt = computed(() => homepageStore.dailyPrompt ?? null)
const modalStore = useModalStore()

const talesCount = ref<number>(0)

function handleOutscribe() {
  if (!dailyPrompt.value) return

  modalStore.push('CreateTale', 'Create Tale', {
    dailyPromptId: dailyPrompt.value.dailyPromptId,
    category: dailyPrompt.value.suggestedCategory
  } satisfies CreateTalePayload)
}

watch(
  () => homepageStore.dailyPrompt?.activeDate,
  async (activeDate) => {
    if (!activeDate) {
      talesCount.value = 0;
      return;
    }

    talesCount.value = await homepageStore.getTagCount(activeDate);
  },
  { immediate: true }
);

</script>
<template>
  <section
    v-if="dailyPrompt"
    class="prompt-feature"
    aria-labelledby="prompt-feature-heading"
  >
    <!-- Left Column: Editorial Anchor -->
    <div class="prompt-feature__lead">
      <div class="prompt-feature__lead-content">
        <span class="prompt-feature__eyebrow">
          <SvgIcons name="star" :size="18" />
          <span>Daily Prompt</span>
        </span>

        <h2 id="prompt-feature-heading" class="prompt-feature__title">
         Thinking<br />Caps On
        </h2>

        <p class="prompt-feature__subtitle">
          Get a head start for your next tale
        </p>

        <RouterLink
            v-if="talesCount > 0"
            :to="{ path: '/tales', query: { prompt: dailyPrompt.activeDate } }"
            class="prompt-feature__tales-link"
            >
            <span>
                Read {{ formatCounts(talesCount) }} {{ talesCount === 1 ? 'Tale' : 'Tales' }}
            </span>
            <span aria-hidden="true">&rarr;</span>
            </RouterLink>

      </div>
    </div>

    <!-- Right Column: Glowing Prompt Box + Gold CTA -->
    <div class="prompt-feature__body">
      <div class="prompt-feature__box">
        <p class="prompt-feature__text">{{ dailyPrompt.text }}</p>
      </div>

      <div class="prompt-feature__actions">
        <button
          type="button"
          class="prompt-feature__cta"
          @click="handleOutscribe"
        >
          <span>OutScribe</span>
         
        </button>

        <RouterLink to="/prompts" class="prompt-feature__archive-link">
          <span>Past Prompts</span>
          <span aria-hidden="true">&rarr;</span>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style lang="less" scoped>
@import "@/assets/css/variables.less";

/* =============================================================
- DAILY PROMPT FEATURE (Matches Trending Feature Interlude)
- ============================================================= */

.prompt-feature {
  max-width: calc(100% - 20px);
  margin: 2.5rem auto;
  border-radius: 6px;
  border: 1px solid #051125;
  overflow: hidden;
  position: relative;
  color: #f5f5f5;
  background:
    radial-gradient(circle at 18% 22%, rgba(157, 210, 255, 0.14) 0%, transparent 48%),
    linear-gradient(135deg, #033750 0%, #051125 65%, #08182e 100%);
  display: flex;

  @media @smallDevice {
    flex-direction: column;
    width: @min-width;
  }

  @media @largeDevice {
    width: @mid-width;
  }

  &__lead {
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 3rem 2rem 2.25rem;

    @media @smallDevice {
      border-bottom: 1px solid rgba(157, 210, 255, 0.18);
      width: 100%;
    }

    @media @largeDevice {
      border-right: 1px solid rgba(157, 210, 255, 0.2);
      width: 50%;
    }
  }

  &__lead-content {
    max-width: 420px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }

  &__eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.3rem 0.75rem;
    border: 1px solid rgba(157, 210, 255, 0.28);
    border-radius: 99999px;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: #9dd2ff;
  }

  &__title {
    margin: 0;
    font-size: clamp(2.4rem, 4.5vw, 3.6rem);
    font-weight: 900;
    line-height: 1.03;
    letter-spacing: -0.025em;
    color: #ffffff;
  }

  &__subtitle {
    margin: 0;
    font-size: clamp(1rem, 1.35vw, 1.15rem);
    font-weight: 400;
    line-height: 1.55;
    color: #d4d4d4;
  }

  &__body {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 1.75rem;
    padding: 2.25rem 1.75rem 1.75rem;

    @media @smallDevice {
      width: 100%;
    }

    @media @largeDevice {
      width: 50%;
    }
  }

  &__box {
    border-bottom: 1px solid rgba(157, 210, 255, 0.18);
    padding-bottom: 1.75rem;
    //margin-bottom: 1.5rem;
    //padding: 1.35rem 1.5rem;
    //border-radius: 10px;
    //border: 1px solid rgba(157, 210, 255, 0.34);
    //background: linear-gradient(155deg, rgba(255, 255, 255, 0.09) 0%, rgba(157, 210, 255, 0.04) 100%);
   

  }

  &__text {
    font-size: 0.98rem;
    line-height: 1.65;
    font-weight: 600;
    color: #f5f5f5;
    font-style: italic;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;

    @media @smallDevice {
      justify-content: center;
    }
  }

  &__cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    padding: 0.85rem 1.65rem;
    border: none;
    border-radius: 99999px;
    background-color: #d99b00;
    color: #111111;
    font-size: 0.92rem;
    font-weight: 700;
    letter-spacing: 0.01em;
    cursor: pointer;
    transition: transform 0.15s ease, filter 0.15s ease;

      // ::before pseudo-element creating the clean circled plus sign
    &::before {
      content: "+";
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      width: 20px;
      height: 100%;
      font-size: 1.2rem;
      font-weight: inherit;
      line-height: 1;
      //margin-top: -0.25rem;
      color:inherit;
      border-radius: 50%;
      transition: transform 0.2s ease;
    }

    &:hover {
      filter: brightness(1.06);
      transform: translateY(-1px);
    }
  }

  &__tales-link,
  &__archive-link {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.9rem;
    font-weight: 600;
    color: #9dd2ff;
    text-decoration: none;
    transition: color 0.15s ease, transform 0.15s ease;

    &:hover {
      color: #ffffff;
      transform: translateX(2px);
    }
  }
}

</style>