import { ref, onMounted, onUnmounted } from 'vue';

/**
 * 鼠标位置跟踪组合式函数
 * @returns {{x: Ref<number>, y: Ref<number>}} 鼠标坐标的响应式引用
 */
export function useMouse() {
  // 创建响应式引用
  const x = ref(0);
  const y = ref(0);

  // 更新鼠标位置的处理函数
  function update(event) {
    x.value = event.clientX;
    y.value = event.clientY;
  }

  // 在组件挂载时添加事件监听器
  onMounted(() => {
    window.addEventListener('mousemove', update);
  });

  // 在组件卸载时移除事件监听器，防止内存泄漏
  onUnmounted(() => {
    window.removeEventListener('mousemove', update);
  });

  // 返回响应式引用，供组件使用
  return { x, y };
}