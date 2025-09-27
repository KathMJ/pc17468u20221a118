<script setup>
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ShowService } from '../../infrastructure/services/show.service'
import ShowCard from './show-card.component.vue'

const { t } = useI18n()
const shows = ref([])
const loading = ref(true)
const service = new ShowService()

onMounted(async () => {
  try {
    shows.value = await service.findAll()
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <section aria-label="TVmaze Show Catalogue">
    <h2 class="mb-3">{{ t('home.title') }}</h2>

    <div v-if="loading" class="p-3">Loading…</div>

    <div v-else class="grid">
      <div v-for="s in shows" :key="s.id" class="col-12 sm:col-6 md:col-4 lg:col-3">
        <show-card :show="s" />
      </div>
    </div>
  </section>
</template>
