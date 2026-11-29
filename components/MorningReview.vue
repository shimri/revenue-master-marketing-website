<script setup>
const selected = ref('pickup');
const { t } = useI18n();
const question = computed(() => t(`pmReview.example.${selected.value}.question`));
</script>

<template>
  <section id="morning-review" class="mb-20 scroll-mt-28" aria-labelledby="morning-review-title">
      <div class="review-introduction">
        <p class="text-sm font-semibold text-primary-1000 mb-3">{{ $t('pmReview.example.eyebrow') }}</p>
        <h2 id="morning-review-title" class="text-2xl md:text-4xl font-semibold leading-tight mb-4">{{ $t('pmReview.example.title') }}</h2>
        <p class="text-base leading-7 text-secondary mb-6">{{ $t('pmReview.example.description') }}</p>
      </div>
    <div class="review-window">
      <div class="window-bar">
        <div class="flex items-center gap-2" aria-hidden="true"><span/><span/><span/></div>
        <p class="text-xs font-semibold">Revenue Master <span aria-hidden="true">/</span> {{ $t('design.demo.workspace') }}</p>
        <span class="window-status" aria-hidden="true">RM</span>
      </div>
      <div class="review-workspace">
        <aside class="review-questions" aria-label="Example questions">
          <p class="text-sm font-semibold mb-1">{{ $t('pmReview.example.hotel') }}</p>
          <p class="text-xs text-secondary mb-7">{{ $t('design.demo.choose') }}</p>
          <div class="flex flex-col gap-3">
          <button v-for="option in ['pickup', 'performance', 'forecast']" :key="option" type="button"
            :aria-pressed="selected === option" @click="selected = option"
            class="question-option focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-1000"
            :class="{ 'selected-question': selected === option }">
            {{ $t(`pmReview.example.${option}.label`) }}
            <span aria-hidden="true">↗</span>
          </button>
          </div>
        </aside>
        <div class="review-conversation" aria-live="polite" aria-atomic="true">
          <p class="text-xs leading-6 text-secondary mb-6">{{ $t('pmReview.example.label') }}</p>
          <p class="text-xs font-semibold mb-2">{{ $t('design.demo.you') }}</p>
          <p class="question-bubble">{{ question }}</p>
          <div class="flex items-center gap-3 mb-4">
            <span class="assistant-avatar" aria-hidden="true">RM</span>
            <p class="text-sm font-semibold">{{ $t('pmReview.example.assistant') }}</p>
          </div>
          <p class="text-base leading-8 mb-7">{{ $t(`pmReview.example.${selected}.answer`) }}</p>
        <div class="why-panel">
          <h3 class="text-sm font-semibold mb-1">{{ $t('pmReview.example.whyTitle') }}</h3>
          <p class="text-sm leading-6 text-secondary">{{ $t(`pmReview.example.${selected}.why`) }}</p>
        </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.review-introduction { max-width: 700px; margin: 0 auto 32px; text-align: center; }
.review-window { max-width: 1040px; margin: auto; border: 1px solid #e6ded9; border-radius: 20px; overflow: hidden; background: white; box-shadow: 0 16px 48px #3519160c; }
.window-bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 24px; border-bottom: 1px solid #e6ded9; color: #63544e; }
.window-bar > div > span { width: 7px; height: 7px; border-radius: 50%; background: #dacbc4; }
.window-status { background: #f5ece8; border-radius: 50%; padding: 7px; font-size: 9px; font-weight: 600; }
.review-workspace { display: grid; grid-template-columns: 280px 1fr; }
.review-questions { padding: 28px 24px; background: #faf7f5; border-right: 1px solid #e6ded9; }
.question-option { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 15px; border: 1px solid #e6ded9; border-radius: 10px; background: white; color: #42312b; text-align: left; font-size: 13px; line-height: 1.6; }
.question-option:hover { border-color: #a81800; }
.selected-question { color: #a81800; border-color: #a81800; background: #fff4ed; font-weight: 600; }
.review-conversation { padding: 32px 40px; min-width: 0; }
.question-bubble { background: #f4f1ef; border-radius: 14px 14px 3px 14px; padding: 16px 20px; line-height: 1.8; font-size: 15px; margin-bottom: 28px; }
.assistant-avatar { width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 10px; font-weight: 600; border-radius: 9px; background: #a81800; color: white; }
.why-panel { padding: 18px; background: #fff7f2; border-left: 2px solid #a81800; border-radius: 0 10px 10px 0; }
@media (max-width: 767px) {
  .review-workspace { grid-template-columns: 1fr; }
  .review-questions { padding: 24px; border-right: none; border-bottom: 1px solid #e6ded9; }
  .review-questions > p:last-of-type { margin-bottom: 16px; }
  .review-questions > div { flex-direction: row; flex-wrap: wrap; }
  .question-option { padding: 10px 12px; font-size: 12px; }
  .review-conversation { padding: 24px; }
  .window-bar { padding: 12px 16px; }
}
@media (max-width: 359px) {
  .review-questions, .review-conversation { padding: 18px; }
  .window-bar > div { display: none; }
}
</style>
