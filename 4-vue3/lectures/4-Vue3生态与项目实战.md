你现在已经是一位合格的 Vue “组件工程师”了。

但是，一个真正的应用，不仅仅是组件的堆砌，它还需要页面间的导航、组件间复杂的数据共享，以及与外部世界的通信。

现在，让我们开始构建一个真正的应用吧！

## 路由管理 - Vue Router
### 单页面应用 
回想一下你浏览过的传统网站。

每次你点击一个链接（比如从首页到“关于我们”），浏览器都会整个页面刷新，向服务器请求一个全新的 HTML 文件。

这种体验感觉就像在“翻页”，速度慢，而且页面状态会丢失。

为了提供更流畅、更像桌面应用的体验，**单页面应用 (Single Page Application, SPA)** 诞生了。

SPA 的核心思想是：整个应用只有一个 HTML 页面 (`index.html`)。

当用户在应用内导航时，我们**不再重新加载整个页面**，而是通过 JavaScript 动态地、无刷新地切换页面上的**组件**内容。

这个负责管理“URL 变化”与“组件切换”之间对应关系的“交通警察”，就是**前端路由**。

而在 Vue 的世界里，这位“交通警察”的官方名称就是 **Vue Router**。

### 安装与配置 Vue Router
在创建项目时，Vite 会询问你是否需要添加 Vue Router。

如果当时选择了“是”，那么你的项目已经配置好了。如果没有，也可以手动安装：

```bash
npm install vue-router@4
```

一个基础的路由配置 (`src/router/index.js`) 看起来是这样的：

```javascript
// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue' // 导入你的页面组件

// 1. 定义路由规则
const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    // 路由懒加载：只有当访问这个页面时，才会加载对应的组件文件
    component: () => import('../views/AboutView.vue')
  }
]

// 2. 创建路由实例
const router = createRouter({
  history: createWebHistory(), // 使用 H5 History 模式
  routes, // 注入路由规则
})

export default router
```

最后，在 `main.js` 中“安装”这个路由插件，让整个应用都能识别它。

```javascript
// src/main.js
import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // 导入路由实例

const app = createApp(App)
app.use(router) // 使用路由
app.mount('#app')
```

### 路由导航与视图渲染
配置好了，我们如何使用它呢？

+ `<router-link>`**：导航的“链接”**在你的组件中，使用 `<router-link>` 来创建导航链接，它会被渲染成一个 `<a>` 标签。

```vue
<template>
  <nav>
    <router-link to="/">首页</router-link> |
    <router-link to="/about">关于</router-link>
  </nav>
</template>

```

+ `<router-view>`**：内容的“出口”**`<router-view>` 是一个占位符组件。它会根据当前 URL 匹配到的路由规则，来渲染对应的组件。

```vue
<!-- App.vue -->
<template>
  <!-- 导航栏是固定的 -->
  <nav>
    <router-link to="/">首页</router-link> |
    <router-link to="/about">关于</router-link>
  </nav>
  
  <!-- 路由匹配到的组件会在这里被渲染 -->
  <router-view />
</template>

```

### 动态路由与编程式导航
#### 动态路由
我们经常有这样的需求，比如 `/users/1` 显示 ID 为 1 的用户，`/users/2` 显示 ID 为 2 的用户。

我们总不能为每个用户都写一条路由规则吧？  
**还好，**动态路由允许我们在路径中使用一个“占位符”（动态段）。

```javascript
// router/index.js
{
  // :id 就是一个动态段
  path: '/users/:id',
  name: 'user-detail',
  component: () => import('../views/UserDetailView.vue')
}
```

在 `UserDetailView.vue` 组件中，我们可以通过 `useRoute` 组合式函数来获取当前路由的信息，包括路径参数。

```vue
// views/UserDetailView.vue
<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const userId = route.params.id // 获取路径中的 id
</script>

<template>
  <h1>用户详情页</h1>
  <p>正在查看用户 ID: {{ userId }}</p>
</template>

```

#### 编程式导航
除了通过 `<router-link>` 点击跳转，有时我们也需要在 JavaScript 逻辑中实现页面跳转，比如登录成功后跳转到用户中心。  
**还好， **我们可以使用 `useRouter` 组合式函数来获取路由器实例，并调用它的方法。

