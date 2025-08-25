<script setup>
import { ref } from 'vue';

// 在组合式API中，我们使用ref()来创建响应式变量
const message = ref('Hello Vue 3!');
const count = ref(0);

// 修改响应式变量的方法
function incrementCount() {
  count.value++;
}
</script>

<template>
  <div>
    <h2>文本插值示例</h2>
    <p>文本插值是Vue模板中最基本的数据绑定形式，使用双大括号语法：</p>
    
    <div class="example">
      <p>{{ message }}</p>
      <p>计数器: {{ count }}</p>
      <button class="btn" @click="incrementCount">增加计数</button>
    </div>
    
    <div class="explanation">
      <h3>说明：</h3>
      <p>1. 双大括号语法 <code>{{ "{{ 表达式 }}" }}</code> 会将数据解释为纯文本</p>
      <p>2. 大括号内可以是任何有效的JavaScript表达式</p>
      <p>3. 当响应式数据变化时，插值内容会自动更新</p>
      <p>4. 可以在模板中直接使用JavaScript表达式：{{ "{{ count * 2 }}" }} 的结果是 {{ count * 2 }}</p>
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

.explanation {
  background-color: #e8f4f8;
  padding: 15px;
  border-radius: 8px;
}

code {
  background-color: #eee;
  padding: 2px 4px;
  border-radius: 4px;
  font-family: monospace;
}
</style>