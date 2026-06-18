<script setup>
import { BriefcaseBusiness, Star } from 'lucide-vue-next'
import { formatRating } from '../utils/ratings'

defineProps({
  providers: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <div class="directory">
    <article v-for="provider in providers" :key="provider.id" class="provider-card">
      <header>
        <div>
          <h3>{{ provider.name }}</h3>
          <p>{{ provider.serviceTypes.join('、') }}</p>
        </div>
        <BriefcaseBusiness :size="20" />
      </header>

      <dl class="provider-meta">
        <div>
          <dt>服务范围</dt>
          <dd>{{ provider.areas }}</dd>
        </div>
        <div>
          <dt>收费参考</dt>
          <dd>{{ provider.priceGuide }}</dd>
        </div>
        <div>
          <dt>经验介绍</dt>
          <dd>{{ provider.profile }}</dd>
        </div>
      </dl>

      <div class="provider-score">
        <span><Star :size="16" /> {{ formatRating(provider.ratingAverage) }}</span>
        <span>{{ provider.completedDeals }} 单成交</span>
        <span>{{ Math.round(provider.goodRate * 100) }}% 好评</span>
      </div>

      <div v-if="provider.photos?.length" class="photo-grid readonly">
        <img v-for="photo in provider.photos" :key="photo" :src="photo" alt="服务作品" />
      </div>
    </article>

    <div v-if="!providers.length" class="empty-state large">还没有服务者入驻。</div>
  </div>
</template>