```vue
<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function login() {
  // ...执行登录逻辑...
  // 登录成功后，跳转到首页
  router.push('/')
}
</script>

```



## 第10章：状态管理 - Pinia
### 为什么需要状态管理？
随着应用变大，我们遇到了一个新的问题：**多个组件之间需要共享同一份数据**。

比如，用户的登录信息，很多组件（导航栏、个人中心、文章发布页）都需要知道。

我们之前学的通信方式：

+ **Props/Emit**：只适用于父子组件，对于兄弟或远亲组件，传递起来非常麻烦。
+ **Provide/Inject**：可以跨层级，但对于非祖孙关系的组件，数据来源不清晰，难以追踪。

当多个组件共享一个状态，并且都能修改它时，应用的状态会变得混乱且不可预测。



我们需要一个**全局的、唯一的、可信的数据中心**来存放这些共享状态。

任何组件都可以从中读取数据，也可以通过预定的方式来修改数据。这个“数据中心”的解决方案，就叫做**状态管理**。

在 Vue 3 的生态中，官方推荐的状态管理库是 **Pinia**。它非常轻量、简单，并且完美支持 TypeScript。

### Pinia 简介与使用


### 为什么我们需要状态管理？
想象一下我们的应用是一座繁华的城市：

+ **组件**是城市里的各个建筑：商场、学校、住宅楼。
+ **数据**是城市运转所需的核心资源：电力、水源、网络信号。

现在，城市里有一个**核心数据**——“当前天气状况”（比如：晴天，25°C）。这个数据非常重要，很多建筑都需要它：

+ **商场大屏幕 (组件A)** 需要显示天气。
+ **学校的体育课安排 (组件B)** 需要根据天气决定是否在室外。
+ **你家窗户的智能控制器 (组件C)** 需要根据天气决定是否自动关闭。

这些建筑（组件）之间可能没有任何直接的亲属关系，它们分布在城市的不同角落。我们该如何让它们都能**实时、同步**地获取到这个“天气状况”数据呢？

+ **方案一：逐层传递 (Props Drilling)**  
如果市政府（App.vue）知道了天气，它可以通过区政府 -> 街道办 -> 居委会 -> 商场，一层层地把信息传递下去。这太低效了，中间任何一个环节都不需要这个信息，却被迫当了“传话筒”。
+ **方案二：混乱的直接通信**  
让所有建筑都直接拉一根线到气象站。当建筑越来越多，这些线会变得错综复杂，如同一团乱麻，极难维护。

**【后果】**：当多个组件需要共享和修改同一份数据时，数据流会变得混乱、不可预测。我们不知道数据是在哪里被修改的，也不知道修改会影响到谁。应用的状态就像一匹脱缰的野马，完全失控。

为了解决这个“城市资源管理”的难题，我们需要建立一个**中央数据管理中心**。这个中心负责：

1. **统一存储**所有公共资源（全局状态）。
2. 提供**唯一的、标准化的**方式来读取资源。
3. 提供**受控的、可追踪的**方式来更新资源。

这个“中央数据管理中心”的解决方案，就是**状态管理**。而在 Vue 3 的世界里，这位最出色、最受官方推荐的“城市经理”，就是 **Pinia**。

### 什么是 Pinia？
> **Pinia 是 Vue 的官方状态管理库，它允许你跨组件/页面共享状态。**
>

你可以把它想象成应用的“中央仓库”或“唯一可信数据源”。它的设计哲学是：**简单、直观、对 TypeScript 友好、符合 Vue 3 的心智模型**。

相比它的前辈 Vuex，Pinia 做了很多简化和改进：

+ **没有 Mutations**：你可以直接在 Actions 中修改 State，代码更简洁。
+ **天生模块化**：你创建的每一个 Store 都是一个独立的模块，无需手动注册。
+ **更棒的 TypeScript 支持**：无需复杂的类型体操，就能获得完美的自动补全。
+ **极致轻量**：体积非常小，对应用性能影响微乎其微。

