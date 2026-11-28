<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { CountryDescriptions } from '@/utils/descriptors'
import { formatCounts } from '@/utils/stringHelpers'
import { useHomeStore } from '../stores/HomeStore.ts'; 
import CountryComponent from './CountryComponent.vue';
import WriterComponent from './WriterComponent.vue';

const homepageStore = useHomeStore();

</script>

<template>

<template v-if="homepageStore.prolificWriters.length > 0">
    
  <header class="section-header section-header--max">
    <h2 class="section-header__title">
      Top Writers
    </h2>
    <div class="section-header__lines">
      <p class="section-header__lines--item"></p>
      <p class="section-header__lines--item"></p>
    </div>
              <RouterLink to="/writers?sort=MostPopular"  class="btn btn--secondary">
                Explore All
              </RouterLink>
  </header>

   <div class="discovery-lower-container">

   <WriterComponent 
        v-for="writer in homepageStore.prolificWriters" 
        :key="writer.creator.accountId"
        :writer="writer" 
        type="pill" 
      />

  </div>

  </template>

<template v-if="homepageStore.newWriters.length > 0">
    
  <header class="section-header section-header--max">
    <h2 class="section-header__title">
      Recent Writers
    </h2>
    <div class="section-header__lines">
      <p class="section-header__lines--item"></p>
      <p class="section-header__lines--item"></p>
    </div>
              <RouterLink to="/writers?sort=MostRecent"  class="btn btn--secondary">
                Explore All
              </RouterLink>
  </header>

   <div class="discovery-lower-container">

  <WriterComponent 
        v-for="writer in homepageStore.newWriters" 
        :key="writer.creator.accountId"
        :writer="writer" 
        type="pill" 
      />

  </div>
   
  </template>

</template>

<style lang="less" scoped>
@import "@/assets/css/discovery-container.less";
</style>