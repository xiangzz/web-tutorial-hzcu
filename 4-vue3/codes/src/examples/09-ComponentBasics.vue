<script setup>
import { ref } from 'vue';
import MyButton from '../components/MyButton.vue';
import UserCard from '../components/UserCard.vue';

const users = ref([
  { id: 1, name: '张三', role: '开发者', avatar: 'https://randomuser.me/api/portraits/men/1.jpg' },
  { id: 2, name: '李四', role: '设计师', avatar: 'https://randomuser.me/api/portraits/women/2.jpg' },
  { id: 3, name: '王五', role: '产品经理', avatar: 'https://randomuser.me/api/portraits/men/3.jpg' }
]);
</script>

<template>
  <div>
    <h2>组件基础示例</h2>
    <p>组件是Vue应用的基础构建块，允许我们将UI拆分为独立、可复用的部分：</p>
    
    <div class="example">
      <h3>基本组件使用</h3>
      <p>这是一个简单的按钮组件：</p>
      <MyButton text="点击我" />
      <MyButton text="另一个按钮" />
      
      <h3>组件复用</h3>
      <p>组件可以被多次复用，每个实例都是独立的：</p>
      <div class="user-list">
        <UserCard 
          v-for="user in users" 
          :key="user.id"
          :name="user.name"
          :role="user.role"
          :avatar="user.avatar"
        />
      </div>
    </div>
    
    <div class="explanation">
      <h3>组件基础说明：</h3>
      <ul>
        <li><strong>组件定义</strong>: 组件是带有名称的可复用实例，可在模板中作为自定义元素使用</li>
        <li><strong>组件优势</strong>:</li>
        <ul>
          <li>高内聚，低耦合 - 每个组件只关心自己的功能</li>
          <li>可复用 - 同一组件可以在多处使用</li>
          <li>可维护 - 修改组件时只需要修改一处代码</li>
        </ul>
        <li><strong>组件通信</strong>:</li>
        <ul>
          <li>父组件通过props向子组件传递数据</li>
          <li>子组件通过事件向父组件发送消息</li>
        </ul>
        <li><strong>组件注册</strong>:</li>
        <ul>
          <li>局部注册 - 在使用组件的父组件中导入</li>
          <li>全局注册 - 在应用实例中注册，可在任何地方使用</li>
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

.user-list {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  margin-top: 15px;
}
</style>