import { ref } from 'vue';

/**
 * 计数器组合式函数
 * @param {number} initialValue - 计数器的初始值
 * @returns {{count: Ref<number>, increment: Function, decrement: Function, reset: Function}} 计数器相关的状态和方法
 */
export function useCounter(initialValue = 0) {
  // 创建响应式引用
  const count = ref(initialValue);

  // 增加计数的方法
  function increment() {
    count.value++;
  }

  // 减少计数的方法
  function decrement() {
    count.value--;
  }

  // 重置计数的方法
  function reset() {
    count.value = initialValue;
  }

  // 返回响应式引用和方法，供组件使用
  return {
    count,
    increment,
    decrement,
    reset
  };
}