<script setup>
import { ref, reactive } from 'vue';

// 单个表单元素绑定
const username = ref('');
const password = ref('');
const message = ref('');

// 复选框
const checked = ref(false);
const hobbies = ref([]);

// 单选按钮
const gender = ref('male');

// 选择框
const selected = ref('');
const multiSelected = ref([]);

// 表单对象
const form = reactive({
  name: '',
  email: '',
  age: null,
  interests: [],
  occupation: '',
  bio: '',
  newsletter: false,
  agreeTerms: false
});

// 提交表单
function submitForm() {
  alert(`表单已提交！\n姓名: ${form.name}\n邮箱: ${form.email}\n年龄: ${form.age}\n兴趣: ${form.interests.join(', ')}\n职业: ${form.occupation}\n简介: ${form.bio}\n订阅: ${form.newsletter ? '是' : '否'}\n同意条款: ${form.agreeTerms ? '是' : '否'}`);
}
</script>

<template>
  <div>
    <h2>表单输入绑定示例</h2>
    <p>Vue使用v-model指令在表单元素上创建双向数据绑定：</p>
    
    <div class="example">
      <h3>文本输入</h3>
      <input v-model="username" placeholder="请输入用户名">
      <p>用户名: {{ username }}</p>
      
      <h3>密码输入</h3>
      <input type="password" v-model="password" placeholder="请输入密码">
      <p>密码长度: {{ password.length }}</p>
      
      <h3>文本域</h3>
      <textarea v-model="message" placeholder="请输入消息"></textarea>
      <p>消息内容 ({{ message.length }} 字符):</p>
      <p>{{ message || '无内容' }}</p>
      
      <h3>复选框</h3>
      <input type="checkbox" id="checkbox" v-model="checked">
      <label for="checkbox">{{ checked ? '已选中' : '未选中' }}</label>
      
      <h3>多选复选框</h3>
      <div>
        <input type="checkbox" id="reading" value="阅读" v-model="hobbies">
        <label for="reading">阅读</label>
      </div>
      <div>
        <input type="checkbox" id="music" value="音乐" v-model="hobbies">
        <label for="music">音乐</label>
      </div>
      <div>
        <input type="checkbox" id="sports" value="运动" v-model="hobbies">
        <label for="sports">运动</label>
      </div>
      <p>已选爱好: {{ hobbies.join(', ') || '无' }}</p>
      
      <h3>单选按钮</h3>
      <div>
        <input type="radio" id="male" value="male" v-model="gender">
        <label for="male">男</label>
      </div>
      <div>
        <input type="radio" id="female" value="female" v-model="gender">
        <label for="female">女</label>
      </div>
      <p>性别: {{ gender === 'male' ? '男' : '女' }}</p>
      
      <h3>选择框</h3>
      <select v-model="selected">
        <option value="">请选择</option>
        <option value="a">选项A</option>
        <option value="b">选项B</option>
        <option value="c">选项C</option>
      </select>
      <p>已选: {{ selected || '无' }}</p>
      
      <h3>多选选择框</h3>
      <select v-model="multiSelected" multiple>
        <option value="html">HTML</option>
        <option value="css">CSS</option>
        <option value="javascript">JavaScript</option>
        <option value="vue">Vue</option>
      </select>
      <p>已选: {{ multiSelected.join(', ') || '无' }}</p>
    </div>
    
    <div class="example">
      <h3>完整表单示例</h3>
      <form @submit.prevent="submitForm">
        <div class="form-group">
          <label for="name">姓名:</label>
          <input id="name" v-model="form.name" required>
        </div>
        
        <div class="form-group">
          <label for="email">邮箱:</label>
          <input id="email" type="email" v-model="form.email" required>
        </div>
        
        <div class="form-group">
          <label for="age">年龄:</label>
          <input id="age" type="number" v-model.number="form.age">
        </div>
        
        <div class="form-group">
          <label>兴趣:</label>
          <div>
            <input type="checkbox" id="coding" value="编程" v-model="form.interests">
            <label for="coding">编程</label>
          </div>
          <div>
            <input type="checkbox" id="reading2" value="阅读" v-model="form.interests">
            <label for="reading2">阅读</label>
          </div>
          <div>
            <input type="checkbox" id="travel" value="旅行" v-model="form.interests">
            <label for="travel">旅行</label>
          </div>
        </div>
        
        <div class="form-group">
          <label for="occupation">职业:</label>
          <select id="occupation" v-model="form.occupation">
            <option value="">请选择</option>
            <option value="student">学生</option>
            <option value="developer">开发者</option>
            <option value="designer">设计师</option>
            <option value="other">其他</option>
          </select>
        </div>
        
        <div class="form-group">
          <label for="bio">个人简介:</label>
          <textarea id="bio" v-model="form.bio"></textarea>
        </div>
        
        <div class="form-group">
          <input type="checkbox" id="newsletter" v-model="form.newsletter">
          <label for="newsletter">订阅新闻邮件</label>
        </div>
        
        <div class="form-group">
          <input type="checkbox" id="terms" v-model="form.agreeTerms" required>
          <label for="terms">我同意服务条款</label>
        </div>
        
        <button type="submit" class="btn" :disabled="!form.agreeTerms">提交</button>
      </form>
    </div>
    
    <div class="explanation">
      <h3>表单绑定说明：</h3>
      <ul>
        <li><strong>v-model</strong>: 创建表单元素的双向数据绑定</li>
        <li><strong>修饰符</strong>:</li>
        <ul>
          <li>.lazy - 在change事件而非input事件后更新</li>
          <li>.number - 自动将输入转为数字</li>
          <li>.trim - 自动去除输入的首尾空格</li>
        </ul>
        <li><strong>复选框</strong>: 单个复选框绑定到布尔值，多个复选框绑定到数组</li>
        <li><strong>单选按钮</strong>: 绑定到选中值</li>
        <li><strong>选择框</strong>: 单选绑定到选中值，多选绑定到数组</li>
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

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
}

textarea {
  min-height: 80px;
}

select[multiple] {
  min-height: 100px;
}
</style>