<script setup>
import { ref } from 'vue';

// 声明要触发的事件
const emit = defineEmits(['submit']);

// 表单数据
const message = ref('');

// 提交表单的方法
function submitMessage() {
  if (message.value.trim()) {
    // 触发事件并传递数据给父组件
    emit('submit', message.value);
    // 清空输入
    message.value = '';
  }
}
</script>

<template>
  <div class="message-form">
    <h4>发送消息:</h4>
    <form @submit.prevent="submitMessage">
      <div class="form-group">
        <input 
          type="text" 
          v-model="message" 
          placeholder="输入消息内容..."
          class="message-input"
        >
        <button type="submit" class="submit-button" :disabled="!message.trim()">
          发送
        </button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.message-form {
  margin-bottom: 15px;
}

.form-group {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.message-input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.submit-button {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
}

.submit-button:hover:not(:disabled) {
  background-color: #33a06f;
}

.submit-button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>