### Pinia 的三大核心概念
让我们通过创建一个管理用户信息的 `userStore` 来深入理解 Pinia 的核心。

首先，在 `src/stores` 目录下创建一个 `user.js` 文件。

```javascript
// src/stores/user.js
import { defineStore } from 'pinia'

// 使用 defineStore 创建一个 store
// 第一个参数是 store 的唯一 ID，Pinia 用它来连接 Devtools
export const useUserStore = defineStore('user', {
  // ... store 的配置
})
```

`defineStore` 的第二个参数是一个对象，里面包含了 Store 的三大核心：`State`、`Getters` 和 `Actions`。

#### State：仓库的“库存”
**State** 是 Store 的核心，是仓库的库存，它负责存放你的数据。

它必须是一个**返回对象的函数**，这和组件中的 `data` 函数一样，是为了防止在服务端渲染时多实例共享状态。

```javascript
// src/stores/user.js
// ...
export const useUserStore = defineStore('user', {
  /**
   * State: 存放核心数据的地方。
   * 就像仓库里最原始的货物。
   */
  state: () => ({
    isLoggedIn: false,
    username: 'Guest',
    id: null,
    roles: []
  }),
  // ...
})
```

这里的 `isLoggedIn`, `username` 等就是我们要在整个应用中共享的状态。

#### Getters：仓库的“加工车间”
**Getters** 相当于 Store 的计算属性 (`computed`)。它们可以根据已有的 `state` 派生出新的值。

**【前因】**：比如，我们想根据用户的 `roles` 数组判断他是否是管理员。我们当然可以在每个用到这个逻辑的组件里都写一遍 `userStore.roles.includes('admin')`。但这会导致逻辑重复，且不易维护。

**【后果】**：我们可以把这个逻辑封装成一个 Getter。

```javascript
// src/stores/user.js
// ...
export const useUserStore = defineStore('user', {
  state: () => ({
    isLoggedIn: false,
    username: 'Guest',
    id: null,
    roles: ['editor']
  }),

  /**
   * Getters: 从 state 中派生出的新状态。
   * 就像对货物进行加工，得到增值产品。
   * 它们会被缓存，只有当依赖的 state 变化时才会重新计算。
   */
  getters: {
    // Getter 接收 state 作为第一个参数
    welcomeMessage: (state) => `欢迎回来, ${state.username}!`,
    
    // Getter 也可以使用 this 访问其他 getter
    isAdmin: (state) => {
      return state.roles.includes('admin')
    }
  }
  // ...
})
```

**Getters 的巨大优势**：

+ **可缓存**：和 `computed` 一样，只要它依赖的 `state` 没有变化，多次访问 Getter 都会立即返回缓存的结果，而不会重新计算，性能极佳。
+ **逻辑复用**：将派生逻辑集中管理，所有组件都能复用。

#### Actions：仓库的“管理员”
**Actions** 相当于 Store 的方法 (`methods`)。它们是**唯一推荐用来修改 State 的地方**。

**【前因】**：用户的登录是一个复杂的操作。它可能需要调用 API，成功后修改多个 `state`（`isLoggedIn`, `username`, `id` 等）。

**【后果】**：我们将这些业务逻辑封装在 Actions 中。Actions 可以是**异步**的，你可以在里面自由地执行 API 请求等操作。

```javascript
// src/stores/user.js
import { defineStore } from 'pinia'
import { loginApi } from '@/api/auth' // 假设我们有一个封装好的 API 请求函数

export const useUserStore = defineStore('user', {
  state: () => ({ /* ... */ }),
  getters: { /* ... */ },

  /**
   * Actions: 定义业务逻辑和修改 state 的方法。
   * 就像仓库的管理员，负责货物的出入库登记。
   * Actions 可以是异步的 (async/await)。
   */
  actions: {
    // 登录 Action
    async login(account, password) {
      try {
        const response = await loginApi(account, password) // 1. 调用 API
        
        // 2. 使用 this 来修改 state
        this.isLoggedIn = true
        this.username = response.data.username
        this.id = response.data.id
        this.roles = response.data.roles
        
        return true // 表示登录成功
      } catch (error) {
        console.error('登录失败', error)
        return false // 表示登录失败
      }
    },

    // 登出 Action
    logout() {
      // 重置 state 到初始状态
      this.$reset() // Pinia 内置的方便方法
      // 或者手动重置
      // this.isLoggedIn = false
      // this.username = 'Guest'
      // ...
    }
  }
})
```

