<script setup>
// 声明props
const props = defineProps({
  tabs: {
    type: Array,
    required: true
  },
  activeTab: {
    type: Number,
    default: 0
  }
});

// 声明要触发的事件
const emit = defineEmits(['tab-click']);

// 点击标签页的方法
function handleTabClick(index) {
  emit('tab-click', index);
}
</script>

<template>
  <div class="tab-container">
    <div class="tab-header">
      <div 
        v-for="(tab, index) in tabs" 
        :key="index"
        class="tab"
        :class="{ active: index === activeTab }"
        @click="handleTabClick(index)"
      >
        {{ tab }}
      </div>
    </div>
    
    <!-- 作用域插槽：将activeTab传递给父组件 -->
    <slot name="tab-content" :active-tab-index="activeTab">
      <!-- 默认内容，如果没有提供tab-content插槽内容 -->
      <div class="default-content">
        <p>请提供标签页内容</p>
      </div>
    </slot>
  </div>
</template>

<style scoped>
.tab-container {
  margin-bottom: 20px;
}

.tab-header {
  display: flex;
  border-bottom: 1px solid #ddd;
}

.tab {
  padding: 10px 15px;
  cursor: pointer;
  border: 1px solid transparent;
  border-bottom: none;
  border-radius: 4px 4px 0 0;
  margin-right: 5px;
  background-color: #f8f8f8;
  transition: all 0.3s;
}

.tab:hover {
  background-color: #eee;
}

.tab.active {
  background-color: white;
  border-color: #ddd;
  margin-bottom: -1px;
  color: #42b983;
  font-weight: bold;
}

.default-content {
  padding: 15px;
  background-color: white;
  border: 1px solid #ddd;
  border-top: none;
  border-radius: 0 0 4px 4px;
}
</style>