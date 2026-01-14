<template>
  <div class="text-rating">
    <select
      v-if="!readonly"
      v-model="selectedRating"
      @change="$emit('update:modelValue', parseInt(selectedRating))"
      class="rating-select"
    >
      <option value="5">夯</option>
      <option value="4">顶级</option>
      <option value="3">人上人</option>
      <option value="2">NPC</option>
      <option value="1">拉完了</option>
    </select>
    <span v-else class="rating-text">{{ getRatingText(modelValue) }}</span>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Number,
    default: 0
  },
  readonly: {
    type: Boolean,
    default: false
  }
})

const selectedRating = ref(props.modelValue || 5)

watch(() => props.modelValue, (newVal) => {
  selectedRating.value = newVal || 5
})

function getRatingText(rating) {
  const ratingMap = {
    5: '夯',
    4: '顶级',
    3: '人上人',
    2: 'NPC',
    1: '拉完了'
  }
  return ratingMap[rating] || '未评分'
}
</script>

<style scoped>
.text-rating {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.rating-select {
  padding: 6px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  background: white;
  cursor: pointer;
}

.rating-select.readonly {
  cursor: default;
  background: #f5f5f5;
  border-color: #e0e0e0;
}

.rating-text {
  font-weight: 500;
  color: #333;
  font-size: 14px;
}
</style>

