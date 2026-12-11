<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { CountryDescriptions } from '@/utils/descriptors'
import { formatCounts } from '@/utils/stringHelpers'
import { useHomeStore } from '../stores/HomeStore'; 
import CountryComponent from './CountryComponent.vue';
const homepageStore = useHomeStore();


// Assuming homepageStore.categories is an array of objects like: { name: string, count: number, slug: string }
const countriesTales = computed(() => {
  const countries = [...homepageStore.countries];
  
  if (countries.length === 0) return { focusCountry: null, pillCountries: [] };

  // Sort descending by count to find the category with the most tales
  countries.sort((a, b) => b.talesCounter - a.talesCounter);

  const focusCountry = countries[0];
  const pillCountries = countries.slice(1, 6); // Takes up to the next 5 top categories as pills

  return { focusCountry, pillCountries };
});

</script>

<template>

   <section
    v-if="countriesTales.focusCountry && countriesTales.pillCountries.length"
    class="countries-section"
    aria-labelledby="top-countries-heading"
  >
     <header class="section-header section-header--max">
    <h2 class="section-header__title">
      Top Countries
    </h2>
    <div class="section-header__lines">
      <p class="section-header__lines--item"></p>
      <p class="section-header__lines--item"></p>
    </div>
              <RouterLink to="/countries"  class="btn btn--secondary">
                Explore All
              </RouterLink>
 </header>

  <div class="discovery-top-container" v-if="countriesTales.focusCountry">
  
  <!-- 1. FOCUS COUNTRY (Most tales - styled prominently) -->

  <div class="discovery-top-container__focus">

      <CountryComponent 
        :country="countriesTales.focusCountry" 
        type="focus" 
      />
    
  </div>

   <div class="discovery-top-container__pills">

    <CountryComponent 
        v-for="country in countriesTales.pillCountries" 
        :key="country.country"
        :country="country" 
        type="pill" 
      />

  </div>
 
</div>
  </section>

</template>

<style lang="less" scoped>
@import "@/assets/css/discovery-container.less";
</style>