<script setup>
import { ref } from 'vue';

// 类绑定
const isActive = ref(false);
const hasError = ref(false);

// 对象语法
const classObject = ref({
  active: true,
  'text-danger': false,
  'is-bold': true
});

// 数组语法
const activeClass = ref('active');
const errorClass = ref('text-danger');

// 内联样式绑定
const textColor = ref('blue');
const fontSize = ref(16);

// 样式对象
const styleObject = ref({
  color: 'green',
  fontSize: '18px',
  backgroundColor: '#f0f0f0',
  padding: '10px',
  borderRadius: '4px'
});

// 切换类
function toggleActive() {
  isActive.value = !isActive.value;
}

function toggleError() {
  hasError.value = !hasError.value;
}

// 修改样式
function changeColor() {
  const colors = ['blue', 'red', 'green', 'purple', 'orange'];
  textColor.value = colors[Math.floor(Math.random() * colors.length)];
}

function changeFontSize() {
  fontSize.value = 12 + Math.floor(Math.random() * 12);
}
</script>

<template>
  <div>
    <h2>样式绑定示例</h2>
    <p>Vue提供了强大的样式绑定功能，可以动态绑定class和style：</p>
    
    <div class="example">
      <h3>绑定HTML Class</h3>
      
      <h4>对象语法</h4>
      <div class="demo-box" :class="{ active: isActive, 'text-danger': hasError }">
        使用对象语法绑定class
      </div>
      <div class="controls">
        <button class="btn" @click="toggleActive">{{ isActive ? '移除active' : '添加active' }}</button>
        <button class="btn" @click="toggleError">{{ hasError ? '移除error' : '添加error' }}</button>
      </div>
      
      <h4>直接绑定对象</h4>
      <div class="demo-box" :class="classObject">
        直接绑定一个对象
      </div>
      <div class="controls">
        <button class="btn" @click="classObject.active = !classObject.active">
          {{ classObject.active ? '移除active' : '添加active' }}
        </button>
        <button class="btn" @click="classObject['text-danger'] = !classObject['text-danger']">
          {{ classObject['text-danger'] ? '移除text-danger' : '添加text-danger' }}
        </button>
      </div>
      
      <h4>数组语法</h4>
      <div class="demo-box" :class="[isActive ? activeClass : '', hasError && errorClass]">
        使用数组语法绑定class
      </div>
      <div class="controls">
        <button class="btn" @click="toggleActive">{{ isActive ? '移除active' : '添加active' }}</button>
        <button class="btn" @click="toggleError">{{ hasError ? '移除error' : '添加error' }}</button>
      </div>
    </div>
    
    <div class="example">
      <h3>绑定内联样式</h3>
      
      <h4>对象语法</h4>
      <div class="demo-box" :style="{ color: textColor, fontSize: fontSize + 'px' }">
        使用对象语法绑定内联样式
      </div>
      <div class="controls">
        <button class="btn" @click="changeColor">随机颜色</button>
        <button class="btn" @click="changeFontSize">随机字体大小</button>
      </div>
      
      <h4>直接绑定样式对象</h4>
      <div class="demo-box" :style="styleObject">
        直接绑定一个样式对象
      </div>
      <div class="controls">
        <button class="btn" @click="styleObject.color = textColor">更新颜色</button>
        <button class="btn" @click="styleObject.fontSize = fontSize + 'px'">更新字体大小</button>
      </div>
      
      <h4>数组语法</h4>
      <div class="demo-box" :style="[{ color: textColor }, { fontSize: fontSize + 'px' }]">
        使用数组语法绑定多个样式对象
      </div>
    </div>
    
    <div class="explanation">
      <h3>样式绑定说明：</h3>
      <ul>
        <li><strong>Class绑定</strong>:</li>
        <ul>
          <li>对象语法: <code>:class="{ className: booleanValue }"</code></li>
          <li>数组语法: <code>:class="[conditionalClass, alwaysAppliedClass]"</code></li>
          <li>可以与普通class属性共存</li>
        </ul>
        <li><strong>Style绑定</strong>:</li>
        <ul>
          <li>对象语法: <code>:style="{ property: value }"</code></li>
          <li>数组语法: <code>:style="[styleObject1, styleObject2]"</code></li>
          <li>Vue会自动添加浏览器前缀</li>
          <li>可以提供多个值作为备选: <code>:style="{ display: ['-webkit-box', '-ms-flexbox', 'flex'] }"</code></li>
        </ul>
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

.example h4 {
  margin-top: 15px;
  margin-bottom: 10px;
  color: #2c3e50;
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
  margin: 10px 0;
  border: 1px solid #ddd;
  border-radius: 4px;
  background-color: white;
}

.controls {
  margin: 10px 0 20px;
  display: flex;
  gap: 10px;
}

/* 样式绑定的类 */
.active {
  border-left: 4px solid #42b983 !important;
  background-color: #f0f9f6 !important;
}

.text-danger {
  color: #ff5252 !important;
}

.is-bold {
  font-weight: bold !important;
}

code {
  background-color: #eee;
  padding: 2px 4px;
  border-radius: 4px;
  font-family: monospace;
}
</style>