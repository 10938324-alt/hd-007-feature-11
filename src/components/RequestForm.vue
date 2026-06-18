<script setup>
import { reactive } from 'vue'
import { PlusCircle } from 'lucide-vue-next'
import { serviceTypes } from '../constants/serviceCatalog'

const emit = defineEmits(['submit'])

const form = reactive({
  ownerName: '',
  type: serviceTypes[0],
  description: '',
  area: '',
  expectedTime: '',
  budget: '',
  contact: ''
})

function resetForm() {
  Object.assign(form, {
    ownerName: '',
    type: serviceTypes[0],
    description: '',
    area: '',
    expectedTime: '',
    budget: '',
    contact: ''
  })
}

function submit() {
  emit('submit', { ...form })
  resetForm()
}
</script>

<template>
  <form class="panel form-panel" @submit.prevent="submit">
    <div class="section-heading">
      <div>
        <p class="eyebrow">居民发布</p>
        <h2>发布服务需求</h2>
      </div>
      <PlusCircle :size="22" />
    </div>

    <label>
      需求方姓名
      <input v-model.trim="form.ownerName" required placeholder="如：李女士" />
    </label>

    <label>
      服务需求类型
      <select v-model="form.type" required>
        <option v-for="type in serviceTypes" :key="type" :value="type">{{ type }}</option>
      </select>
    </label>

    <label>
      详细描述
      <textarea v-model.trim="form.description" required rows="4" placeholder="说明问题、上门要求和注意事项"></textarea>
    </label>

    <div class="form-row">
      <label>
        所在小区/区域
        <input v-model.trim="form.area" required placeholder="如：滨河花园" />
      </label>
      <label>
        期望服务时间
        <input v-model.trim="form.expectedTime" required placeholder="如：明天 10:00" />
      </label>
    </div>

    <div class="form-row">
      <label>
        预算范围
        <input v-model.trim="form.budget" required placeholder="100-200元 / 面议" />
      </label>
      <label>
        联系方式
        <input v-model.trim="form.contact" required placeholder="手机号或微信" />
      </label>
    </div>

    <button class="primary-button" type="submit">
      <PlusCircle :size="18" />
      发布需求
    </button>
  </form>
</template>
