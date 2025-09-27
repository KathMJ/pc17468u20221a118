<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()

const languages = ref([
  { label: t('toolbar.en'), value: 'en' },
  { label: t('toolbar.es'), value: 'es' }
])

const selectedLanguage = ref(locale.value)

function onChangeLanguage(event) {
  locale.value = event.value
}
</script>

<template>
  <pv-toolbar class="px-3" aria-label="Main Toolbar">
    <template #start>
      <!-- Logo + título -->
      <div class="flex align-items-center gap-2">
        <img
            src="https://logo.clearbit.com/tvmaze.com"
            alt="TVmaze Logo"
            style="height: 32px"
        />
        <span class="text-xl font-bold">{{ t('brand') }}</span>
      </div>
    </template>

    <template #end>
      <!-- Selector de idioma -->
      <pv-select-button
          v-model="selectedLanguage"
          :options="languages"
          option-label="label"
          option-value="value"
          @change="onChangeLanguage"
          aria-label="Language Selector"
      />
    </template>
  </pv-toolbar>
</template>

<style scoped>
.text-xl {
  font-size: 1.25rem;
}
</style>
