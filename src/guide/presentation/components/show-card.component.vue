<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

defineProps({
  show: {
    type: Object,
    required: true
  }
})

function goToSite(url) {
  window.open(url, '_blank')
}

function shareShow(name, url) {
  navigator.clipboard.writeText(`${name} - ${url}`)
  alert(t('home.share') + ': ' + name)
}
</script>

<template>
  <pv-card class="m-2 shadow-2 border-round" style="width: 20rem">
    <template #header>
      <pv-image
          :src="show.image?.medium"
          :alt="show.name"
          width="100%"
          preview
      />
    </template>

    <template #title>
      {{ show.name }}
    </template>

    <template #content>
      <p><strong>{{ t('card.language') }}:</strong> {{ show.language }}</p>
      <p><strong>{{ t('card.genres') }}:</strong> {{ show.genres?.join(', ') }}</p>
      <p><strong>{{ t('card.rating') }}:</strong> {{ show.rating?.average ?? '-' }}</p>
      <p><strong>{{ t('card.premiered') }}:</strong> {{ show.premiered }}</p>
      <p><strong>{{ t('card.status') }}:</strong> {{ show.status }}</p>
    </template>

    <template #footer>
      <div class="flex justify-content-between">
        <pv-button
            :label="t('home.goToSite')"
            icon="pi pi-external-link"
            @click="goToSite(show.url)"
            outlined
            size="small"
        />
        <pv-button
            :label="t('home.share')"
            icon="pi pi-share-alt"
            @click="shareShow(show.name, show.url)"
            size="small"
        />
      </div>
    </template>
  </pv-card>
</template>
