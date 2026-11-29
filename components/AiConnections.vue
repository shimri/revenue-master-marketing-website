<script setup>
import assistantIcon from '@/assets/img/home/icon3.svg';
import clientsIcon from '@/assets/img/home/icon10.svg';
import telegramIcon from '@/assets/img/home/icon11.svg';
const { t } = useI18n();
const connections = computed(() => ['chatgpt', 'clients', 'telegram'].map((id, index) => ({
  id, icon: [assistantIcon, clientsIcon, telegramIcon][index], title: t(`aiConnections.${id}.title`), description: t(`aiConnections.${id}.description`),
})));
</script>

<template>
  <section class="connections-section" aria-labelledby="ai-connections-title">
    <p class="text-sm font-semibold text-primary-1000 mb-3">{{ $t('aiConnections.eyebrow') }}</p>
    <h2 id="ai-connections-title" class="text-2xl md:text-4xl leading-tight font-semibold mb-4 max-w-3xl">{{ $t('aiConnections.title') }}</h2>
    <p class="text-base leading-7 text-secondary mb-8">{{ $t('aiConnections.description') }}</p>
    <div class="grid md:grid-cols-3 gap-6">
      <article v-for="connection in connections" :key="connection.id" class="connection-card">
        <img :src="connection.icon" alt="" class="h-12 w-12 mb-6" />
        <h3 class="text-lg font-semibold mb-3">{{ connection.title }}</h3>
        <p class="text-base leading-7 text-secondary">{{ connection.description }}</p>
      </article>
    </div>
    <p class="text-sm leading-7 text-secondary mt-6 pt-6 border-t border-gray-200">{{ $t('aiConnections.accessDescription') }}</p>
  </section>
</template>

<style scoped>
.connections-section { background: #faf7f5; border-radius: 24px; padding: 40px; margin-bottom: 80px; }
.connection-card { background: white; padding: 28px; border-radius: 16px; border: 1px solid #ece3df; }
@media (max-width: 639px) {
  .connections-section { padding: 28px 20px; }
  .connection-card { padding: 24px; }
}
</style>
