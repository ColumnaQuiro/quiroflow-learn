<script setup lang="ts">
// The topics sidebar is for finding your way around a topic; the home and
// search pages already list everything, full width, so it is left off there.
useSearchHead()

const route = useRoute()
const withSidebar = computed(() => Boolean(route.params.collection))
</script>

<template>
  <NuxtRouteAnnouncer />
  <SiteHeader />
  <div class="wrap shell" :class="{ 'with-sidebar': withSidebar }">
    <CategorySidebar v-if="withSidebar" />
    <div class="shell-main">
      <NuxtPage />
    </div>
  </div>
  <SiteFooter />
  <SearchDialog />
</template>

<style scoped>
.shell.with-sidebar {
  display: flex;
  align-items: flex-start;
  gap: 56px;
  padding-top: 48px;
}
.shell-main {
  flex: 1;
  min-width: 0;
}
@media (max-width: 960px) {
  .shell.with-sidebar {
    display: block;
    padding-top: 24px;
  }
}
</style>
