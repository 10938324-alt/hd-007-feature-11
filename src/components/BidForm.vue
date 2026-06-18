<script setup>
import { computed, reactive } from 'vue'
import { Send } from 'lucide-vue-next'

const props = defineProps({
  requestId: {
    type: String,
    required: true
  },
  providers: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['submit'])

const form = reactive({
  providerId: '',
  amount: '',
  promise: ''
})

const providerOptions = computed(() => props.providers)

function submit() {
  emit('submit', {
    requestId: props.requestId,
    providerId: form.providerId,
    amount: form.amount,
    promise: form.promise
  })
  Object.assign(form, { providerId: '', amount: '', promise: '' })
}
</script>

<template>
  <form class="bid-form" @submit.prevent="submit">
    <select v-model="form.providerId" :disabled="!providerOptions.length" required>
      <option value="" disabled>选择服务者报价</option>
      <option v-for="provider in providerOptions" :key="provider.id" :value="provider.id">
        {{ provider.name }} · {{ provider.serviceTypes.join('、') }}
      </option>
    </select>
    <input v-model.trim="form.amount" required placeholder="报价金额，如 120元" />
    <input v-model.trim="form.promise" required placeholder="服务承诺，如 2 小时内上门" />
    <button class="primary-button compact" :disabled="!providerOptions.length" type="submit">
      <Send :size="16" />
      报价
    </button>
  </form>
</template>
