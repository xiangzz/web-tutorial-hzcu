<script setup>
import { ref } from 'vue';

// 简单数组
const fruits = ref(['苹果', '香蕉', '橙子', '葡萄', '西瓜']);

// 对象数组
const students = ref([
  { id: 1, name: '张三', age: 20, score: 85 },
  { id: 2, name: '李四', age: 21, score: 92 },
  { id: 3, name: '王五', age: 19, score: 78 },
  { id: 4, name: '赵六', age: 22, score: 88 }
]);

// 对象
const user = ref({
  name: '张三',
  age: 25,
  email: 'zhangsan@example.com',
  address: '北京市海淀区'
});

// 添加新水果
function addFruit() {
  const newFruits = ['草莓', '芒果', '菠萝', '樱桃'];
  const randomFruit = newFruits[Math.floor(Math.random() * newFruits.length)];
  fruits.value.push(randomFruit);
}

// 删除水果
function removeFruit(index) {
  fruits.value.splice(index, 1);
}

// 添加新学生
function addStudent() {
  const newId = students.value.length > 0 ? Math.max(...students.value.map(s => s.id)) + 1 : 1;
  students.value.push({
    id: newId,
    name: `新学生${newId}`,
    age: 18 + Math.floor(Math.random() * 5),
    score: 60 + Math.floor(Math.random() * 40)
  });
}

// 删除学生
function removeStudent(id) {
  const index = students.value.findIndex(student => student.id === id);
  if (index !== -1) {
    students.value.splice(index, 1);
  }
}
</script>

<template>
  <div>
    <h2>列表渲染示例</h2>
    <p>Vue使用v-for指令基于数组来渲染列表：</p>
    
    <div class="example">
      <h3>简单数组渲染</h3>
      <button class="btn" @click="addFruit">添加水果</button>
      <ul>
        <li v-for="(fruit, index) in fruits" :key="fruit + index">
          {{ fruit }}
          <button class="btn-small" @click="removeFruit(index)">删除</button>
        </li>
      </ul>
      
      <h3>对象数组渲染</h3>
      <button class="btn" @click="addStudent">添加学生</button>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>姓名</th>
            <th>年龄</th>
            <th>分数</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="student in students" :key="student.id">
            <td>{{ student.id }}</td>
            <td>{{ student.name }}</td>
            <td>{{ student.age }}</td>
            <td>{{ student.score }}</td>
            <td>
              <button class="btn-small" @click="removeStudent(student.id)">删除</button>
            </td>
          </tr>
        </tbody>
      </table>
      
      <h3>对象属性渲染</h3>
      <ul>
        <li v-for="(value, key, index) in user" :key="key">
          {{ index + 1 }}. {{ key }}: {{ value }}
        </li>
      </ul>
    </div>
    
    <div class="explanation">
      <h3>列表渲染说明：</h3>
      <ul>
        <li><strong>v-for语法</strong>: <code>v-for="(item, index) in items"</code> 或 <code>v-for="(value, key, index) in object"</code></li>
        <li><strong>:key属性</strong>: 为每个列表项提供唯一标识，帮助Vue高效更新DOM</li>
        <li><strong>数组变更检测</strong>: Vue能检测到push、pop、shift、unshift、splice等方法导致的数组变化</li>
        <li><strong>对象变更检测</strong>: Vue 3能检测到对象属性的添加、修改和删除</li>
      </ul>
      <p><strong>:key的重要性：</strong></p>
      <ul>
        <li>提供:key可以让Vue重用和重新排序现有元素</li>
        <li>:key应该是唯一的，通常使用id或其他唯一标识</li>
        <li>不要使用index作为:key，除非列表是静态的或不会重新排序</li>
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
  margin-top: 10px;
}

li {
  margin-bottom: 8px;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
}

th, td {
  border: 1px solid #ddd;
  padding: 8px;
  text-align: left;
}

th {
  background-color: #f2f2f2;
}

.btn-small {
  background-color: #ff5252;
  color: white;
  border: none;
  padding: 2px 6px;
  border-radius: 3px;
  cursor: pointer;
  font-size: 12px;
  margin-left: 8px;
}

.btn-small:hover {
  background-color: #d32f2f;
}

code {
  background-color: #eee;
  padding: 2px 4px;
  border-radius: 4px;
  font-family: monospace;
}
</style>