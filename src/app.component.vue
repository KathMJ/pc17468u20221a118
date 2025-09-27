<script setup>
import AppToolbar from './shared/presentation/components/toolbar.component.vue'
import AppFooter from './shared/presentation/components/footer.component.vue'
import ShowCatalogue from './guide/presentation/components/show-catalogue.component.vue'
</script>

<template>
  <div class="surface-ground min-h-screen flex flex-column">
    <app-toolbar />
    <main class="p-4 flex-grow-1">
      <show-catalogue />
    </main>
    <app-footer />
  </div>
</template>