**Actions 的核心职责**：

+ **封装业务逻辑**：无论是复杂的计算还是异步 API 调用，都应放在 Actions 中。
+ **修改 State**：通过 `this.propertyName = ...` 来安全地修改状态。这使得状态的变化是可被追踪的（在 Vue Devtools 中）。

### 在组件中使用 Store
我们已经建好了“中央仓库”，现在看看各个“建筑”（组件）如何使用它。

```vue
<!-- src/components/UserProfile.vue -->
<script setup>
import { useUserStore } from '@/stores/user'
import { storeToRefs } from 'pinia'

// 1. 获取 store 实例，这是一个响应式对象
const userStore = useUserStore()

// 2. 【错误的方式】直接解构会丢失响应性！
// const { username, isAdmin } = userStore 
// 这样做得到的 username 和 isAdmin 只是普通的字符串和布尔值，
// 当 store 中的状态变化时，它们不会更新。

// 3. 【正确的方式】使用 `storeToRefs`
// storeToRefs 会为 store 中的每个 state 和 getter 属性创建一个 ref，
// 从而保持其响应性。
const { username, isLoggedIn, isAdmin, welcomeMessage } = storeToRefs(userStore)

// Actions 不需要 storeToRefs，因为它们是函数，直接从 store 实例上调用即可
function handleLogout() {
  userStore.logout()
  // 可以在这里执行其他操作，比如跳转到登录页
}
</script>
<template>
  <div v-if="isLoggedIn">
    <p>{{ welcomeMessage }}</p>
    <p v-if="isAdmin">身份：管理员</p>
    <button @click="handleLogout">退出登录</button>
  </div>
  <div v-else>
    <p>您尚未登录</p>
    <button>去登录</button>
  </div>
</template>

```

**关键点总结**：

1. 在组件中调用 `useUserStore()` 获取 store 实例。
2. 如果要从 store 中解构 `state` 或 `getters` 并在模板中使用，**必须使用 **`storeToRefs` 来包裹 store 实例，否则会失去响应性。
3. `actions` 是方法，直接通过 `store.actionName()` 调用即可。

---

**第十章小结**

我们深入探索了 Pinia 这位强大的“城市经理”。现在，你应该深刻理解了：

+ **为什么需要状态管理**：为了解决复杂应用中跨组件状态共享的混乱问题。
+ **Pinia 的三大支柱**：
    - **State**：定义最核心、最原始的数据。
    - **Getters**：基于 State 派生出可缓存的计算值。
    - **Actions**：执行业务逻辑、异步操作并修改 State 的唯一入口。
+ **如何在组件中使用**：通过 `useStore()` 获取实例，并通过 `storeToRefs` 安全地访问状态。

Pinia 为我们提供了一个清晰、健壮、可预测的模式来管理应用的全局状态。掌握了它，你就拥有了驾驭任何复杂 Vue 应用的核心能力。在接下来的实战中，我们将把它和我们亲手搭建的后端 API 结合起来，感受其真正的威力。

## 与后端交互


到目前为止，我们应用里的所有数据都是在前端写死的。而真实的应用，数据几乎都来自于服务器。

我们需要一种方式让前端应用能够向后端服务器请求数据，这个过程就是“前后端交互”。前端（客户端）发送请求，后端（服务器）响应数据。

****

为了让这个过程不那么抽象，我们不使用网上的公共 API，而是亲手搭建一个属于我们自己的、为博客项目量身定制的迷你后端服务。

我们将使用目前最容易上手的 Node.js 框架——**Express**。

### 快速搭建一个 Express 后端服务
别担心，这部分内容不要求你成为后端专家，只需要跟着步骤，理解其核心作用即可。

