<script setup>
import { ref, reactive, computed, watch, watchEffect } from 'vue';

// ref: 用于基本类型的响应式
const count = ref(0);

// reactive: 用于对象类型的响应式
const user = reactive({
  name: '张三',
  age: 25
});

// computed: 计算属性
const doubleCount = computed(() => count.value * 2);
const userInfo = computed(() => `${user.name}今年${user.age}岁`);

// 修改数据的方法
function incrementCount() {
  count.value++;
}

function updateUser() {
  user.age += 1;
}

// watch: 侦听特定数据源的变化
watch(count, (newValue, oldValue) => {
  console.log(`count从${oldValue}变为${newValue}`);
});

// watchEffect: 自动追踪依赖并在依赖变化时执行
watchEffect(() => {
  console.log(`当前count: ${count.value}, 用户年龄: ${user.age}`);
});
</script>

<template>
  <div>
    <h2>响应式系统示例</h2>
    <p>Vue 3的响应式系统是其核心特性，提供了多种API来创建和管理响应式状态：</p>
    
    <div class="example">
      <h3>ref - 基本类型响应式</h3>
      <p>count: {{ count }}</p>
      <p>doubleCount: {{ doubleCount }}</p>
      <button class="btn" @click="incrementCount">增加count</button>
      
      <h3>reactive - 对象类型响应式</h3>
      <p>用户名: {{ user.name }}</p>
      <p>年龄: {{ user.age }}</p>
      <p>用户信息: {{ userInfo }}</p>
      <button class="btn" @click="updateUser">增加年龄</button>
    </div>
    
    <div class="explanation">
      <h3>响应式API说明：</h3>
      <ul>
        <li><strong>ref</strong>: 用于创建任何类型的响应式数据，访问和修改值需要使用.value（模板中自动解包）</li>
        <li><strong>reactive</strong>: 用于创建响应式对象，不需要.value访问属性</li>
        <li><strong>computed</strong>: 创建基于其他响应式数据的计算属性，只在依赖变化时重新计算</li>
        <li><strong>watch</strong>: 侦听一个或多个数据源，在数据变化时执行回调</li>
        <li><strong>watchEffect</strong>: 自动追踪函数内的响应式依赖，依赖变化时重新执行</li>
      </ul>
      <p>打开浏览器控制台可以看到watch和watchEffect的输出效果</p>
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
</style>