<script setup>
import { reactive, ref } from 'vue'
import { BadgePlus, ImagePlus, X } from 'lucide-vue-next'
import { serviceTypes } from '../constants/serviceCatalog'
import { readFileAsDataUrl } from '../utils/fileReader'

const emit = defineEmits(['submit'])
const fileInput = ref(null)

const form = reactive({
  name: '',
  serviceTypes: [],
  areas: '',
  priceGuide: '',
  profile: '',
  photos: []
})

function toggleType(type) {
  if (form.serviceTypes.includes(type)) {
    form.serviceTypes = form.serviceTypes.filter((item) => item !== type)
    return
  }
  form.serviceTypes.push(type)
}

async function handleFiles(event) {
  const files = Array.from(event.target.files || []).slice(0, 4)
  const encodedFiles = await Promise.all(files.map(readFileAsDataUrl))
  form.photos = [...form.photos, ...encodedFiles].slice(0, 4)
  event.target.value = ''
}

function removePhoto(index) {
  form.photos.splice(index, 1)
}

function resetForm() {
  Object.assign(form, {
    name: '',
    serviceTypes: [],
    areas: '',
    priceGuide: '',
    profile: '',
    photos: []
  })
}

function submit() {
  emit('submit', { ...form, serviceTypes: [...form.serviceTypes], photos: [...form.photos] })
  resetForm()
}
</script>

<template>
  <form class="panel form-panel" @submit.prevent="submit">
    <div class="section-heading">
      <div>
        <p class="eyebrow">服务者入驻</p>
        <h2>登记服务能力</h2>
      </div>
      <BadgePlus :size="22" />
    </div>

    <label>
      服务者名称
      <input v-model.trim="form.name" required placeholder="如：周师傅 / 安心陪诊" />
    </label>

    <fieldset>
      <legend>可提供服务类型</legend>
      <div class="chip-grid">
        <button
          v-for="type in serviceTypes"
          :key="type"
          :class="['choice-chip', { active: form.serviceTypes.includes(type) }]"
          type="button"
          @click="toggleType(type)"
        >
          {{ type }}
        </button>
      </div>
      <input class="hidden-input" :value="form.serviceTypes.join(',')" required tabindex="-1" />
    </fieldset>

    <label>
      服务范围
      <input v-model.trim="form.areas" required placeholder="如：滨河花园、云锦社区" />
    </label>

    <label>
      收费标准参考
      <input v-model.trim="form.priceGuide" required placeholder="如：通下水道80元起" />
    </label>

    <label>
      资质/经验介绍
      <textarea v-model.trim="form.profile" required rows="4" placeholder="说明经验、工具、资质或可服务时段"></textarea>
    </label>

    <div class="upload-line">
      <button class="secondary-button" type="button" @click="fileInput?.click()">
        <ImagePlus :size="18" />
        上传作品照片
      </button>
      <span>最多 4 张，base64 保存在 localStorage</span>
      <input ref="fileInput" accept="image/*" hidden multiple type="file" @change="handleFiles" />
    </div>

    <div v-if="form.photos.length" class="photo-grid">
      <figure v-for="(photo, index) in form.photos" :key="photo">
        <img :src="photo" alt="作品照片预览" />
        <button aria-label="移除照片" type="button" @click="removePhoto(index)">
          <X :size="14" />
        </button>
      </figure>
    </div>

    <button class="primary-button" type="submit">
      <BadgePlus :size="18" />
      提交入驻
    </button>
  </form>
</template>
