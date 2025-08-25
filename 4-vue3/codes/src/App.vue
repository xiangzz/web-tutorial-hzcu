<script setup>
import { ref, defineAsyncComponent } from 'vue';

// 当前选中的示例
const currentExample = ref('01-TextInterpolation');

// 示例列表
const examples = [
  { id: '01-TextInterpolation', name: '文本插值' },
  { id: '02-AttributeBinding', name: '属性绑定' },
  { id: '03-ReactiveSystem', name: '响应式系统' },
  { id: '04-ConditionalRendering', name: '条件渲染' },
  { id: '05-ListRendering', name: '列表渲染' },
  { id: '06-EventHandling', name: '事件处理' },
  { id: '07-FormBinding', name: '表单绑定' },
  { id: '08-StyleBinding', name: '样式绑定' },
  { id: '09-ComponentBasics', name: '组件基础' },
  { id: '10-PropsAndEvents', name: 'Props和事件' },
  { id: '11-Slots', name: '插槽' },
  { id: '12-ProvideInject', name: 'Provide/Inject' },
  { id: '13-CompositionAPI', name: '组合式API' }
];

// 动态导入所有示例组件
const ExampleComponents = {
  '01-TextInterpolation': defineAsyncComponent(() => import('./examples/01-TextInterpolation.vue')),
  '02-AttributeBinding': defineAsyncComponent(() => import('./examples/02-AttributeBinding.vue')),
  '03-ReactiveSystem': defineAsyncComponent(() => import('./examples/03-ReactiveSystem.vue')),
  '04-ConditionalRendering': defineAsyncComponent(() => import('./examples/04-ConditionalRendering.vue')),
  '05-ListRendering': defineAsyncComponent(() => import('./examples/05-ListRendering.vue')),
  '06-EventHandling': defineAsyncComponent(() => import('./examples/06-EventHandling.vue')),
  '07-FormBinding': defineAsyncComponent(() => import('./examples/07-FormBinding.vue')),
  '08-StyleBinding': defineAsyncComponent(() => import('./examples/08-StyleBinding.vue')),
  '09-ComponentBasics': defineAsyncComponent(() => import('./examples/09-ComponentBasics.vue')),
  '10-PropsAndEvents': defineAsyncComponent(() => import('./examples/10-PropsAndEvents.vue')),
  '11-Slots': defineAsyncComponent(() => import('./examples/11-Slots.vue')),
  '12-ProvideInject': defineAsyncComponent(() => import('./examples/12-ProvideInject.vue')),
  '13-CompositionAPI': defineAsyncComponent(() => import('./examples/13-CompositionAPI.vue'))
};

// 切换示例的方法
function selectExample(id) {
  currentExample.value = id;
}
</script>

<template>
  <div class="app">
    <header>
      <h1>Vue 3 示例</h1>
    </header>
    
    <main>
      <aside class="sidebar">
        <h2>示例列表</h2>
        <nav>
          <ul>
            <li 
              v-for="example in examples" 
              :key="example.id"
              :class="{ active: currentExample === example.id }"
              @click="selectExample(example.id)"
            >
              {{ example.name }}
            </li>
          </ul>
        </nav>
      </aside>
      
      <div class="content">
        <component :is="ExampleComponents[currentExample]" />
      </div>
    </main>
    
    <footer>
      <p>Vue 3 示例 &copy; 2023</p>
    </footer>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
}

header {
  background-color: #42b983;
  color: white;
  padding: 1rem;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

main {
  display: flex;
  flex: 1;
}

.sidebar {
  width: 250px;
  background-color: #f8f8f8;
  padding: 1rem;
  border-right: 1px solid #eee;
}

.sidebar h2 {
  margin-top: 0;
  color: #2c3e50;
  font-size: 1.2rem;
  margin-bottom: 1rem;
}

.sidebar ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sidebar li {
  padding: 0.75rem 1rem;
  margin-bottom: 0.5rem;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.sidebar li:hover {
  background-color: #e8e8e8;
}

.sidebar li.active {
  background-color: #42b983;
  color: white;
}

.content {
  flex: 1;
  padding: 1.5rem;
  overflow-y: auto;
}

footer {
  background-color: #2c3e50;
  color: white;
  text-align: center;
  padding: 1rem;
  font-size: 0.9rem;
}
</style>