#### 准备工作
+ 在你的项目根目录（例如 `my-blog-project`）下，创建一个新的文件夹，命名为 `backend`。
+ 打开终端，进入这个 `backend` 文件夹：`cd backend`
+ 初始化一个新的 Node.js 项目：`npm init -y`
+ 安装 `express` 和 `cors`。`express` 是我们的主角，`cors` 是一个帮助我们解决“跨域”问题的中间件（因为我们的前端跑在 `localhost:5173`，后端跑在 `localhost:3000`，端口不同，浏览器会阻止它们通信，`cors` 就是通行证）。

```bash
npm install express cors
```

#### 编写服务器代码
```javascript
// backend/server.js

const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;

// 使用 cors 中间件，允许所有跨域请求
app.use(cors());

// --- 我们的模拟数据库 ---
const posts = [
  { id: 1, title: 'Vue 3 学习心得', content: 'Vue 3 的 Composition API 真是太棒了！' },
  { id: 2, title: 'Pinia 状态管理', content: 'Pinia 比 Vuex 更简洁，类型支持也更好。' },
  { id: 3, title: '初探 Express', content: '用 Express 搭建一个简单的 API 服务器非常快捷。' }
];

// --- 定义我们的 API 路由 ---

// 1. 获取所有文章列表的 API
// 访问 GET http://localhost:3000/api/posts
app.get('/api/posts', (req, res) => {
  // 为了模拟真实网络延迟，我们延迟 500 毫秒返回
  setTimeout(() => {
    res.json(posts.map(p => ({ id: p.id, title: p.title })));
  }, 500);
});

// 2. 根据 ID 获取单篇文章详情的 API
// 访问 GET http://localhost:3000/api/posts/1
app.get('/api/posts/:id', (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find(p => p.id === postId);

  setTimeout(() => {
    if (post) {
      res.json(post);
    } else {
      res.status(404).json({ message: '文章未找到' });
    }
  }, 500);
});

// --- 启动服务器 ---
app.listen(port, () => {
  console.log(`后端服务已启动，正在监听 http://localhost:${port}`);
});
```

    - 在 `backend` 文件夹中，新建一个文件 `server.js`。
    - 将以下代码复制进去：

#### 启动后端服务
    - 在**专门用于后端的终端窗口**中（确保当前目录是 `backend`），运行以下命令：

```bash
node server.js
```

    - 如果你看到 “后端服务已启动...” 的提示，恭喜你，你的迷你后端已经成功运行了！你可以尝试在浏览器中访问 `http://localhost:3000/api/posts`，看看是否能看到 JSON 数据。

### 在 Vue (Pinia) 中请求数据
好了，我们的迷你后端已经运行起来了。

现在，回到我们的 Vue 应用，看看如何在 Pinia 中请求这些数据。

我们将使用强大的 HTTP客户端 **Axios**。

#### 安装 Axios
+ 在**前端项目**的终端中（确保目录是你的 Vue 项目根目录，而不是 `backend`），运行：

```bash
npm install axios
```

#### 在 Pinia Action 中封装 API 请求
```javascript
// src/stores/post.js
import { defineStore } from 'pinia'
import axios from 'axios'

// 定义后端的根 URL
const API_URL = 'http://localhost:3000/api'

export const usePostStore = defineStore('post', {
  state: () => ({
    posts: [],          // 存放文章列表
    currentPost: null,  // 存放当前查看的文章详情
    loading: false,     // 用于显示加载状态
  }),
  actions: {
    // 获取所有文章
    async fetchAllPosts() {
      this.loading = true
      try {
        const response = await axios.get(`${API_URL}/posts`)
        this.posts = response.data
      } catch (error) {
        console.error('获取文章列表失败:', error)
      } finally {
        this.loading = false
      }
    },
    // 根据 ID 获取单篇文章
    async fetchPostById(id) {
      this.loading = true
      this.currentPost = null // 请求前先清空
      try {
        const response = await axios.get(`${API_URL}/posts/${id}`)
        this.currentPost = response.data
      } catch (error) {
        console.error(`获取文章 (ID: ${id}) 失败:`, error)
      } finally {
        this.loading = false
      }
    }
  }
})
```

+ 修改我们的 `stores/post.js` (如果还没有就创建一个)。

现在，我们的 Pinia store 已经具备了和后端通信的能力！



## 项目实战 
欢迎来到我们课程的最终章！

