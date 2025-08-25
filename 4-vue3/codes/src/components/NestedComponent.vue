<script setup>
import { inject } from 'vue';

// 注入用户信息
const userInfo = inject('userInfo');

// 根据角色获取权限描述
function getPermissionDescription(role) {
  switch(role) {
    case '管理员':
      return '可以执行所有操作';
    case '编辑者':
      return '可以查看和编辑内容';
    case '访客':
      return '只能查看内容';
    default:
      return '未知权限';
  }
}
</script>

<template>
  <div class="nested-component">
    <h4>深层嵌套组件</h4>
    <p>这个组件直接从根组件注入了用户信息，无需通过props传递。</p>
    
    <div class="permission-info">
      <h5>用户 {{ userInfo.name }} 的权限信息</h5>
      <p><strong>当前角色:</strong> {{ userInfo.role }}</p>
      <p><strong>权限描述:</strong> {{ getPermissionDescription(userInfo.role) }}</p>
      <p><strong>具体权限:</strong></p>
      <ul>
        <li v-for="permission in userInfo.permissions" :key="permission">
          {{ permission }}
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.nested-component {
  margin-top: 20px;
  padding: 15px;
  border: 1px dashed #ddd;
  border-radius: 4px;
  background-color: #f9f9f9;
}

.permission-info {
  margin-top: 10px;
  padding: 10px;
  background-color: #f0f0f0;
  border-radius: 4px;
}

h4 {
  margin-top: 0;
  color: #42b983;
}

h5 {
  margin-top: 0;
  color: #2c3e50;
}

ul {
  padding-left: 20px;
}

li {
  margin-bottom: 5px;
}
</style>