<script setup>
import { inject } from 'vue';

// 注入主题相关的数据
const theme = inject('theme');

// 声明props
const props = defineProps({
  text: {
    type: String,
    default: '按钮'
  }
});
</script>

<template>
  <button class="themed-button" :class="{ 'dark': theme.isDark }">
    {{ props.text }}
  </button>
</template>

<style scoped>
.themed-button {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.themed-button:hover {
  opacity: 0.9;
}

.themed-button.dark {
  background-color: #34495e;
  color: #f5f5f5;
  border: 1px solid #42b983;
}
</style>