现在，我们将把之前学到的所有知识——组件、路由、状态管理、后端交互——像拼图一样组合起来，从零开始，构建一个完整的前后端分离的博客应用。

请务必亲手敲下每一行代码，理解其背后的逻辑。

### 项目目标与技术栈
+ **目标**：创建一个可以展示文章列表和文章详情的迷你博客。
+ **功能清单**：
    1. **首页 (文章列表页)**：从我们自己搭建的后端获取数据，展示所有文章的标题。
    2. **详情页**：点击首页的文章标题，可以跳转到对应的详情页，展示文章的完整内容。
    3. **路由**：使用 Vue Router 管理页面间的跳转。
    4. **状态管理**：使用 Pinia 统一管理从后端获取的文章数据。
    5. **用户体验**：在数据加载时，给用户一个清晰的“加载中”提示。
+ **技术栈**：
    - **前端**：Vue 3 (Composition API) + Vite + Vue Router + Pinia + Axios
    - **后端**：Node.js + Express

---

### 环境搭建与项目初始化
一个专业的项目，前后端代码应该分离在不同的目录中，便于管理。

#### 创建总项目文件夹  
在你的电脑上找一个合适的位置，创建一个总文件夹，我们叫它 `vue-blog-project`。
#### 分离前后端目录  
进入 `vue-blog-project` 文件夹，在里面创建两个子文件夹：
你的目录结构现在应该是：

```plain
vue-blog-project/
├── frontend/
└── backend/
```

+ `frontend`：用于存放我们的 Vue 前端应用。
+ `backend`：用于存放我们的 Node.js 后端服务。

#### 初始化后端项目
+ 打开你的终端（命令行工具），进入 `backend` 目录：

```bash
cd path/to/your/vue-blog-project/backend
```

+ 执行 `npm init -y` 来快速生成一个 `package.json` 文件。
+ 安装 `express` 和 `cors`：

```bash
npm install express cors
```

#### 初始化前端项目
+ **新开一个终端窗口** (非常重要！保留之前的后端终端，我们之后需要同时运行两个服务)。
+ 进入 `frontend` 目录：

```bash
cd path/to/your/vue-blog-project/frontend
```

+ 使用 Vite 创建 Vue 项目：

```bash
npm create vue@latest
```

+ 在接下来的交互式提问中，请务必这样选择：
    - `Project name`: `.` (表示在当前 `frontend` 文件夹下创建)
    - `Add TypeScript?`: `No` (为了保持简单)
    - `Add JSX Support?`: `No`
    - `Add Vue Router for Single Page Application development?`: `Yes`
    - `Add Pinia for state management?`: `Yes`
    - `Add Vitest for Unit Testing?`: `No`
    - `Add an End-to-End Testing Solution?`: `No`
    - `Add ESLint for code quality?`: `Yes`
    - `Add Prettier for code formatting?`: `Yes`
+ Vite 会提示你运行以下命令，照做即可：

```bash
npm install
npm install axios  # 我们还需要安装 axios 用于 HTTP 请求
npm run lint       # (可选) 检查一下代码格式
```

至此，我们的“地基”已经打好了。

我们拥有了两个独立的、准备就绪的项目环境。



### 搭建并启动后端 API 服务
在开始写前端页面之前，先把数据 API准备好。

