<script setup>
import { ref } from 'vue';

// 声明要触发的事件
const emit = defineEmits(['color-change']);

// 预定义的颜色
const colors = [
  '#42b983', // Vue绿
  '#3498db', // 蓝色
  '#e74c3c', // 红色
  '#f39c12', // 橙色
  '#9b59b6', // 紫色
  '#1abc9c', // 青绿色
];

// 当前选中的颜色
const selectedColor = ref(colors[0]);

// 选择颜色的方法
function selectColor(color) {
  selectedColor.value = color;
  // 触发事件并传递数据给父组件
  emit('color-change', color);
}
</script>

<template>
  <div class="color-picker">
    <h4>选择颜色:</h4>
    <div class="color-list">
      <div 
        v-for="color in colors" 
        :key="color"
        class="color-item"
        :class="{ active: color === selectedColor }"
        :style="{ backgroundColor: color }"
        @click="selectColor(color)"
      ></div>
    </div>
  </div>
</template>

<style scoped>
.color-picker {
  margin-bottom: 15px;
}

.color-list {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.color-item {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.color-item:hover {
  transform: scale(1.1);
}

.color-item.active {
  box-shadow: 0 0 0 2px white, 0 0 0 4px currentColor;
}
</style>