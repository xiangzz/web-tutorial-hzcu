## Vue.js 简介
### 什么是 Vue.js？
回顾一下在没有 Vue 这样的框架之前，我们是如何开发网页的。

**【前因】**：在很久以前，我们使用 jQuery 或者原生 JavaScript 来操作页面。比如，要在一个列表中添加一个新 item，我们得这么做：

1. 用 JavaScript 创建一个新的 `<li>` 元素。
2. 设置这个 `<li>` 元素的文本内容。
3. 找到页面上那个 `<ul>` 列表。
4. 把新的 `<li>` 添加到 `<ul>` 里面。

这个过程被称为**命令式编程**，就像你在指挥一个士兵：“第一步做什么，第二步做什么...”。

当页面逻辑变得复杂时，这种代码会变得难以维护，我们的大部分**<font style="color:#DF2A3F;">精力都花在了繁琐的 DOM 操作上，而不是业务逻辑</font>**本身。



**【后果】**：为了解决这个问题，前端领域诞生了许多优秀的框架，Vue.js 就是其中非常受欢迎的一个。Vue 的核心思想彻底改变了游戏规则。

Vue 提倡**声明式渲染 (Declarative Rendering)**。

你不再需要一步步指挥 DOM 如何操作，而是只需要告诉 Vue：“我想要的数据（状态）是这个样子的，你（Vue）来帮我把页面渲染成我想要的样子”。

> 即，“现在你别管我的某个 list 里有什么，反正每当 list 变了，都要把 list 里所有的 item 都画出来”
>

当你的数据发生变化时，Vue 会自动、高效地更新页面上对应地部分。

我们只需要关心数据，而把渲染的工作完全交给 Vue。

这种**数据驱动视图**的模式，极大地解放了生产力。



所以，我们可以这样定义 Vue.js：

> **Vue.js 是一个用于构建用户界面的渐进式 JavaScript 框架。**
>

这里有两个关键词：

+ **用户界面 (User Interface)**：Vue 的核心使命是处理你在浏览器中看到和交互的一切。
+ **渐进式框架 (Progressive Framework)**：这是 Vue 一个非常迷人的特点。它不像一个“全家桶”强迫你接受所有东西。你可以只用它的核心库来做一些简单的页面渲染；也可以配合官方的路由、状态管理等工具，构建一个功能强大的单页面应用。它就像一个工具箱，你可以**<font style="color:#DF2A3F;">按需取用</font>**，非常灵活。

### 为什么选择 Vue 3？
你可能会问，既然有 Vue 2，我们为什么直接学习 Vue 3？

**【前因】**：Vue 2 已经非常优秀和成功，但在多年的发展和应用中，也暴露出了一些可以改进的地方，比如：

+ 随着项目越来越大，代码组织方式（Options API）有时会显得不够灵活。
+ 对于 TypeScript 的支持虽然有，但不是那么完美。
+ 在超大规模应用下，性能还有优化的空间。

**【后果】**：因此，Vue 团队经过长时间的重构，推出了 Vue 3。它不是对 Vue 2 的简单升级，而是一次全面的进化，带来了许多激动人心的优势：

1. **性能更强**：Vue 3 在底层重写了虚拟 DOM 的实现，引入了编译时优化，使得页面的渲染和更新速度更快，内存占用更少。
2. **更好的 TypeScript 支持**：Vue 3 的整个源码都是用 TypeScript 编写的，这意味着它对 TypeScript 有了原生的、一流的支持，对于构建大型、健壮的应用来说是巨大福音。
3. **新的组合式 API (Composition API)**：这是 Vue 3 最大的亮点之一。它提供了一种更灵活、更强大的方式来组织和复用组件逻辑，解决了 Vue 2 在大型项目中遇到的一些痛点。我们后面的课程会深入学习它。

总而言之，**Vue 3 是 Vue 的未来**。对于新项目和新学习者来说，直接从 Vue 3 开始是最高效、最明智的选择。

### 课程准备
在开始之前，请确保你已经准备好了以下“装备”：

