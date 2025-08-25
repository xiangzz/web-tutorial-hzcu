<script setup>
import { ref } from 'vue';

// 控制显示状态的响应式变量
const isVisible = ref(true);
const userType = ref('admin'); // 可选值: 'admin', 'editor', 'guest'
const showComponent = ref(true);

// 切换显示状态
function toggleVisibility() {
  isVisible.value = !isVisible.value;
}

// 切换用户类型
function changeUserType() {
  const types = ['admin', 'editor', 'guest'];
  const currentIndex = types.indexOf(userType.value);
  const nextIndex = (currentIndex + 1) % types.length;
  userType.value = types[nextIndex];
}

// 切换v-show示例
function toggleComponent() {
  showComponent.value = !showComponent.value;
}
</script>

<template>
  <div>
    <h2>条件渲染示例</h2>
    <p>Vue提供了多种指令来根据条件渲染元素：</p>
    
    <div class="example">
      <h3>v-if 示例</h3>
      <button class="btn" @click="toggleVisibility">{{ isVisible ? '隐藏内容' : '显示内容' }}</button>
      <div v-if="isVisible" class="conditional-block">
        <p>这段内容使用v-if控制，当isVisible为true时显示</p>
        <p>当v-if条件为false时，元素会被完全移除</p>
      </div>
      <p v-else class="conditional-block alternative">
        这段内容使用v-else控制，当isVisible为false时显示
      </p>
      
      <h3>v-if / v-else-if / v-else 示例</h3>
      <button class="btn" @click="changeUserType">切换用户类型</button>
      <p>当前用户类型: {{ userType }}</p>
      
      <div class="conditional-block">
        <div v-if="userType === 'admin'">
          <h4>管理员面板</h4>
          <p>您拥有所有权限</p>
        </div>
        <div v-else-if="userType === 'editor'">
          <h4>编辑者面板</h4>
          <p>您可以编辑内容但不能管理用户</p>
        </div>
        <div v-else>
          <h4>访客面板</h4>
          <p>您只有查看权限</p>
        </div>
      </div>
      
      <h3>v-show 示例</h3>
      <button class="btn" @click="toggleComponent">{{ showComponent ? '隐藏组件' : '显示组件' }}</button>
      <div v-show="showComponent" class="conditional-block">
        <p>这段内容使用v-show控制，当showComponent为true时显示</p>
        <p>当v-show条件为false时，元素仍然存在于DOM中，只是CSS的display属性被设置为none</p>
      </div>
    </div>
    
    <div class="explanation">
      <h3>条件渲染指令说明：</h3>
      <ul>
        <li><strong>v-if</strong>: 条件为真时渲染元素，为假时元素被完全移除</li>
        <li><strong>v-else-if</strong>: 前一个条件为假且当前条件为真时渲染</li>
        <li><strong>v-else</strong>: 前面所有条件都为假时渲染</li>
        <li><strong>v-show</strong>: 条件为真时显示元素，为假时元素仍存在但display:none</li>
      </ul>
      <p><strong>v-if vs v-show:</strong></p>
      <ul>
        <li>v-if是"真正的"条件渲染，适合不经常切换的场景</li>
        <li>v-show只是切换CSS display属性，适合频繁切换的场景</li>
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

.conditional-block {
  margin-top: 10px;
  padding: 10px;
  background-color: #e0f2f1;
  border-radius: 4px;
}

.alternative {
  background-color: #ffebee;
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