#### 编写服务器代码
```javascript
// backend/server.js
const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());

const posts = [
  { id: 1, title: 'Vue 3 学习心得', content: 'Vue 3 的 Composition API 真是太棒了！它让逻辑组织变得前所未有的清晰。' },
  { id: 2, title: 'Pinia 状态管理初体验', content: 'Pinia 相比 Vuex 更加轻量和直观，没有了 mutations，actions 可以直接修改 state，非常方便。' },
  { id: 3, title: '初探 Express 框架', content: '用 Express 搭建一个简单的 API 服务器非常快捷，几行代码就能搞定一个路由。' }
];

app.get('/api/posts', (req, res) => {
  setTimeout(() => {
    res.json(posts.map(p => ({ id: p.id, title: p.title })));
  }, 500);
});

app.get('/api/posts/:id', (req, res) => {
  const postId = parseInt(req.params.id);
  const post = posts.find(p => p.id === postId);
  setTimeout(() => {
    if (post) {
      res.json(post);
    } else {
      res.status(404).json({ message: '文章未找到' });
    }
  }, 500);
});

app.listen(port, () => {
  console.log(`✅ 后端服务已启动，正在监听 http://localhost:${port}`);
});
```

+ 在 `backend` 文件夹中，创建一个新文件 `server.js`。
+ 将 3.1.2 中我们准备好的代码完整地复制进去：

#### 启动后端服务
+ 在**专门用于后端的那个终端窗口**中（确保当前目录是 `backend`），运行：

```bash
node server.js
```

+ 你应该会看到绿色的成功提示：`✅ 后端服务已启动，正在监听 http://localhost:3000`
+ **验证**：打开浏览器，访问 `http://localhost:3000/api/posts`。

如果能看到一个包含三篇文章标题的 JSON 数组，说明我们的后端 API 已经成功运行！

**在进行下一步之前，请务必保持这个终端窗口的运行状态。**

### 配置前端核心（路由与状态管理）
现在，回到前端的世界。

#### 配置路由 
`frontend/src/router/index.js`

```javascript
// frontend/src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import PostListView from '../views/PostListView.vue' // 直接导入列表页

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'PostList',
      component: PostListView // 首页，显示文章列表
    },
    {
      path: '/posts/:id', // :id 是一个动态参数
      name: 'PostDetail',
      // 路由懒加载：只有当用户访问这个页面时，才会加载对应的组件文件，优化首屏加载速度
      component: () => import('../views/PostDetailView.vue')
    }
  ]
})

export default router
```

+ Vite 已经为我们生成了基础的路由文件。我们需要修改它来匹配我们的博客需求。
+ **逻辑解读**：我们定义了两条路。一条是根路径 `/`，它会显示 `PostListView` 组件。  
                另一条是 `/posts/:id`，比如 `/posts/1` 或 `/posts/2`，它会显示 `PostDetailView` 组件。

#### 创建 Pinia Store 
`frontend/src/stores/post.js`

```javascript
// frontend/src/stores/post.js
import { defineStore } from 'pinia'
import axios from 'axios'

const API_URL = 'http://localhost:3000/api'

export const usePostStore = defineStore('post', {
  state: () => ({
    posts: [],
    currentPost: null,
    loading: false,
    error: null
  }),
  actions: {
    async fetchAllPosts() {
      this.loading = true
      this.error = null
      try {
        const response = await axios.get(`${API_URL}/posts`)
        this.posts = response.data
      } catch (err) {
        this.error = '获取文章列表失败'
        console.error(err)
      } finally {
        this.loading = false
      }
    },
    async fetchPostById(id) {
      this.loading = true
      this.error = null
      this.currentPost = null
      try {
        const response = await axios.get(`${API_URL}/posts/${id}`)
        this.currentPost = response.data
      } catch (err) {
        this.error = '获取文章详情失败'
        console.error(err)
      } finally {
        this.loading = false
      }
    }
  }
})
```

+ 在 `frontend/src/stores` 目录下，新建一个 `post.js` 文件。这里将是我们应用的数据中心。
+ **逻辑解读**：我们定义了所有需要共享的状态（文章列表、当前文章、加载状态等），并创建了两个 `actions` 方法，  
                 它们分别负责调用我们刚刚搭建好的后端 API 来获取数据。



### 构建 UI 页面组件
现在，万事俱备，只欠东风。我们来创建用户能看到的页面。

#### 清理并修改主布局 
`frontend/src/App.vue`

```vue
<script setup>
import { RouterView } from 'vue-router'
</script>
<template>
  <header>
    <h1>我的 Vue 博客</h1>
  </header>
  <main>
    <RouterView />
  </main>
</template>
<style scoped>
header {
  background-color: #f2f2f2;
  padding: 20px;
  text-align: center;
}
main {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}
</style>

```

    - `App.vue` 是我们应用的“外壳”。我们把它清理干净，只留下一个标题和路由出口 `<router-view>`。

#### 创建文章列表页 
`frontend/src/views/PostListView.vue`

