<script setup>
import { ref } from 'vue';

// 创建响应式变量
const imageUrl = ref('https://vuejs.org/images/logo.png');
const imageAlt = ref('Vue Logo');
const isButtonDisabled = ref(false);
const linkHref = ref('https://vuejs.org');
const inputPlaceholder = ref('请输入内容...');

// 切换按钮禁用状态
function toggleButtonState() {
  isButtonDisabled.value = !isButtonDisabled.value;
}
</script>

<template>
  <div>
    <h2>属性绑定示例</h2>
    <p>属性绑定使用v-bind指令（简写为冒号:）将HTML属性与Vue的响应式数据绑定：</p>
    
    <div class="example">
      <h3>图片绑定</h3>
      <img :src="imageUrl" :alt="imageAlt" width="100">
      
      <h3>按钮禁用状态绑定</h3>
      <button :disabled="isButtonDisabled" class="btn">测试按钮</button>
      <button @click="toggleButtonState" class="btn" style="margin-left: 10px">
        {{ isButtonDisabled ? '启用按钮' : '禁用按钮' }}
      </button>
      
      <h3>链接地址绑定</h3>
      <a :href="linkHref" target="_blank">访问Vue官网</a>
      
      <h3>输入框属性绑定</h3>
      <input :placeholder="inputPlaceholder" />
    </div>
    
    <div class="explanation">
      <h3>说明：</h3>
      <p>1. <code>v-bind:属性名</code> 或简写 <code>:属性名</code> 用于绑定HTML属性</p>
      <p>2. 绑定的值可以是任何JavaScript表达式</p>
      <p>3. 当响应式数据变化时，绑定的属性值会自动更新</p>
      <p>4. 对于布尔属性（如disabled），当绑定的值为真值时属性存在，为假值时属性不存在</p>
      <p>5. 属性绑定可用于任何HTML属性，包括自定义属性</p>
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

code {
  background-color: #eee;
  padding: 2px 4px;
  border-radius: 4px;
  font-family: monospace;
}
</style>