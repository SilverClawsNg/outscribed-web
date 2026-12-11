<script setup lang="ts"> 

// --- IMPORTS ---
import { ref, onMounted, watch, onUnmounted } from 'vue' // 🛡️ Fix 2: Added missing 'watch' hook import
import { usePromptStore } from '../stores/PromptStore.ts'; 
import { usePromptListFilterStore } from '../stores/PromptListFilterStore.ts'; 
import { useRouter, useRoute } from 'vue-router'
import { APIError } from '@/api/apiTypes.ts'
import PageStatusMessage from '@/components/PageStatusMessage.vue'
import { useModalStore } from '@/stores/modalStore'
import InfiniteScroller from '@/components/InfiniteScroller.vue'
import PromptComponent from '../components/PromptComponent.vue'
import SvgIcons from '@/components/SvgIcons.vue'
import type { PromptSortType } from '@/utils/enumHelper.ts';
import OutScribedBanner from '@/components/OutScribedBanner.vue';

// --- INITIALIZE STORES ---
const promptStore = usePromptStore();
const promptFilterStore = usePromptListFilterStore();
const router = useRouter()
const route = useRoute()
const modalStore = useModalStore()

// --- DEFINE & INITIALIZE LOCAL VARIABLES ---
const isLoading = ref(true)
const loadingError = ref<APIError | null>(null)
const wasCleaned = ref(false)

const currentPath = encodeURIComponent(route.fullPath)

// --- DEFINE PAGE FUNCTIONS ---
function redirectToLogin() {
  router.push(`/login?returnUrl=${currentPath}`)
}


// --- DEFINE PAGE INITIALIZATION ---
async function initPage() {

  console.log('🚀 [Writer Lists View]: Presence verified via hint. Dispatching data fetch...')

  // 1. Hydrate and check if the incoming URL string was pristine
  const { isClean } = promptFilterStore.rehydrate(route.query);

  // 2. 🛑 INTERCEPT TRASH: If parameters were stripped, update browser bar and halt!
  if (!isClean) {
    console.log('[Firewall] Stomping out double API call. Syncing browser string first...')
    
    wasCleaned.value  = true;
     isLoading.value = true;
    loadingError.value = null;

    await router.replace({
      path: route.path,
      query: promptFilterStore.getAsDictionary()
    })
    
    // Abort this execution flow completely! 
    // The router update triggers your route.query watcher, handling the fetch smoothly.
    return
  }

  // 2. Build the targeted API request endpoint string from those validated details
  // 🛡️ Fix 4: Changed 'filterStore' to your actual variable 'promptFilterStore'
  const cleanApiPath = promptFilterStore.buildApiPath(promptStore.baseRoute);

  // 3. Fetch from store
  const { success, error } = await promptStore.loadPrompts(cleanApiPath)

  if (!success) {
    if (error) {
    loadingError.value = error
  }
  else{
    loadingError.value = new APIError(
        500,
        'Unknown Error!',
        'Unknown error occured while retrieving drafts. Refresh page and try again.'
      );
  }
  }

  // No matter the result, stop loading
  isLoading.value = false

  if (success) {
     console.log('[Prompts View] About to hydrate....')
    await promptStore.hydrate(); 
  }
}

// --- Watch Route Changes ---
watch(
  () => route.fullPath,
  async (newPath, oldPath) => {
    if (newPath === oldPath) return

     isLoading.value = true;
    loadingError.value = null;

    await initPage() // fetch only; apiUrl/pageTitle already correct
  },
  { immediate: true }
)

async function setSort(sort: PromptSortType) {
  // 1. Update the store
  promptFilterStore.sort = sort;
   isLoading.value = true;
    loadingError.value = null;

  // 2. Push/Replace the URL query. 
  // This single call updates the browser URL AND automatically triggers your route watcher 
  // (or page reload hook) to fetch the data cleanly without a double-firewall trip.
  await router.replace({
    path: route.path,
    query: promptFilterStore.getAsDictionary()
  });
}

