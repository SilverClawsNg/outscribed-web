<script setup lang="ts">
import { ref } from 'vue'
import { useUseCases } from '@/composables/useUseCases'
import UseCaseComponent from '../components/UseCaseComponent.vue'
import PageStatusMessage from '@/components/PageStatusMessage.vue'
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
        Explore real-world scenarios showing how everyday ideas, debates, and memories become compelling tales.
      </p>
    </div>

    <div v-if="allUseCases.length > 0" class="grid-container">

      <UseCaseComponent
        v-for="(item, index) in allUseCases"
        :key="item.id"
        :item="item"
        :is-open="openIndex === index"
        :avatar-url="resolveAvatarUrl(item.avatar)"
        @toggle="toggleScenario(index)"
      />
    </div>

    <PageStatusMessage
      v-else
      title="No Use Case Found!"
      message="We did not find any use case."
      icon="inbox"
      :is-standalone="true"
    />
  </section>

  <OutScribedBanner placement="bottom" />
</template>

<style scoped lang="less">
@import "@/assets/css/variables.less";

.use-cases-page {
  width: @mid-width;
  max-width: calc(100% - 20px);
  margin: 0 auto;
}


.grid-container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.85rem;
}

</style>