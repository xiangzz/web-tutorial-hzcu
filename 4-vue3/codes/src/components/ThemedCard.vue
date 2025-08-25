<script setup>
import { inject } from 'vue';

// 注入主题相关的数据
const theme = inject('theme');

// 声明props
const props = defineProps({
  title: {
    type: String,
    default: '卡片标题'
  }
});
</script>

<template>
  <div class="themed-card" :class="{ 'dark': theme.isDark }">
    <div class="card-header">
      <h3>{{ props.title }}</h3>
    </div>
    <div class="card-body">
      <slot></slot>
    </div>
  </div>
</template>

<style scoped>
.themed-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  width: 250px;
  transition: all 0.3s;
}

.card-header {
  padding: 15px;
  border-bottom: 1px solid #eee;
  background-color: #f9f9f9;
}

.card-header h3 {
  margin: 0;
  color: #2c3e50;
  font-size: 16px;
}

.card-body {
  padding: 15px;
}

/* 深色主题 */
.themed-card.dark {
  background-color: #1a2533;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.themed-card.dark .card-header {
  background-color: #2c3e50;
  border-bottom-color: #34495e;
}

.themed-card.dark .card-header h3 {
  color: #f5f5f5;
}
</style>