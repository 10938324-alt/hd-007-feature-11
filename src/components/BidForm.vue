<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { AlertTriangle, Send } from 'lucide-vue-next'

const props = defineProps({
  requestId: {
    type: String,
    required: true
  },
  requestType: {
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

const priceWarning = ref('')
const showPriceConfirm = ref(false)
const pendingSubmit = ref(false)

const amountRegex = /^\d+(\.\d{1,2})?$/

const providerOptions = computed(() => props.providers)

const selectedProvider = computed(() =>
  props.providers.find((p) => p.id === form.providerId)
)

function extractPrices(priceGuide) {
  const matches = priceGuide.match(/(\d+(\.\d{1,2})?)元/g)
  if (!matches) return []
  return matches.map((m) => parseFloat(m.replace('元', '')))
}

const providerMinPrice = computed(() => {
  if (!selectedProvider.value?.priceGuide) return null
  const allPrices = extractPrices(selectedProvider.value.priceGuide)
  if (!allPrices.length) return null

  if (props.requestType) {
    const segments = selectedProvider.value.priceGuide.split(/[，,、;；]/)
    for (const segment of segments) {
      if (segment.includes(props.requestType)) {
        const matchedPrices = extractPrices(segment)
        if (matchedPrices.length) {
          return Math.min(...matchedPrices)
        }
      }
    }
  }

  return Math.min(...allPrices)
})

const amountValue = computed(() => {
  if (!form.amount) return null
  const cleaned = form.amount.replace(/[^\d.]/g, '')
  return amountRegex.test(cleaned) ? parseFloat(cleaned) : null
})

function validateAmountFormat(value) {
  if (!value) return true
  return amountRegex.test(value)
}

function checkPriceRange() {
  priceWarning.value = ''
  
  if (amountValue.value === null) return
  
  if (providerMinPrice.value !== null && amountValue.value < providerMinPrice.value) {
    priceWarning.value = `当前报价低于您的收费下限 ${providerMinPrice.value} 元，是否确认提交？`
    return
  }
  
  if (providerMinPrice.value !== null && amountValue.value > providerMinPrice.value * 5) {
    priceWarning.value = `当前报价远超合理范围（建议不超过 ${providerMinPrice.value * 5} 元），是否确认提交？`
  }
}

function handleAmountInput(event) {
  let value = event.target.value
  value = value.replace(/[^\d.]/g, '')
  const parts = value.split('.')
  if (parts.length > 2) {
    value = parts[0] + '.' + parts.slice(1).join('')
  }
  if (parts[1] && parts[1].length > 2) {
    value = parts[0] + '.' + parts[1].slice(0, 2)
  }
  form.amount = value
  checkPriceRange()
}

watch([() => form.providerId, () => props.requestType], () => {
  checkPriceRange()
})

function submit() {
  if (amountValue.value === null) {
    priceWarning.value = '请输入有效的金额（数字，最多两位小数）'
    return
  }
  
  if (priceWarning.value && !showPriceConfirm.value) {
    pendingSubmit.value = true
    showPriceConfirm.value = true
    return
  }
  
  doSubmit()
}

function confirmSubmit() {
  showPriceConfirm.value = false
  pendingSubmit.value = false
  doSubmit()
}

function cancelSubmit() {
  showPriceConfirm.value = false
  pendingSubmit.value = false
}

function doSubmit() {
  emit('submit', {
    requestId: props.requestId,
    providerId: form.providerId,
    amount: `${amountValue.value}元`,
    promise: form.promise
  })
  Object.assign(form, { providerId: '', amount: '', promise: '' })
  priceWarning.value = ''
  showPriceConfirm.value = false
  pendingSubmit.value = false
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
    <input
      :value="form.amount"
      @input="handleAmountInput"
      required
      placeholder="报价金额，如 120"
    />
    <input v-model.trim="form.promise" required placeholder="服务承诺，如 2 小时内上门" />
    
    <div v-if="priceWarning && !showPriceConfirm" class="price-warning">
      <AlertTriangle :size="16" />
      <span>{{ priceWarning }}</span>
    </div>
    
    <div v-if="showPriceConfirm" class="price-confirm-dialog">
      <div class="confirm-content">
        <AlertTriangle :size="20" class="warning-icon" />
        <p>{{ priceWarning }}</p>
        <div class="confirm-actions">
          <button type="button" class="secondary-button compact" @click="cancelSubmit">取消</button>
          <button type="button" class="primary-button compact" @click="confirmSubmit">确认提交</button>
        </div>
      </div>
    </div>
    
    <button class="primary-button compact" :disabled="!providerOptions.length || showPriceConfirm" type="submit">
      <Send :size="16" />
      报价
    </button>
  </form>
</template>