// inside your HomeView.vue
onUnmounted(() => {
  promptStore.abort();
});

const openIndex = ref<number | null>(0)

const toggleScenario = (index: number) => {
  openIndex.value = openIndex.value === index ? null : index
}

</script>

<template>
 
  <template v-if="isLoading">

   <div class="loader" role="status" aria-label="Loading prompt">
  <p class="loader__dot"></p>
</div>

  </template>
  
  <template v-else-if="loadingError">

     <PageStatusMessage 
      :title="loadingError.title || 'Error Loading Lists'" 
      :message="loadingError.detail || 'An unexpected error occurred.'"
      icon="warning"
      :is-standalone="true">
        <template v-if="loadingError.status == 401" #actions>
        <button class="btn btn--primary"  @click="redirectToLogin">Login</button>
      </template>
        <template v-else-if="loadingError.definition" #actions>
           <button class="btn btn--primary"  @click="modalStore.push('ProblemDefinition', 'Problem Detail', loadingError)"  >
            More Details
          </button>
        </template>
    </PageStatusMessage>

  </template>

  <template v-else>

     <header class="page-header">
        <h1 class="page-header__title">Daily Prompts</h1>
        <p class="page-header__subtitle">
          Get a head start for your next tale with daily prompts
        </p>
      </header>
   
      <template v-if="wasCleaned">

     <div class="container">
       <PageStatusMessage 
              title="Invalid Filters Removed!" 
              message="Some filter values in the URL were invalid and removed. We are showing the best matching results. Use the filter button above to filter correctly."
              icon="warning" 
              :is-bordered="true"
            />
     </div>

    </template>
    
  <template v-if="promptStore.prompts && promptStore.prompts.length > 0">

      <InfiniteScroller
      :has-next="promptStore.hasNext"
      :is-fetching="promptStore.isFetchingMore"
      :error="promptStore.loadMoreError"
      @load-more="promptStore.loadMorePrompts"
      @retry="promptStore.loadMorePrompts">

 <div class="grid-container">

    <PromptComponent
        v-for="(item, index) in promptStore.prompts"
        :key="item.dailyPromptId"
        :item="item"
        :is-open="openIndex === index"
        @toggle="toggleScenario(index)"
      />

  </div>
    
    </InfiniteScroller>

       <!-- Fixed Bottom Filter & Sort Footer -->
    <footer class="page-footer-bar">
      <div class="page-footer-bar__inner">
        <!-- Quick Sort: Newest -->
        <button 
          type="button" 
          class="footer-filter-btn link-background" 
          :class="{ active: promptFilterStore.sort === '-1' || promptFilterStore.sort === 'MostRecent' }"
          @click="setSort('MostRecent')"
        >
          Newest
        </button>

        <!-- Quick Sort: Oldest -->
        <button 
          type="button" 
          class="footer-filter-btn link-background" 
          :class="{ active: promptFilterStore.sort === 'MostRecommended' }"
          @click="setSort('MostPopular')"
        >
         Most Popular
        </button>

        <!-- More Filters Modal Trigger -->
        <button 
          type="button" 
          class="footer-filter-btn footer-filter-btn--more" 
           @click="modalStore.push('PromptFilter', 'Filter Prompts')"
        >
         
          More filters
        </button>
      </div>
    </footer>

  </template>

  <template v-else>
   <div class="container">
      <PageStatusMessage 
               title="No Prompt Found!"
      message="Sorry. No prompts were found matching your filter requirements."
              icon="inbox" 
              :is-bordered="true"
            />
  
   </div>
  </template>

  </template>

</template>

<style scoped lang="less">
@import "@/assets/css/use-case.less";


.grid-container {
   width: @mid-width;
 max-width: calc(100% - 20px);
 margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.85rem;
}

  </style>