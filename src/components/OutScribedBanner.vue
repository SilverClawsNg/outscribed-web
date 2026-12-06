<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SvgIcons from './SvgIcons.vue';
import { useModalStore } from '@/stores/modalStore'
const modalStore = useModalStore()

withDefaults(
  defineProps<{
    placement?: 'section' | 'top' | 'bottom'
    omitHow?: boolean
  }>(),
  {
    placement: 'section',
    omitHow:false
  }
)

</script>

<template>

  <aside
    class="os-promo-banner"
    :class="`os-promo-banner--${placement}`"
    aria-label="OutScribed editorial invitation"
  >
    <div class="os-promo-banner__inner">
      <!-- LEFT: Logo + OutScribed | Thin Divider | Byline -->
      <div class="os-promo-banner__brand">
        <RouterLink to="/" class="os-promo-banner__identity">
           <img class="os-promo-banner__icon" src="@/assets/images/icon.png" alt="OutScribed Icon" /> <SvgIcons name="logo" />
        </RouterLink>

        <span class="os-promo-banner__divider" aria-hidden="true"></span>

        <p class="os-promo-banner__byline">
          The Facts, The Fiction, &amp; Everything In-between
        </p>
        
      </div>

      <!-- RIGHT: How It Works + OutScribe CTA -->
      <div class="os-promo-banner__actions">

        <RouterLink v-if="!omitHow" to="/about-us" class="os-promo-banner__how">
          How it works
        </RouterLink>
        <template  v-else>
             <RouterLink to="/faqs" class="os-promo-banner__how">
          FAQs
        </RouterLink>
            <router-link to="/use-cases" class="os-promo-banner__how">
            Use Cases
          </router-link>
        </template>

        <button type="button" @click="modalStore.push('CreateTale', 'Create Tale')" class="os-promo-banner__outscribe">
          OutScribe
        </button>

      </div>
    </div>
  </aside>
</template>


<style lang="less" scoped>
@import "@/assets/css/variables.less";
/* =============================================================
- OUTSCRIBED HOUSE-AD PROMO BANNER (Icon + Byline + CTAs)
- ============================================================= */

.os-promo-banner {
  
  max-width: calc(100% - 20px); // 1300px
  border-radius: 8px;
  border: 1px solid #0b3c58;
  background: linear-gradient(
    115deg,
    #051125 0%,
    #033750 52%,
    #051125 100%
  );
  box-shadow: 0 10px 28px rgba(5, 17, 37, 0.16);
  color: #f5f5f5;
  overflow: hidden;

  &--top {
    margin: 1.25rem auto 2rem;
    width: @min-width

  }

  &--section{
    margin: 3rem auto 1.5rem;
    width: @mid-width;
  }

  &--bottom {
    margin: 3rem auto 1.5rem;
    width: @mid-width;
  }

  &__inner {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: space-between;
    gap: 0.65rem 1rem;
    padding: 0.75rem 1rem;
  }

  &__brand {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    min-width: 0;
  }

  
   
    &__logo{
      
          & svg{
           
            fill: @white-color;

            @media @smallDevice{
 height: 22px;
            }

             @media @largeDevice{
               height: 26px;
            }
          }
    }
  &__icon{
    width: 25px;
    height: auto;
  }

  &__identity {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    text-decoration: none;
  }

  &__logo {
    width: 24px;
    height: 24px;
    display: block;
  }

  &__divider {
    flex-shrink: 0;
    width: 1px;
    height: 18px;
    background-color: rgba(157, 210, 255, 0.35);
  }

  &__byline {
    margin: 0;
    font-size: 0.85rem;
    font-style: italic;
    font-weight: 500;
    line-height: 1.3;
    color: #dbeafe;
  }

  &__actions {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.9rem;
    flex-shrink: 0;
  }

  &__how {
    font-size: 0.82rem;
    font-weight: 600;
    color: #9dd2ff;
     text-decoration: underline;
      text-underline-offset: 3px;
    white-space: nowrap;

    &:hover {
      color: #ffffff;
    
       text-decoration: none;
     
    }
  }

  &__outscribe {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 2.5rem;
    padding: 0 0.95rem;
    border-radius: 99999px;
    column-gap: 0.25rem;
    background-color: @gold-color;
    color: #111111;
    font-size: 0.82rem;
    font-weight: 800;
    text-decoration: none;
    white-space: nowrap;
    transition: filter 0.15s ease, transform 0.15s ease;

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
    }

    
    &:hover {
      filter: brightness(1.06);
      transform: translateY(-1px);
    }
  }
}

@media (max-width: 1320px) {
  .os-promo-banner {
    width: calc(100% - 20px);
    max-width: calc(100% - 20px);
  }
}

@media (max-width: 420px) {
  .os-promo-banner__inner {
    padding: 0.7rem 0.85rem;
  }

  .os-promo-banner__byline {
    font-size: 0.78rem;
  }

  .os-promo-banner__actions {
    justify-content: space-between;
  }
}

// Single horizontal line from 680px upward
@media (min-width: 680px) {
  .os-promo-banner__inner {
    flex-direction: row;
    align-items: center;
    padding: 0.8rem 1.35rem;
  }

  .os-promo-banner__brand {
    flex: 1 1 auto;
    gap: 0.85rem;
  }

  .os-promo-banner__byline {
    font-size: 0.94rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .os-promo-banner__actions {
    gap: 1.2rem;
  }
}
</style>