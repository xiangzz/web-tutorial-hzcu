<script setup>
import { ref } from 'vue';

// 响应式数据
const count = ref(0);
const message = ref('');

// 基本事件处理
function increment() {
  count.value++;
}

// 带参数的事件处理
function incrementBy(amount) {
  count.value += amount;
}

// 事件对象
function handleInput(event) {
  message.value = event.target.value;
}

// 多个处理函数
function firstHandler() {
  alert('第一个处理函数被调用');
}

function secondHandler() {
  alert('第二个处理函数被调用');
}

// 事件修饰符示例
function submitForm() {
  alert('表单提交成功！');
}

function handleClick() {
  alert('点击事件触发');
}

function handleParentClick() {
  alert('父元素点击事件触发');
}
</script>

<template>
  <div>
    <h2>事件处理示例</h2>
    <p>Vue使用v-on指令（简写为@）来监听DOM事件：</p>
    
    <div class="example">
      <h3>基本事件处理</h3>
      <p>计数: {{ count }}</p>
      <button class="btn" v-on:click="increment">增加 (v-on:click)</button>
      <button class="btn" @click="increment">增加 (@click)</button>
      
      <h3>带参数的事件处理</h3>
      <button class="btn" @click="incrementBy(2)">+2</button>
      <button class="btn" @click="incrementBy(5)">+5</button>
      <button class="btn" @click="incrementBy(10)">+10</button>
      
      <h3>访问原生事件对象</h3>
      <input 
        type="text" 
        @input="handleInput" 
        placeholder="输入内容..."
      >
      <p>您输入的内容: {{ message }}</p>
      
      <h3>多个事件处理函数</h3>
      <button class="btn" @click="firstHandler(), secondHandler()">调用多个处理函数</button>
      
      <h3>事件修饰符</h3>
      <form @submit.prevent="submitForm">
        <p>.prevent修饰符阻止表单默认提交行为</p>
        <button class="btn" type="submit">提交表单</button>
      </form>
      
      <div class="event-propagation" @click="handleParentClick">
        <p>父元素</p>
        <button class="btn" @click.stop="handleClick">点击(.stop阻止冒泡)</button>
      </div>
      
      <p>按键修饰符示例:</p>
      <input 
        type="text" 
        @keyup.enter="alert('按下了回车键')" 
        placeholder="按回车键触发事件..."
      >
    </div>
    
    <div class="explanation">
      <h3>事件处理说明：</h3>
      <ul>
        <li><strong>v-on:事件</strong> 或 <strong>@事件</strong>: 绑定事件监听器</li>
        <li><strong>事件修饰符</strong>: 使用.修饰符简化常见操作</li>
        <ul>
          <li>.stop - 阻止事件冒泡</li>
          <li>.prevent - 阻止默认行为</li>
          <li>.capture - 使用事件捕获模式</li>
          <li>.self - 只在事件源是元素自身时触发</li>
          <li>.once - 事件只触发一次</li>
          <li>.passive - 提升滚动性能</li>
        </ul>
        <li><strong>按键修饰符</strong>: .enter, .tab, .delete, .esc, .space, .up, .down, .left, .right</li>
        <li><strong>鼠标修饰符</strong>: .left, .right, .middle</li>
        <li><strong>系统修饰符</strong>: .ctrl, .alt, .shift, .meta</li>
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

.event-propagation {
  padding: 20px;
  background-color: #e0f7fa;
  border-radius: 8px;
  margin-top: 15px;
}

form {
  margin-top: 15px;
  padding: 15px;
  background-color: #e0f7fa;
  border-radius: 8px;
}
</style>