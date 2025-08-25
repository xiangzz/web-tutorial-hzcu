<script setup>
import { ref } from 'vue';
import CounterButton from '../components/CounterButton.vue';
import ColorPicker from '../components/ColorPicker.vue';
import MessageForm from '../components/MessageForm.vue';

// 用于接收子组件事件的数据
const count = ref(0);
const selectedColor = ref('#42b983');
const messages = ref([]);

// 处理子组件事件的方法
function handleIncrement(value) {
  count.value = value;
}

function handleColorChange(color) {
  selectedColor.value = color;
}

function handleMessageSubmit(message) {
  messages.value.push({
    id: Date.now(),
    text: message,
    time: new Date().toLocaleTimeString()
  });
}
</script>

<template>
  <div>
    <h2>Props和事件示例</h2>
    <p>Vue组件之间的通信主要通过props（父传子）和事件（子传父）实现：</p>
    
    <div class="example">
      <h3>Props传递（父传子）</h3>
      <p>父组件通过props向子组件传递数据：</p>
      
      <div class="demo-box" :style="{ backgroundColor: selectedColor + '20' }">
        <CounterButton 
          :initial-count="count" 
          :color="selectedColor"
          @increment="handleIncrement"
        />
        <p>当前计数: {{ count }}</p>
      </div>
      
      <h3>事件触发（子传父）</h3>
      <p>子组件通过事件向父组件发送消息：</p>
      
      <div class="demo-box">
        <ColorPicker @color-change="handleColorChange" />
        <p>选中的颜色: <span class="color-preview" :style="{ backgroundColor: selectedColor }"></span> {{ selectedColor }}</p>
      </div>
      
      <h3>完整的双向通信示例</h3>
      <div class="demo-box">
        <MessageForm @submit="handleMessageSubmit" />
        
        <div class="message-list" v-if="messages.length > 0">
          <h4>消息列表:</h4>
          <div v-for="message in messages" :key="message.id" class="message">
            <p>{{ message.text }}</p>
            <small>{{ message.time }}</small>
          </div>
        </div>
        <p v-else>暂无消息</p>
      </div>
    </div>
    
    <div class="explanation">
      <h3>Props和事件说明：</h3>
      <h4>Props (父传子)</h4>
      <ul>
        <li>Props是组件的自定义属性，用于父组件向子组件传递数据</li>
        <li>Props是单向数据流，子组件不应该修改props</li>
        <li>Props可以设置类型、默认值、是否必须等验证规则</li>
        <li>示例: <code>&lt;ChildComponent :prop-name="parentData" /&gt;</code></li>
      </ul>
      
      <h4>事件 (子传父)</h4>
      <ul>
        <li>子组件通过触发事件向父组件发送消息</li>
        <li>使用<code>defineEmits</code>声明事件，使用<code>emit</code>触发事件</li>
        <li>父组件使用<code>@event-name</code>监听事件</li>
        <li>事件可以携带参数，传递数据给父组件</li>
        <li>示例: 子组件中<code>emit('update', newValue)</code>，父组件中<code>@update="handleUpdate"</code></li>
      </ul>
      
      <h4>为什么使用事件而不是直接传递函数？</h4>
      <ul>
        <li>解耦 - 子组件不需要知道父组件的实现细节</li>
        <li>清晰的数据流 - 单向数据流更易于理解和调试</li>
        <li>与原生事件统一 - 与DOM事件使用相同的语法</li>
        <li>更好的工具支持 - IDE和类型检查支持更好</li>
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
}

.color-preview {
  display: inline-block;
  width: 20px;
  height: 20px;
  border-radius: 4px;
  margin-right: 5px;
  vertical-align: middle;
  border: 1px solid #ddd;
}

.message-list {
  margin-top: 15px;
}

.message {
  padding: 10px;
  background-color: #f9f9f9;
  border-radius: 4px;
  margin-bottom: 10px;
}

.message p {
  margin: 0 0 5px 0;
}

.message small {
  color: #666;
}

code {
  background-color: #eee;
  padding: 2px 4px;
  border-radius: 4px;
  font-family: monospace;
}
</style>