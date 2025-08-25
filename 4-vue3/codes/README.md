# Vue 3 示例项目

这个项目包含了Vue 3的核心知识点示例，通过简单清晰的代码展示Vue 3的各种功能和用法。

## 项目结构

```
/src
  /components  - 可复用组件
  /composables - 组合式函数
  /examples    - 各知识点示例
  App.vue      - 主应用组件
  main.js      - 应用入口
```

## 知识点示例

本项目包含以下Vue 3知识点示例：

1. **文本插值** - 展示Vue模板中的文本插值语法
2. **属性绑定** - 展示如何绑定HTML属性
3. **响应式系统** - 展示Vue 3的响应式系统工作原理
4. **条件渲染** - 使用v-if、v-else和v-show进行条件渲染
5. **列表渲染** - 使用v-for渲染列表和处理数组
6. **事件处理** - 处理用户事件和事件修饰符
7. **表单绑定** - 表单输入绑定和v-model的使用
8. **样式绑定** - 动态绑定CSS类和内联样式
9. **组件基础** - 组件的基本概念和使用
10. **Props和事件** - 组件间通信：Props传递和事件触发
11. **插槽** - 使用插槽进行内容分发
12. **Provide/Inject** - 深层组件通信
13. **组合式API** - Vue 3的组合式API使用方法

## 如何使用

1. 克隆项目到本地
2. 安装依赖：`npm install`
3. 启动开发服务器：`npm run dev`
4. 在浏览器中打开显示的URL
5. 通过左侧导航栏切换不同的示例

## 组件说明

### 基础组件

- **MyButton** - 自定义按钮组件
- **UserCard** - 用户卡片组件
- **CounterButton** - 计数器按钮组件
- **ColorPicker** - 颜色选择器组件
- **MessageForm** - 消息表单组件
- **BaseCard** - 基础卡片组件（用于插槽示例）
- **TabContainer** - 标签页容器组件（用于插槽示例）
- **ThemeToggle** - 主题切换组件（用于Provide/Inject示例）
- **ThemedButton** - 主题化按钮组件（用于Provide/Inject示例）
- **ThemedCard** - 主题化卡片组件（用于Provide/Inject示例）
- **NestedComponent** - 嵌套组件（用于Provide/Inject示例）

### 组合式函数

- **useMouse** - 跟踪鼠标位置的组合式函数
- **useCounter** - 计数器逻辑的组合式函数

## 学习建议

1. 按照示例顺序学习，从基础到高级
2. 尝试修改示例代码，观察效果变化
3. 查看Vue 3官方文档深入学习：[https://v3.cn.vuejs.org/](https://v3.cn.vuejs.org/)

## 注意事项

- 本项目使用Vue 3和Vite构建
- 示例代码中包含详细注释，帮助理解各个知识点
- 每个示例都是独立的，可以单独学习和理解