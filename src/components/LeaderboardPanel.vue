<script setup>
import { Award, Star } from 'lucide-vue-next'
import { formatRating } from '../utils/ratings'

defineProps({
  providers: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <div class="panel leaderboard-panel">
    <div class="section-heading">
      <div>
        <p class="eyebrow">达人排行榜</p>
        <h2>按成交量和好评率综合排序</h2>
      </div>
      <Award :size="22" />
    </div>

    <article v-for="(provider, index) in providers" :key="provider.id" class="rank-row">
      <span class="rank-number">{{ index + 1 }}</span>
      <div>
        <h3>{{ provider.name }}</h3>
        <p>{{ provider.serviceTypes.join('、') }} · {{ provider.areas }}</p>
      </div>
      <div class="rank-metrics">
        <span>{{ provider.completedDeals }} 单成交</span>
        <span><Star :size="15" /> {{ formatRating(provider.ratingAverage) }}</span>
        <span>{{ Math.round(provider.goodRate * 100) }}% 好评</span>
      </div>
    </article>

    <div v-if="!providers.length" class="empty-state large">暂无服务者入驻。</div>
  </div>
</template>
