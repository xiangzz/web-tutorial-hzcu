<script setup>
import { ref } from 'vue';

// 声明props
const props = defineProps({
  initialCount: {
    type: Number,
    default: 0
  },
  color: {
    type: String,
    default: '#42b983'
  }
});

// 声明要触发的事件
const emit = defineEmits(['increment']);

// 内部状态
const count = ref(props.initialCount);

// 方法
function increment() {
  count.value++;
  // 触发事件并传递数据给父组件
  emit('increment', count.value);
}
</script>

<template>
  <button 
    @click="increment" 
    class="counter-button"
    :style="{ backgroundColor: color }"
  >
    点击增加 ({{ count }})
  </button>
</template>

<style scoped>
.counter-button {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
}

.counter-button:hover {
  opacity: 0.9;
}
</style>