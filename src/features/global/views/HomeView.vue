<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { APIError } from '@/api/apiTypes'
import { useHomeStore } from '../stores/HomeStore'; 

// Sub-components & Stores
import HomepageHeroTestComponent from '../components/HomepageHeroTestComponent.vue';
import HomepageRoadMapComponent from '../components/HomepageRoadMapComponent.vue';
import HomepageTrendingTagsComponent from '../components/HomepageTrendingTagsComponent.vue';
import HomepageHotTalesComponent from '../components/HomepageHotTalesComponent.vue';
import HomepageRecentTalesComponent from '../components/HomepageRecentTalesComponent.vue';
import HomepageUseCasesComponent from '../components/HomepageUseCasesComponent.vue';
import HomepageCategoriesComponent from '../components/HomepageCategoriesComponent.vue';
import HomepageCountriesComponent from '../components/HomepageCountriesComponent.vue';
import HomepageWritersComponent from '../components/HomepageWritersComponent.vue';
import OutScribedBanner from '@/components/OutScribedBanner.vue';
import HomepageDailyPromptComponent from '../components/HomepageDailyPromptComponent.vue';

// 1. Setup Services & State
const homepageStore = useHomeStore();

// --- DEFINE & INITIALIZE LOCAL VARIABLES ---
const isLoading = ref(true)
const loadingError = ref<APIError | null>(null)

// --- DEFINE PAGE INITIALIZATION ---
async function initPage() {
  const { success, error } = await homepageStore.loadhomecontents()

  if (!success) {
    if (error) {
      loadingError.value = error
    } else {
      loadingError.value = new APIError(
        500,
        'Unknown Error!',
        'Unknown error occurred while retrieving homepage contents. Refresh page and try again.'
      );
    }
  }

  isLoading.value = false

  if (success) {
    await homepageStore.hydratePersonals(); 
  }
}

// --- MOUNT PAGE ---
onMounted(async () => {
  await initPage();
})

onUnmounted(() => {
  homepageStore.abort();
});

</script>

<template>

  <HomepageHeroTestComponent/>

  <HomepageRoadMapComponent />

  <HomepageHotTalesComponent />

  <HomepageTrendingTagsComponent />

  <HomepageRecentTalesComponent />

  <HomepageUseCasesComponent />

  <HomepageCategoriesComponent/>

  <HomepageCountriesComponent />

  <HomepageDailyPromptComponent />

  <HomepageWritersComponent />

  <OutScribedBanner placement="bottom"/>

</template>
