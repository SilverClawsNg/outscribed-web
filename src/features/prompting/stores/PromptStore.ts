import { defineStore } from 'pinia';
import { ref } from 'vue';
import { APIError } from '@/api/apiTypes';
import type {GetPromptsResponse, DailyPromptDto, GetTagsCountResponse} from '../types/PromptTypes'
import { usePromptListFilterStore } from './PromptListFilterStore'
import { getAsync } from '@/api/apiGetServices'
import { postAsync } from '@/api/apiPostServices';

// Native JS Set wrapper implementation shortcut
class HashSetOrSet extends Set<string> {}

export const usePromptStore = defineStore('promptStore', () => {

   // State
  const prompts = ref<DailyPromptDto[]>([]);
  const awaitingHydration = ref<DailyPromptDto[]>([]);

  //Filter
  const filterStore = usePromptListFilterStore()

   // Loading and Tracking flags matching your C# states
  const isFetchingMore = ref<boolean>(false);
  const hasNext = ref<boolean>(false);
  const pointer = ref<string | null>('1');
  const anchor = ref<string | null>(null);
  const baseRoute = ref<string>('/api/prompts'); 
  const loadMoreError = ref<APIError | null>(null)

  // Cancellation
  let feedController: AbortController | null = null;
 let hydrateController: AbortController | null = null;


  // 1. Initial Load Path
  async function loadPrompts(apiPathWithFilters: string): Promise<{ success: boolean; error: APIError | null }> {

    try {

        // Spawn a fresh controller instance for this specific execution pass
          feedController = new AbortController();

      // Note: Assuming getAsync is part of your API client layer
      const outcome = await getAsync<GetPromptsResponse>(apiPathWithFilters, true, {} as GetPromptsResponse,
        feedController.signal
      );

      // Consideration 1: Check if any error and immediately return to caller
      if (outcome.isFailure) {
        return { success: false, error: outcome.error || null };
      }
      
      // Consideration 2: Reconcile updates if data was retrieved
      if (outcome.isSuccess && outcome.value?.prompts?.length) {

        // Commit clean data to store state
        hasNext.value = outcome.value.hasNext;
        pointer.value = outcome.value.pointer;
        anchor.value = outcome.value.anchor;

        prompts.value = outcome.value.prompts;
        awaitingHydration.value = outcome.value.prompts;

      } else {
        // Clear store list if server explicitly returned nothing/null to prevent stale state bleed
        
        reset()
      }

      // Success! The caller handles toggling its loading state and grabbing data from the store reactively.
      return { success: true, error: null };

    } catch (err: any) {
      // Fail-safe catch-all wrapper
      return { 
        success: false, 
        error: err?.error || new APIError(500, 'Internal Client Error', err.message || 'An unexpected error occurred.') 
      };
    }
  }

  
  async function loadMorePrompts() {
    // 1. Load structural batch into UI array stream
    await executeLoadMoreTales();
  
    // 2. Clear out the new batch references immediately after the scroll render cycle
    await hydrate(); 
  }
  
    // 2. Infinite Scroll Path (LoadMore)
    async function executeLoadMoreTales() {
  
    if (isFetchingMore.value || !hasNext.value) return;

    isFetchingMore.value = true;

    try {

        // Spawn a fresh controller instance for this specific execution pass
        feedController = new AbortController();

        const nextPageUrl = filterStore.buildApiPath(baseRoute.value, pointer.value, anchor.value)

        const outcome = await getAsync<GetPromptsResponse>(nextPageUrl, true, {} as GetPromptsResponse,
          feedController.signal
        )

    if (outcome.isFailure) {
          if (outcome.error) {
            loadMoreError.value = outcome.error
          }
            else{
                loadMoreError.value = new APIError(
                    500,
                    'Unknown Error!',
                    'Unknown error occured while retrieving prompt. Refresh page and try again.'
                );
            }

            return
        }

    // Consideration 2: Reconcile updates if data was retrieved
         if (outcome.isSuccess && outcome.value?.prompts?.length) {
          // Reconcile updates against incoming block (handles slower message brokers)
          
          // Commit clean data to store state
          hasNext.value = outcome.value.hasNext;
          pointer.value = outcome.value.pointer;
          
          // Filter duplicates already caught by state or top navigation creations
          const existingIds = new HashSetOrSet(prompts.value.map(t => t.dailyPromptId));
          // 1. Filter out duplicates and immediately shape the raw inputs into valid DTO structures
          const freshItems = outcome.value.prompts
            .filter((t: any) => !existingIds.has(t.dailyPromptId));

           prompts.value.push(...freshItems);

             // 📌 Append the new batch to the staging queue
        awaitingHydration.value.push(...freshItems);
      
        } else{ 
          // stop infinite scrolling by setting has next to false
          hasNext.value = false
          pointer.value ='-1'
        }
       
        } catch (err) {
            console.error("Handled gracefully:", err)
          }finally {
          isFetchingMore.value = false;
        }
  
    }
   

    /**
     * 💧 Parameterless Hydration (Self-Draining)
     */
    async function hydrate(): Promise<void> {
      if (awaitingHydration.value.length === 0) return;
  
      // 🛡️ Lock-free Snapshot: Copy references and clear immediately to 
      // prevent rapid subsequent scroll ticks from causing double-hydration.
      const itemsToHydrate = [...awaitingHydration.value];
      awaitingHydration.value = [];
  
      // Run the actual network metrics update over the isolated snapshot array
      await executeHydration(itemsToHydrate);
    }
  
  
    /**
     * Resilient Hydrator structured directly around ApiResult contracts
     */
   async function executeHydration(currentBatch: DailyPromptDto[]) {
  const maxRetries = 2; // Loops: 0, 1, 2 (Total 3 attempts)
  const promptDates = [...new Set(currentBatch.map((x) => x.activeDate))];

  console.log('[Prompts View] Executing hydration....')

  for (let i = 0; i <= maxRetries; i++) {
    try {
      hydrateController?.abort();
      hydrateController = new AbortController();

      const outcome = await postAsync<GetTagsCountResponse>(
        'api/tags/count',
        { activeDates: promptDates },
        true,
        hydrateController.signal
      );

      if (outcome.isSuccess && outcome.value) {
        const countsByDate = new Map<string, number>();
        for (const entry of outcome.value.tagsCounts ?? []) {
          countsByDate.set(entry.activeDate, entry.talesCounter);
        }

        // Iterate over currentBatch, not awaitingHydration.value
        for (const item of currentBatch) {
          const updatedCount = countsByDate.get(item.activeDate);
          if (updatedCount !== undefined) {
            item.talesCounter = updatedCount;
          }
        }

        activateEngagementButtons(currentBatch);
        return;
      } else {
        if (!outcome.error || !isRetryWorthwhile(outcome.error.status)) {
          activateEngagementButtons(currentBatch);
          return;
        }
      }
    } catch (error) {
      // If aborted intentionally on unmount/navigation, exit without retrying
      if (error instanceof DOMException && error.name === 'AbortError') {
        return;
      }
      /* Network drops are always retry-worthy */
    }

    if (i < maxRetries) {
      const delayDuration = 1000 * (i + 1);
      await new Promise((resolve) => setTimeout(resolve, delayDuration));
    }
  }

  activateEngagementButtons(currentBatch);
}
    /**
     * Translates your Blazor 'IsRetryWorthwhile' logic
     */
    function isRetryWorthwhile(statusCode: number): boolean {
      // Retry on server crashes (5xx), explicit Request Timeout (408), or Rate Limiting (429)
      return statusCode >= 500 || statusCode === 408 || statusCode === 429;
    }
  
    /**
     * Mass unlocks the interactive boundary states across the batch collection
     */
    function activateEngagementButtons(currentBatch: DailyPromptDto[]) {
     
      currentBatch.forEach((prompt) => {
        prompt.ishydrated = true;
         console.log('[Prompts View] Completing....')
      });
    }
  

  // 3. Reset State
 function reset() {
    prompts.value = [];
    pointer.value = '1';
    hasNext.value = false;
    anchor.value = null;
    isFetchingMore.value = false;
    loadMoreError.value = null;
  }

   // 4. Sets the target tale before a modal opens
  function setBaseRoute(apiUrl: any) {
    // We clone it using spread operator so the prompt doesn't alter 
    // the background list until they actually hit 'Save'
    baseRoute.value = apiUrl;
  }

  // 5. Abort request
  function abort() {
    if (feedController) {
      feedController.abort();
      feedController = null;
    }
        if (hydrateController) {
      hydrateController.abort();
      hydrateController = null;
    }
  }
   return {
    prompts, prompt, isFetchingMore, loadMoreError,hasNext, pointer, baseRoute, 
    setBaseRoute, loadPrompts, loadMorePrompts, reset, abort, hydrate
  };

});