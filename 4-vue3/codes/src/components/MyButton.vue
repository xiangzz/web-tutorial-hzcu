<script setup>
// 使用defineProps宏来声明props
const props = defineProps({
  text: {
    type: String,
    default: '按钮'
  },
  onClick: {
    type: Function,
    default: () => {}
  }
});
</script>

<template>
  <button @click="props.onClick" class="my-button">
    {{ props.text }}
  </button>
</template>

<style scoped>
.my-button {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
}

.my-button:hover {
  background-color: #33a06f;
}
</style>