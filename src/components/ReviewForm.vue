<script setup>
import { reactive } from 'vue'
import { Star } from 'lucide-vue-next'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  requestId: {
    type: String,
    required: true
  },
  targetId: {
    type: String,
    required: true
  },
  authorType: {
    type: String,
    required: true
  },
  targetType: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['submit'])

const form = reactive({
  score: 5,
  comment: ''
})

function submit() {
  emit('submit', {
    requestId: props.requestId,
    targetId: props.targetId,
    authorType: props.authorType,
    targetType: props.targetType,
    score: Number(form.score),
    comment: form.comment
  })
  Object.assign(form, { score: 5, comment: '' })
}
</script>

<template>
  <form class="review-form" @submit.prevent="submit">
    <strong>{{ title }}</strong>
    <div class="rating-row">
      <button
        v-for="value in 5"
        :key="value"
        :class="{ active: value <= form.score }"
        type="button"
        :aria-label="`${value} 星`"
        @click="form.score = value"
      >
        <Star :size="18" />
      </button>
    </div>
    <textarea v-model.trim="form.comment" required rows="2" placeholder="写下本次服务体验"></textarea>
    <button class="secondary-button compact" type="submit">提交评价</button>
  </form>
</template>