+ **前置知识**：对 **HTML, CSS, 和 JavaScript (ES6+)** 有基本的了解。
+ **开发环境**：
    - **Node.js**: Vue 的开发依赖于 Node.js 环境。请访问 [Node.js 官网](https://nodejs.org/) 下载并安装最新的 LTS (长期支持) 版本。  
              安装后，可以在你的终端（命令行工具）里输入 `node -v` 和 `npm -v` 来检查是否安装成功。
    - **代码编辑器**: 强烈推荐使用 **Visual Studio Code (VS Code) 或者 Trae**，它拥有强大的功能和丰富的插件生态。  
		   特别是 `Volar` (或 `Vue - Official`) 插件，能为我们编写 Vue 代码提供极佳的支持。

---

## 第一个 Vue 3 应用
现在让我们卷起袖子，亲手创造点什么！

### 使用 Vite 快速创建项目
**【前因】**：过去，我们通常使用 Vue CLI 来创建项目。Vue CLI 是一个很棒的工具，但它的构建和启动过程相对较慢。

**【后果】**：Vue 的作者尤雨溪开发了一个全新的前端构建工具——**Vite** (法语中“快”的意思)。  
                 Vite 利用了现代浏览器对原生 ES 模块的支持，实现了**极速的冷启动**和**快如闪电的热模块重载 (HMR)**。  
                 简单来说，用 Vite 开发 Vue 应用，你会体验到前所未有的流畅和高效。

现在，打开你的终端，输入以下命令：

```bash
npm create vue@latest
```

这个命令会启动一个交互式的脚手架，它会问你几个问题：

+ `Project name`: 项目名称，我们输入 `vue3-lecture-demo`。
+ `Add TypeScript?`: 是否添加 TypeScript？我们暂时选 `No`，先聚焦于 Vue 本身。
+ `Add JSX Support?`: 是否支持 JSX？选 `No`。
+ `Add Vue Router for Single Page Application development?`: 是否添加 Vue 路由？暂时选 `No`。
+ `Add Pinia for state management?`: 是否添加 Pinia 状态管理？暂时选 `No`。
+ ... 其他选项暂时都选 `No`。

完成后，终端会提示你：

```bash
Done. Now run:

  cd vue3-lecture-demo
  npm install
  npm run dev
```

按照提示，依次执行这三条命令。当 `npm run dev` 执行后，你会看到一个本地开发服务器的地址，类似 `http://localhost:5173/`。  
在浏览器中打开它，恭喜你！你的第一个 Vue 3 应用已经成功运行起来了！

### 项目结构概览
让我们用 VS Code 打开刚刚创建的 `vue3-lecture-demo` 文件夹，看看里面都有什么：

```plain
vue3-lecture-demo/
├── public/              # 存放不会被构建处理的静态资源
├── src/                 # 我们主要的源代码目录
│   ├── assets/          # 存放样式、图片等资源
│   ├── components/      # 存放我们的 Vue 组件
│   │   └── HelloWorld.vue
│   ├── App.vue          # 根组件，所有组件的“祖先”
│   └── main.js          # 应用的入口文件
├── index.html           # 单页面应用的入口 HTML 文件
├── package.json         # 项目依赖和脚本配置
└── vite.config.js       # Vite 的配置文件
```

+ `index.html`: 这是我们应用的“外壳”，你会发现里面只有一个 `<div id="app"></div>`。Vue 应用最终会**<font style="color:#DF2A3F;">被挂载到这个 div</font>** 上。
+ `src/main.js`: 这是整个应用的起点。它会创建 Vue 应用实例，并把它挂载到 `index.html` 的 `#app` div 上。
+ `src/App.vue`: 这是我们的根组件。你可以把它想象成所有页面内容的容器。

`index.html`、`src/main.js`、`src/App.vue` 三者的关系：

1. **<font style="color:rgb(64, 64, 64);">用户访问网站</font>**<font style="color:rgb(64, 64, 64);"> → 浏览器加载 </font>`**<font style="color:rgb(64, 64, 64);background-color:rgb(236, 236, 236);">index.html</font>**`<font style="color:rgb(64, 64, 64);"></font>
2. **<font style="color:rgb(64, 64, 64);">JavaScript运行</font>**<font style="color:rgb(64, 64, 64);"> → </font>`**<font style="color:rgb(64, 64, 64);background-color:rgb(236, 236, 236);">main.js</font>**`<font style="color:rgb(64, 64, 64);"> 执行</font>
3. **<font style="color:rgb(64, 64, 64);">Vue应用创建</font>**<font style="color:rgb(64, 64, 64);"> → 读取 </font>`**<font style="color:rgb(64, 64, 64);background-color:rgb(236, 236, 236);">App.vue</font>**`<font style="color:rgb(64, 64, 64);"></font>
4. **<font style="color:rgb(64, 64, 64);">应用挂载</font>**<font style="color:rgb(64, 64, 64);"> → 内容渲染到 </font>`**<font style="color:rgb(64, 64, 64);background-color:rgb(236, 236, 236);">#app</font>**`<font style="color:rgb(64, 64, 64);"> div 中</font>
5. **<font style="color:rgb(64, 64, 64);">用户看到页面</font>**<font style="color:rgb(64, 64, 64);"> → 完整的Vue应用显示出来</font>

### 创建你的第一个 Vue 组件
Vue 的核心是**组件化**。一个复杂的页面可以被拆分成一个个小的、可复用的组件。

打开 `src/App.vue`，你会看到类似这样的结构，这就是**单文件组件 (Single File Component, SFC)**：

```vue
<script setup>
// 这里是组件的逻辑部分 (JavaScript)
</script>

<template>
  <!-- 这里是组件的结构部分 (HTML) -->
</template>

<style scoped>
/* 这里是组件的样式部分 (CSS) */
</style>

```

+ `<template>`: 定义组件的 HTML 结构。
+ `<script setup>`: 这是 Vue 3 的新特性，一种更简洁的组合式 API 写法。我们在这里编写组件的逻辑，比如定义数据和方法。
+ `<style scoped>`: 定义组件的 CSS 样式。`scoped` 属性意味着这里的样式只对当前组件生效，不会污染其他组件。

### 模板语法入门
现在，让我们清空 `App.vue` 里的内容，从零开始编写。

**1. 文本插值**

首先，我们需要数据。在 `<script setup>` 中，我们使用 `ref` 来创建一个**<font style="color:#DF2A3F;">响应式</font>**的数据。

```vue
<script setup>
import { ref } from 'vue'

const message = ref('你好，Vue 3！')
</script>

<template>
  <h1>{{ message }}</h1>
</template>

```

+ 我们从 `vue` 中导入了 `ref` 函数。
+ `const message = ref('...')` 创建了一个响应式引用。你可以把它想象成一个装着数据的“盒子”，当盒子里面的值变化时，Vue 会自动知道。
+ 在 `<template>` 中，我们使用双大括号 `{{ }}` (也叫 Mustache 语法或者大胡子语法) 来显示 `message` 的值。

现在，保存文件，看看浏览器，页面上是不是显示出了 “你好，Vue 3！”？这就是最基本的数据绑定。

**2. 属性绑定**

如果我们想把数据绑定到 **<font style="color:#DF2A3F;">HTML 元素的属性</font>**上，比如一个 `<img>` 的 `src` 属性，或者一个 `<a>` 的 `href` 属性，双大括号就不行了。这时我们需要用 `v-bind` 指令。

```vue
<script setup>
import { ref } from 'vue'

const message = ref('你好，Vue 3！')
const imageURL = ref('https://vuejs.org/images/logo.png')
</script>

<template>
  <h1>{{ message }}</h1>
  <img v-bind:src="imageURL" alt="Vue Logo">
</template>

```

`v-bind:src` 告诉 Vue：“请把这个 `<img>` 元素的 `src` 属性，和我们定义的 `imageURL` 这个响应式数据绑定在一起。”<font style="color:#DF2A3F;">（记得别忘了双引号）</font>

`v-bind` 非常常用，所以它有一个简写形式，就是一个冒号 `:`。

```vue
<template>
  <!-- 下面这行代码和 v-bind:src 的效果完全一样 -->
  <img :src="imageURL" alt="Vue Logo">
</template>

```

---

**第一部分小结**

恭喜你！你已经完成了 Vue 3 学习的第一步。我们一起回顾一下：

+ 我们理解了 Vue 作为**声明式**、**渐进式**框架，是为了解决传统 DOM 操作的复杂性而生。
+ 我们知道了为什么应该选择**性能更强**、**对 TypeScript 更友好**的 Vue 3。
+ 我们使用现代构建工具 **Vite** 快速搭建了开发环境。
+ 我们认识了 Vue 的**单文件组件**结构 (`<template>`, `<script setup>`, `<style>`)。
+ 我们掌握了最基础的两个模板语法：使用 `{{ }}` 进行**文本插值**，和使用 `v-bind` (或 `:`) 进行**属性绑定**。

现在，你已经对 Vue 3 有了一个初步的、全局的认识。在下一部分，我们将深入探索 Vue 的核心——强大的响应式系统，学习如何让数据“动”起来。
