<script setup>
import { ref, reactive, computed, watch, watchEffect, onMounted, onUnmounted } from 'vue';
import { useMouse } from '../composables/useMouse.js';
import { useCounter } from '../composables/useCounter.js';

// 基本响应式数据
const message = ref('Hello Composition API!');
const count = ref(0);

// 使用reactive定义复杂对象
const user = reactive({
  name: '张三',
  age: 30,
  address: {
    city: '北京',
    street: '朝阳区'
  }
});

// 计算属性
const doubleCount = computed(() => count.value * 2);
const userInfo = computed(() => `${user.name}, ${user.age}岁, 来自${user.address.city}`);

// 监听器
watch(count, (newValue, oldValue) => {
  console.log(`count从${oldValue}变为${newValue}`);
});

// watchEffect会立即执行一次，并自动追踪依赖
watchEffect(() => {
  console.log(`当前count: ${count.value}, 当前doubleCount: ${doubleCount.value}`);
});

// 方法
function increment() {
  count.value++;
}

function updateUser() {
  user.name = user.name === '张三' ? '李四' : '张三';
  user.age = user.age + 1;
  user.address.city = user.address.city === '北京' ? '上海' : '北京';
}

// 生命周期钩子
onMounted(() => {
  console.log('组件已挂载');
});

onUnmounted(() => {
  console.log('组件已卸载');
});

// 使用自定义组合式函数
const { x, y } = useMouse();
const { count: counterCount, increment: incrementCounter, decrement: decrementCounter } = useCounter(10);
</script>

<template>
  <div>
    <h2>组合式API示例</h2>
    <p>组合式API是Vue 3的核心特性，允许我们按逻辑关注点组织代码：</p>
    
    <div class="example">
      <h3>基本响应式数据</h3>
      <div class="demo-box">
        <p>{{ message }}</p>
        <p>Count: {{ count }} | Double: {{ doubleCount }}</p>
        <button @click="increment" class="btn">增加计数</button>
      </div>
      
      <h3>复杂响应式对象</h3>
      <div class="demo-box">
        <p>用户信息: {{ userInfo }}</p>
        <p>详细信息:</p>
        <ul>
          <li>姓名: {{ user.name }}</li>
          <li>年龄: {{ user.age }}</li>
          <li>城市: {{ user.address.city }}</li>
          <li>街道: {{ user.address.street }}</li>
        </ul>
        <button @click="updateUser" class="btn">更新用户信息</button>
      </div>
      
      <h3>组合式函数 (Composables)</h3>
      <div class="demo-box">
        <div class="composable-example">
          <div class="mouse-tracker">
            <h4>鼠标位置跟踪器</h4>
            <p>将鼠标移动到此区域内</p>
            <p>X: {{ x }}, Y: {{ y }}</p>
          </div>
          
          <div class="counter">
            <h4>可复用计数器</h4>
            <p>Count: {{ counterCount }}</p>
            <div class="counter-controls">
              <button @click="decrementCounter" class="btn">-</button>
              <button @click="incrementCounter" class="btn">+</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="explanation">
      <h3>组合式API说明：</h3>
      <h4>核心概念</h4>
      <ul>
        <li><strong>组合式API</strong>: 一组基于函数的API，允许灵活组合逻辑</li>
        <li><strong>setup函数</strong>: 组合式API的入口点，在组件创建之前执行</li>
        <li><strong>&lt;script setup&gt;</strong>: 简化的语法糖，自动将顶层变量和函数暴露给模板</li>
      </ul>
      
      <h4>响应式API</h4>
      <ul>
        <li><code>ref</code>: 创建包含单一值的响应式引用</li>
        <li><code>reactive</code>: 创建响应式对象</li>
        <li><code>computed</code>: 创建基于其他响应式数据的计算属性</li>
        <li><code>watch</code>: 监听一个或多个数据源的变化</li>
        <li><code>watchEffect</code>: 自动追踪依赖并在变化时执行回调</li>
      </ul>
      
      <h4>生命周期钩子</h4>
      <ul>
        <li><code>onMounted</code>, <code>onUpdated</code>, <code>onUnmounted</code>等</li>
        <li>每个钩子接收一个回调函数，在适当的时机执行</li>
      </ul>
      
      <h4>组合式函数 (Composables)</h4>
      <ul>
        <li>以<code>use</code>开头的函数，用于封装和复用有状态的逻辑</li>
        <li>可以在多个组件之间共享，提高代码复用性</li>
        <li>遵循单一职责原则，每个函数专注于特定功能</li>
      </ul>
      
      <h4>组合式API的优势</h4>
      <ul>
        <li>更好的代码组织 - 按逻辑关注点组织代码，而不是选项</li>
        <li>更好的类型推导 - 对TypeScript更友好</li>
        <li>更小的生产包体积 - 通过摇树优化移除未使用的代码</li>
        <li>逻辑复用 - 通过组合式函数轻松复用逻辑</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.example {
  background-color: #f5f5f5;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.example h3 {
  margin-top: 20px;
  margin-bottom: 10px;
  color: #42b983;
}

.explanation {
  background-color: #e8f4f8;
  padding: 15px;
  border-radius: 8px;
}

ul {
  padding-left: 20px;
}

li {
  margin-bottom: 8px;
}

.demo-box {
  padding: 15px;
  margin: 10px 0 20px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background-color: white;
}

.btn {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
}

.btn:hover {
  background-color: #33a06f;
}

.composable-example {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.mouse-tracker {
  flex: 1;
  min-width: 200px;
  height: 150px;
  padding: 15px;
  background-color: #f0f9f6;
  border: 1px solid #42b983;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.counter {
  flex: 1;
  min-width: 200px;
  padding: 15px;
  background-color: #f0f9f6;
  border: 1px solid #42b983;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.counter-controls {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

code {
  background-color: #eee;
  padding: 2px 4px;
  border-radius: 4px;
  font-family: monospace;
}
</style>