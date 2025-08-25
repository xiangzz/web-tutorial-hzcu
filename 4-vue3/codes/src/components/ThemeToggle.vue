<script setup>
import { inject } from 'vue';

// 注入主题相关的数据和方法
const theme = inject('theme');
</script>

<template>
  <div class="theme-toggle">
    <button @click="theme.toggleTheme" class="toggle-button">
      {{ theme.isDark ? '切换到亮色主题' : '切换到深色主题' }}
    </button>
    <p class="current-theme">当前主题: {{ theme.isDark ? '深色' : '亮色' }}</p>
  </div>
</template>

<style scoped>
.theme-toggle {
  margin-bottom: 15px;
}

.toggle-button {
  background-color: v-bind("theme.isDark ? '#42b983' : '#2c3e50'");
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
}

.toggle-button:hover {
  opacity: 0.9;
}

.current-theme {
  margin-top: 8px;
  font-size: 14px;
  color: v-bind("theme.isDark ? '#f5f5f5' : '#2c3e50'");
}
</style>