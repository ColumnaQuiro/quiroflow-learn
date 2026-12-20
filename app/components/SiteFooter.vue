<script setup lang="ts">
const { t } = useLocale()
</script>

<template>
  <footer class="footer">
    <div class="wrap inner">
      <span>{{ t.stillStuck }} <a :href="`mailto:${SUPPORT_EMAIL}`" class="mail">{{ SUPPORT_EMAIL }}</a></span>
      <span class="links">
        <a :href="SITE_URL">quiroflow.com</a>
        <span class="sep" aria-hidden="true">|</span>
        <a :href="DEVELOPERS_URL">{{ t.developers }}</a>
      </span>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: 96px;
  border-top: 1px solid var(--color-line);
}
.inner {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 32px;
  align-items: center;
  justify-content: space-between;
  padding-top: 40px;
  padding-bottom: 56px;
  font-size: 14px;
  color: var(--color-ink-muted);
}
.mail {
  color: var(--color-ink-900);
  font-weight: 500;
}
.links {
  display: flex;
  gap: 12px;
}
.links a {
  color: var(--color-ink-muted);
}
.sep {
  color: var(--color-sep);
}
</style>
