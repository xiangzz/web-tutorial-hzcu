<script setup>
import { provide, ref } from 'vue';
import ThemeToggle from '../components/ThemeToggle.vue';
import ThemedButton from '../components/ThemedButton.vue';
import ThemedCard from '../components/ThemedCard.vue';
import NestedComponent from '../components/NestedComponent.vue';

// 创建主题状态
const isDark = ref(false);

// 提供主题状态给所有后代组件
provide('theme', {
  isDark,
  toggleTheme: () => {
    isDark.value = !isDark.value;
  }
});

// 创建用户信息
const userInfo = ref({
  name: '张三',
  role: '管理员',
  permissions: ['read', 'write', 'delete']
});

// 提供用户信息给所有后代组件
provide('userInfo', userInfo);

// 修改用户信息的方法
function updateUserRole(role) {
  userInfo.value.role = role;
}
</script>

<template>
  <div :class="{ 'dark-theme': isDark }">
    <h2>Provide/Inject示例</h2>
    <p>Provide/Inject允许祖先组件向所有后代组件提供数据，无论层级有多深：</p>
    
    <div class="example">
      <h3>主题切换示例</h3>
      <p>使用Provide/Inject实现全局主题切换：</p>
      
      <div class="demo-box">
        <ThemeToggle />
        
        <div class="components-container">
          <ThemedButton text="主题按钮" />
          <ThemedCard title="主题卡片">
            <p>这是卡片内容，会根据主题变化样式。</p>
          </ThemedCard>
        </div>
      </div>
      
      <h3>深层嵌套组件通信</h3>
      <p>即使组件嵌套很深，也可以直接访问祖先组件提供的数据：</p>
      
      <div class="demo-box">
        <div class="user-info">
          <h4>当前用户信息：</h4>
          <p>姓名：{{ userInfo.name }}</p>
          <p>角色：{{ userInfo.role }}</p>
          <p>权限：{{ userInfo.permissions.join(', ') }}</p>
        </div>
        
        <div class="role-selector">
          <button @click="updateUserRole('管理员')" :class="{ active: userInfo.role === '管理员' }">设为管理员</button>
          <button @click="updateUserRole('编辑者')" :class="{ active: userInfo.role === '编辑者' }">设为编辑者</button>
          <button @click="updateUserRole('访客')" :class="{ active: userInfo.role === '访客' }">设为访客</button>
        </div>
        
        <NestedComponent />
      </div>
    </div>
    
    <div class="explanation">
      <h3>Provide/Inject说明：</h3>
      <h4>基本概念</h4>
      <ul>
        <li><strong>Provide</strong>: 祖先组件使用<code>provide</code>提供数据</li>
        <li><strong>Inject</strong>: 后代组件使用<code>inject</code>注入数据</li>
        <li>解决了"属性钻透"问题，避免通过多层组件传递props</li>
      </ul>
      
      <h4>使用方法</h4>
      <ul>
        <li>祖先组件: <code>provide('key', value)</code></li>
        <li>后代组件: <code>const value = inject('key', defaultValue)</code></li>
        <li>可以提供响应式数据，后代组件会自动响应变化</li>
        <li>可以提供函数，允许后代组件修改数据</li>
      </ul>
      
      <h4>最佳实践</h4>
      <ul>
        <li>适用于主题、用户信息、语言等全局状态</li>
        <li>避免过度使用，会使数据流变得难以追踪</li>
        <li>为提供的值使用Symbol作为key可以避免命名冲突</li>
        <li>考虑使用Pinia等状态管理库处理复杂的全局状态</li>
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
  transition: all 0.3s;
}

.components-container {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 15px;
}

.user-info {
  margin-bottom: 15px;
  padding: 10px;
  background-color: #f9f9f9;
  border-radius: 4px;
}

.role-selector {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.role-selector button {
  padding: 6px 12px;
  border: 1px solid #ddd;
  background-color: #f8f8f8;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.role-selector button.active {
  background-color: #42b983;
  color: white;
  border-color: #42b983;
}

code {
  background-color: #eee;
  padding: 2px 4px;
  border-radius: 4px;
  font-family: monospace;
}

/* 深色主题 */
.dark-theme {
  background-color: #2c3e50;
  color: #f5f5f5;
}

.dark-theme .example {
  background-color: #34495e;
}

.dark-theme .explanation {
  background-color: #2c3e50;
  color: #f5f5f5;
}

.dark-theme .demo-box {
  background-color: #1a2533;
  border-color: #34495e;
  color: #f5f5f5;
}

.dark-theme .user-info {
  background-color: #2c3e50;
}

.dark-theme code {
  background-color: #34495e;
  color: #f5f5f5;
}
</style>