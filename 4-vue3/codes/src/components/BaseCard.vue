<template>
  <div class="base-card">
    <!-- 具名插槽：头部 -->
    <div class="card-header" v-if="$slots.header">
      <slot name="header">
        <!-- 默认内容，如果没有提供header插槽内容 -->
        <h3>默认标题</h3>
      </slot>
    </div>
    
    <!-- 默认插槽：主要内容 -->
    <div class="card-body">
      <slot>
        <!-- 默认内容，如果没有提供默认插槽内容 -->
        <p>卡片内容为空</p>
      </slot>
    </div>
    
    <!-- 具名插槽：底部 -->
    <div class="card-footer" v-if="$slots.footer">
      <slot name="footer">
        <!-- 默认内容，如果没有提供footer插槽内容 -->
      </slot>
    </div>
  </div>
</template>

<style scoped>
.base-card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
  overflow: hidden;
}

.card-header {
  padding: 15px;
  border-bottom: 1px solid #eee;
  background-color: #f9f9f9;
}

.card-body {
  padding: 15px;
}

.card-footer {
  padding: 15px;
  border-top: 1px solid #eee;
  background-color: #f9f9f9;
}
</style>