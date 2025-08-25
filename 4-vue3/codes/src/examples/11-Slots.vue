<script setup>
import { ref } from 'vue';
import BaseCard from '../components/BaseCard.vue';
import TabContainer from '../components/TabContainer.vue';

// 标签页数据
const tabs = ref(['首页', '产品', '关于我们']);
const activeTab = ref(0);

function setActiveTab(index) {
  activeTab.value = index;
}
</script>

<template>
  <div>
    <h2>插槽示例</h2>
    <p>插槽(Slots)允许父组件向子组件传递模板内容，使组件更加灵活：</p>
    
    <div class="example">
      <h3>默认插槽</h3>
      <p>最基本的插槽用法，父组件可以向子组件传递内容：</p>
      
      <BaseCard>
        <h4>这是卡片标题</h4>
        <p>这是卡片内容，通过默认插槽传入。</p>
        <button class="btn">操作按钮</button>
      </BaseCard>
      
      <h3>具名插槽</h3>
      <p>具名插槽允许父组件向子组件的不同位置传递内容：</p>
      
      <BaseCard>
        <template #header>
          <div class="custom-header">
            <h4>自定义头部</h4>
            <small>使用具名插槽 #header</small>
          </div>
        </template>
        
        <p>这是卡片的主要内容，使用默认插槽。</p>
        
        <template #footer>
          <div class="custom-footer">
            <button class="btn primary">确认</button>
            <button class="btn">取消</button>
          </div>
        </template>
      </BaseCard>
      
      <h3>作用域插槽</h3>
      <p>作用域插槽允许子组件向父组件传递数据：</p>
      
      <TabContainer 
        :tabs="tabs" 
        :active-tab="activeTab"
        @tab-click="setActiveTab"
      >
        <template #tab-content="{ activeTabIndex }">
          <div class="tab-content">
            <div v-if="activeTabIndex === 0">
              <h4>首页内容</h4>
              <p>这是首页的内容，当前激活的标签索引: {{ activeTabIndex }}</p>
            </div>
            <div v-else-if="activeTabIndex === 1">
              <h4>产品内容</h4>
              <p>这是产品页的内容，当前激活的标签索引: {{ activeTabIndex }}</p>
              <ul>
                <li>产品A</li>
                <li>产品B</li>
                <li>产品C</li>
              </ul>
            </div>
            <div v-else-if="activeTabIndex === 2">
              <h4>关于我们</h4>
              <p>这是关于我们页面的内容，当前激活的标签索引: {{ activeTabIndex }}</p>
              <p>我们是一家专注于Vue开发的公司...</p>
            </div>
          </div>
        </template>
      </TabContainer>
    </div>
    
    <div class="explanation">
      <h3>插槽说明：</h3>
      <h4>插槽类型</h4>
      <ul>
        <li><strong>默认插槽</strong>: 没有名字的插槽，用于简单的内容传递</li>
        <li><strong>具名插槽</strong>: 有名字的插槽，用于向特定位置传递内容</li>
        <li><strong>作用域插槽</strong>: 可以访问子组件数据的插槽，实现了子组件向父组件传递数据</li>
      </ul>
      
      <h4>插槽语法</h4>
      <ul>
        <li>子组件中定义插槽: <code>&lt;slot&gt;&lt;/slot&gt;</code> 或 <code>&lt;slot name="header"&gt;&lt;/slot&gt;</code></li>
        <li>父组件使用默认插槽: 直接在组件标签内放置内容</li>
        <li>父组件使用具名插槽: <code>&lt;template #slotName&gt;内容&lt;/template&gt;</code></li>
        <li>父组件使用作用域插槽: <code>&lt;template #slotName="slotProps"&gt;{{ slotProps.data }}&lt;/template&gt;</code></li>
      </ul>
      
      <h4>插槽的优势</h4>
      <ul>
        <li>提高组件的灵活性和可复用性</li>
        <li>允许父组件决定子组件的部分内容</li>
        <li>保持组件的封装性，同时提供自定义的能力</li>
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

.custom-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.custom-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.btn {
  padding: 6px 12px;
  border: 1px solid #ddd;
  background-color: #f8f8f8;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
}

.btn.primary {
  background-color: #42b983;
  color: white;
  border-color: #42b983;
}

.tab-content {
  padding: 15px;
  background-color: white;
  border: 1px solid #ddd;
  border-top: none;
  border-radius: 0 0 4px 4px;
}

code {
  background-color: #eee;
  padding: 2px 4px;
  border-radius: 4px;
  font-family: monospace;
}
</style>