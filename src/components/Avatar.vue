<template>
  <div class="avatar" :style="avatarStyle">
    {{ displayText }}
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  username: {
    type: String,
    required: true
  },
  size: {
    type: Number,
    default: 40
  }
})

const displayText = computed(() => {
  if (!props.username) return '?'
  // 获取名字的后两个字
  const length = props.username.length
  if (length <= 2) {
    return props.username
  }
  return props.username.slice(-2)
})

const avatarStyle = computed(() => {
  const colors = ['#616161', '#757575', '#9e9e9e', '#bdbdbd', '#e0e0e0']
  const hash = props.username.split('').reduce((acc, char) => {
    return char.charCodeAt(0) + ((acc << 5) - acc)
  }, 0)
  const colorIndex = Math.abs(hash) % colors.length
  const bgColor = colors[colorIndex]
  
  return {
    width: `${props.size}px`,
    height: `${props.size}px`,
    backgroundColor: bgColor,
    fontSize: `${props.size * 0.4}px`
  }
})
</script>

<style scoped>
.avatar {
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 500;
  flex-shrink: 0;
}
</style>