```vue
<script setup>
import { onMounted } from 'vue'
import { usePostStore } from '@/stores/post'
import { storeToRefs } from 'pinia'
import { RouterLink } from 'vue-router'

// 1. 获取 store 实例
const postStore = usePostStore()

// 2. 从 store 中解构 state 和 getters
// 使用 storeToRefs 是为了确保解构出来的数据保持响应性
const { posts, loading, error } = storeToRefs(postStore)

// 3. 在组件挂载后，调用 action 来获取数据
onMounted(() => {
  postStore.fetchAllPosts()
})
</script>
<template>
  <div class="post-list">
    <h2>文章列表</h2>
    <div v-if="loading" class="loading">正在加载中...</div>
    <div v-if="error" class="error">{{ error }}</div>
    <ul v-if="posts.length > 0">
      <li v-for="post in posts" :key="post.id">
        <RouterLink :to="`/posts/${post.id}`">{{ post.title }}</RouterLink>
      </li>
    </ul>
  </div>
</template>
<style scoped>
.loading, .error {
  color: #888;
}
ul {
  list-style: none;
  padding: 0;
}
li {
  margin-bottom: 10px;
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
}
a {
  text-decoration: none;
  color: #42b983;
  font-size: 1.2em;
}
a:hover {
  text-decoration: underline;
}
</style>

```

+ 在 `frontend/src/views` 目录下，新建 `PostListView.vue` 文件。

#### 创建文章详情页 
`frontend/src/views/PostDetailView.vue`

```vue
<script setup>
import { onMounted } from 'vue'
import { usePostStore } from '@/stores/post'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { RouterLink } from 'vue-router'

const route = useRoute() // 获取当前路由信息
const postStore = usePostStore()
const { currentPost, loading, error } = storeToRefs(postStore)

// 从路由参数中获取文章 ID
const postId = route.params.id

onMounted(() => {
  postStore.fetchPostById(postId)
})
</script>
<template>
  <div class="post-detail">
    <div v-if="loading" class="loading">正在加载中...</div>
    <div v-if="error" class="error">{{ error }}</div>
    <article v-if="currentPost">
      <h1>{{ currentPost.title }}</h1>
      <p>{{ currentPost.content }}</p>
    </article>
    <RouterLink to="/">← 返回列表</RouterLink>
  </div>
</template>
<style scoped>
.post-detail {
  line-height: 1.6;
}
h1 {
  margin-bottom: 20px;
}
p {
  margin-bottom: 20px;
}
</style>

```

+ 在 `frontend/src/views` 目录下，新建 `PostDetailView.vue` 文件。



### 启动
我们已经完成了所有的编码工作！现在是收获的时刻。

#### 确认服务状态
+ 确保你的**后端终端**仍在运行 `node server.js`。
+ 确保你的**前端终端**位于 `frontend` 目录下。

#### 启动前端开发服务器
+ 在前端终端中，运行：

```bash
npm run dev
```

+ 终端会显示一个本地地址，通常是 `http://localhost:5173/`。

#### 访问应用
+ 在浏览器中打开 `http://localhost:5173/`。
+ **你应该能看到**：
    1. 页面首先显示“正在加载中...”（这是因为我们模拟了500毫秒的延迟）。
    2. 加载结束后，文章列表出现，标题都是可以点击的链接。
    3. 点击任何一个标题，页面会平滑地跳转到详情页，同样会先显示加载状态，然后展示文章的完整内容。
    4. 点击“← 返回列表”，又会回到首页。

**恭喜你！你已经成功地从零开始，构建并运行了一个完整的前后端分离的 Vue 3 应用！**



##  总结与展望
在这个实战项目中，我们把所有理论知识串联成了一条清晰的实践线：

+ **Express** 负责提供数据 API。
+ **Vue Router** 负责根据 URL 切换页面组件。
+ **Pinia** 作为全局数据中心，通过 **Axios** 向后端请求数据并存储。
+ **Vue 组件** (`PostListView`, `PostDetailView`) 负责从 Pinia 获取数据，并将其渲染成用户看到的界面。

这，就是现代 Web 应用开发的核心流程。

### 
