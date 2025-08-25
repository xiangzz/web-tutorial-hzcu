在前面的章节里，我们已经学会了如何在一个文件（`App.vue`）里，通过响应式数据和指令来构建一个动态的界面。这对于小型应用来说已经足够了。



****但请想象一下，如果我们要构建一个复杂的应用，比如一个完整的电商网站。首页有轮播图、商品列表、推荐区；商品详情页有图片放大镜、规格选择、用户评论…… 如果我们把所有这些功能的 HTML、JavaScript 和 CSS 都写在同一个文件里，这个文件会变成一个数千行的“怪兽”。那将是一场灾难：

+ **难以阅读和理解**：没人能快速找到自己想修改的代码。
+ **难以维护**：修改一处，可能会意外地影响到另一处不相关的功能。
+ **无法复用**：首页的商品卡片和搜索页的商品卡片样式几乎一样，难道我们要复制粘贴代码吗？如果需要修改卡片样式，岂不是要改好几个地方？

****为了解决这个“怪兽文件”的问题，现代前端开发的核心思想应运而生——**组件化开发 (Component-Based Development)**。



这个思想很简单，却无比强大：**像搭积木一样构建你的应用**。我们将复杂的界面拆分成一个个独立的、可复用的“积木块”，每一块积木就是一个**组件**。

每个组件都有自己独立的结构 (`<template>`)、逻辑 (`<script>`) 和样式 (`<style>`)。

然后，我们把这些小组件组合成更大的组件，最终拼装出完整的页面。

## 组件基础
### 什么是组件化开发？
组件化就是把一个大的 UI 界面，按照功能或结构，拆分成更小、更易于管理的部分。

![](https://vuejs.org/assets/components.db8b32c1.png)![](https://cdn.nlark.com/yuque/0/2025/png/26735479/1755779583495-0c32b431-9b20-4f17-9a49-8d177a7c70c1.png)  


上图就是一个典型的组件树。

`App` 是根组件，它包含了 `Header`、`Main` 和 `Aside` 三个子组件。而 `Main` 组件又可能包含若干个 `Article` 组件。



这样做的好处是显而易见的：

+ **高内聚，低耦合**：每个组件只关心自己的事，内部逻辑高度集中，而组件之间的依赖关系则尽可能减少。
+ **可复用**：一个精心设计的 `Button` 或 `Card` 组件可以在项目的任何地方被复用。
+ **可维护**：当一个功能需要修改时，我们只需要找到对应的组件进行修改，而不用担心会影响到其他部分。

### 创建与注册组件
让我们来创建一个可复用的按钮组件。

1. 在 `src/components` 目录下，新建一个文件 `MyButton.vue`。

```vue
<!-- src/components/MyButton.vue -->
<script setup>
// 暂时不需要逻辑
</script>

<template>
  <button class="my-button">
    这是一个通用按钮
  </button>
</template>

<style scoped>
  .my-button {
    background-color: #42b983;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    cursor: pointer;
  }
  .my-button:hover {
    background-color: #33a06f;
  }
</style>

```

2. 在 `App.vue` 中使用它。

```vue
<!-- src/App.vue -->
<script setup>
  // 1. 导入你的组件
  import MyButton from './components/MyButton.vue'
</script>

<template>
  <h1>欢迎来到我的应用</h1>
  <p>请点击下方的按钮：</p>
  <!-- 2. 像 HTML 标签一样使用它 -->
  <MyButton />
  <MyButton />
</template>

```

看，我们轻松地复用了两次 `MyButton` 组件。这就是组件化的第一步！

### Props：父组件向子组件传递数据
我们刚刚创建的按钮是写死的，文字永远是“这是一个通用按钮”。

如果我们希望在不同的地方使用这个按钮时，能显示不同的文字，比如一个叫“确认”，一个叫“取消”，该怎么办？



因此，组件需要一种方式来接收外部传来的数据。这个机制就是 **Props** (属性)。

Props 就像是给组件的“参数”，父组件通过 Props 将数据传递给子组件。



1. **子组件 (**`MyButton.vue`**) 声明接收 Props**我们使用 `defineProps` 来声明组件期望接收哪些 props。

```vue
<!-- src/components/MyButton.vue -->
<script setup>
  // 使用 defineProps 宏来声明 props
  // 'text' 是 prop 的名字
  const props = defineProps(['text'])
</script>

<template>
  <button class="my-button">
    <!-- 使用 prop 的值 -->
    {{ props.text }}
  </button>
</template>

<!-- style 部分不变 -->
```

2. **父组件 (**`App.vue`**) 传递 Props**我们像给 HTML 标签添加属性一样，把数据传递给子组件。

```vue
<!-- src/App.vue -->
<script setup>
import MyButton from './components/MyButton.vue'
</script>
<template>
  <h1>请做出选择</h1>
  <!-- 通过 text 属性传递字符串 -->
  <MyButton text="确认" />
  <MyButton text="取消" />
</template>

```

现在，页面上就会显示两个内容不同的按钮了！Props 是组件通信最基本、最重要的方式。



**Props 进阶：传递函数 (回调)**

**【思考】**：既然 Props 可以传递数据，那它可以传递一个函数吗？当然可以！这为我们提供了另一种通信的思路：父组件不仅可以告诉子组件“显示什么”，还可以告诉它“做什么”。让我们来改造一下按钮，让父组件直接定义点击按钮后执行的行为。



1. **子组件 (**`MyButton.vue`**) 声明接收一个函数 Prop**

```vue
<!-- src/components/MyButton.vue -->
<script setup>
// 我们声明接收 text 和一个名为 onClick 的函数
const props = defineProps({
  text: String,
  onClick: Function // 明确指定 onClick 的类型是函数
})
</script>
<template>
  <!-- 当原生的 click 事件触发时，直接调用父组件传来的 onClick 函数 -->
  <button @click="props.onClick" class="my-button">
    {{ props.text }}
  </button>
</template>

```

**逻辑要点**：子组件现在变得非常“听话”，它自己没有任何逻辑，只是一个纯粹的 UI 元素。当它被点击时，它就执行父组件通过 `onClick` prop “命令”它去执行的那个函数。

2. **父组件 (**`App.vue`**) 传递函数作为 Prop**

```vue
<!-- src/App.vue -->
<script setup>
import MyButton from './components/MyButton.vue'

function handleConfirm() {
  alert('处理确认逻辑！')
}

function handleCancel() {
  alert('处理取消逻辑！')
}
</script>
<template>
  <h1>请做出选择</h1>
  <!-- 使用 v-bind (:) 来传递一个函数 -->
  <MyButton text="确认" :onClick="handleConfirm" />
  <MyButton text="取消" :onClick="handleCancel" />
</template>

```

现在，点击“确认”按钮会执行 `handleConfirm` 函数，点击“取消”按钮会执行 `handleCancel` 函数。这个模式完全可行！

### Events (`$emit`)：子组件向父组件通信
Props 解决了数据从上到下（父到子）的流动。但如果子组件内部发生了某件事（比如用户点击了按钮），它该如何通知父组件呢？

子组件不应该自己决定点击后要干什么，因为它是一个通用的“积木”，它只负责“被点击”这件事。具体的业务逻辑应该由父组件来决定。

****

Vue 的事件机制 (`$emit`) 解决了这个问题。

子组件可以“触发”（emit）一个自定义事件，而父组件可以像监听原生 DOM 事件（如 `@click`）一样，来监听这个自定义事件。



1. **子组件 (**`SearchInput.vue`**) 触发事件并传递数据。**我们使用 `defineEmits` 声明组件会触发哪些事件，然后在适当的时候调用 `emit` 函数。

<font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">这个组件内部有一个输入框和一个按钮。当用户点击按钮时，它会把输入框里</font>**<font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">当前的值</font>**<font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">通过一个 </font><font style="color:rgb(26, 28, 30);">search</font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);"> 事件发送出去。</font>

**<font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">逻辑要点</font>**<font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">：</font>

+ <font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">emit</font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);"> </font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">函数的第一个参数是</font>**<font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">事件名称</font>**<font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);"> </font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">(</font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">'search'</font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">)。</font>
+ <font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">从第二个参数开始，都是要传递给父组件的</font>**<font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">数据</font>**<font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">。这里我们传递了 </font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">query.value</font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">，也就是用户输入的搜索词。你可以传递多个参数，例如 </font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">emit('someEvent', data1, data2, ...)</font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">。</font>

```vue
<!-- src/components/SearchInput.vue -->
<script setup>
import { ref } from 'vue'

// 1. 声明组件会触发一个名为 'search' 的事件
const emit = defineEmits(['search'])

// 2. 用一个 ref 来追踪输入框的值
const query = ref('')

function onSearchClick() {
  // 3. 当按钮被点击时，触发 'search' 事件
  //    并将 query.value 作为“有效载荷”(payload) 传递出去
  emit('search', query.value)
}
</script>

<template>
  <div>
    <input v-model="query" placeholder="请输入搜索内容..." />
    <button @click="onSearchClick">搜索</button>
  </div>
</template>
```

2. **父组件 (**`App.vue`**) 监听事件并接受数据。**父组件使用 `v-on` (或 `@`) 来监听子组件触发的事件。

**<font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">逻辑要点</font>**<font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">：</font>

+ <font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">在父组件中定义了 </font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">performSearch</font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);"> 方法。注意，这个方法可以接收一个参数 </font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">queryFromChild</font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">。</font>
+ <font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">当</font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);"> </font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">SearchInput</font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);"> </font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">组件内部执行</font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);"> </font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">emit('search', '用户输入的内容')</font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);"> </font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">时，Vue 会自动调用父组件的</font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);"> </font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">performSearch</font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);"> </font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">方法，并将</font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);"> </font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">'用户输入的内容'</font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);"> </font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">这个值作为第一个参数传递给它。</font>
+ <font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">这样，父组件就成功地获取到了来自子组件的数据，并可以根据这个数据执行后续操作（比如更新自己的状态、发送 API 请求等）。</font>

```vue
<!-- src/App.vue -->
<script setup>
import { ref } from 'vue'
import SearchInput from './components/SearchInput.vue'

const searchTerm = ref('')

// 1. 定义一个方法来处理子组件的 search 事件
//    这个方法的第一个参数，就是子组件 emit 过来的数据
function performSearch(queryFromChild) {
  alert(`父组件收到了搜索词：${queryFromChild}`)
  searchTerm.value = queryFromChild
}
</script>

<template>
  <h1>我的应用</h1>
  
  <!-- 2. 监听子组件的 @search 事件，并绑定处理函数 -->
  <SearchInput @search="performSearch" />

  <p v-if="searchTerm">
    你正在搜索: <strong>{{ searchTerm }}</strong>
  </p>
</template>
```

**逻辑要点**：我们建立了一个清晰的数据流：

+ **父 -> 子**：通过 **Props** 传递数据。
+ **子 -> 父**：通过 **Events** 发送通知。

这个“单向数据流”的原则让应用的状态变化变得可预测和易于追踪。

### 消息传递的设计哲学
+ **通过 Prop 传递函数**：这种方式更像是**命令式**的。父组件明确地告诉子组件：“当你被点击时，**必须**执行我给你的这个函数”。这在父子关系非常紧密、子组件就是为父组件量身定做的情况下是没问题的。但这也造成了**更强的耦合**。子组件的行为被父组件的实现细节（`handleConfirm` 函数）所绑定。



+ **通过 **`$emit`** 触发事件**：这种方式更像是**声明式**和**响应式**的。子组件更加独立，它不关心谁在听，也不关心监听到之后会发生什么。它只负责在适当的时候，向外广播一个信号：“嘿，我被点击了！” (`emit('click')`)。至于这个信号由谁来接收，接收后做什么，完全由父组件在使用它的时候来决定 (`@click="..."`)。



****`$emit`** 带来的好处**：

1. **解耦 (Decoupling)**：子组件变得更加通用和可复用。它可以被用在任何父组件中，父组件可以自由决定如何响应它的事件。
2. **更清晰的数据流**：Vue 提倡“**Props down, Events up**”（属性向下传递，事件向上传递）的单向数据流原则。  
                          `$emit` 正是“Events up”的官方体现。这种清晰的划分使得应用的状态变化更容易被理解和追踪。
3. **原生事件的统一性**：在父组件模板中，无论是监听原生 DOM 事件 (`@click`) 还是监听子组件的自定义事件 (`@click`)，语法完全一致，非常直观。
4. **更好的工具支持**：Vue Devtools 可以清晰地追踪到每一次 `emit` 的事件，包括事件名和载荷（payload），这对于调试非常有帮助。  


**结论**：

> 虽然**通过 Prop 传递函数**在技术上是完全可行的，但在 Vue 的世界里，**使用 **`$emit`** 进行子对父的通信是更推荐、更地道 (idiomatic) 的方式**。
>
> 它能让你的组件耦合度更低，职责更清晰，也更符合 Vue 的整体设计理念。
>

## 组件进阶
掌握了 Props 和 Events，你就掌握了 80% 的组件通信场景。接下来我们学习一些更高级的模式，让组件变得更灵活。

### 插槽 (Slots)：灵活分发内容
**【挑战】**：Props 只能传递数据。如果我们想让父组件来决定子组件**内部的 HTML 结构**呢？比如，我们有一个 `Card` 组件，它提供了一个带边框和阴影的容器，但卡片里面的内容（是图片、文字，还是一个表单）我们希望由父组件来定义。

**【对策】**：**插槽 (Slot)** 就是为此而生的。它允许你在子组件中开一个“口子”，父组件可以把任意内容“塞”进这个口子里。

1. **子组件 (**`Card.vue`**) 定义插槽**

```vue
<!-- src/components/Card.vue -->
<template>
  <div class="card">
    <!-- <slot> 标签就是那个“口子” -->
    <slot></slot>
  </div>
</template>
<style scoped>
.card {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
</style>

```

2. **父组件 (**`App.vue`**) 填充插槽**

```vue
<!-- src/App.vue -->
<script setup>
import Card from './components/Card.vue'
</script>
<template>
  <Card>
    <!-- 写在组件标签内部的内容，会自动填充到子组件的 slot 中 -->
    <h2>这是一个卡片标题</h2>
    <p>这是卡片的内容，可以是任何 HTML。</p>
    <img src="https://vuejs.org/images/logo.png" width="50">
  </Card>
</template>

```

插槽极大地提升了组件的灵活性和复用性，是构建通用 UI 库（如 Element Plus, Ant Design Vue）的基础。

### Provide / Inject：跨层级组件通信
如果组件 A 需要传递数据给它的曾曾孙组件 E，使用 Props 的话，我们需要把数据从 A -> B -> C -> D -> E 一层层地传递下去。

这个过程被称为“属性钻透 (Prop Drilling)”，非常繁琐和低效。



`provide` (提供) 和 `inject` (注入) 解决了这个问题。

祖先组件可以通过 `provide` 提供数据，无论层级多深，任何后代组件都可以通过 `inject` 来接收这个数据。



1. **祖先组件 (**`App.vue`**) 提供数据**

```vue
<!-- src/App.vue -->
<script setup>
  import { provide, ref } from 'vue'
  import GrandChild from './components/GrandChild.vue'
  
  const theme = ref('dark')
  // 提供一个名为 'theme' 的数据
  provide('theme', theme)
</script>

<template>
  <GrandChild />
</template>

```

2. **后代组件 (**`GrandChild.vue`**) 注入数据**

```vue
<!-- src/components/GrandChild.vue -->
<script setup>
  import { inject } from 'vue'
  
  // 注入名为 'theme' 的数据
  const theme = inject('theme')
</script>

<template>
  <p>从祖先那里获取的主题是: {{ theme }}</p>
</template>

```

`provide/inject` 就像一个“传送门”，打破了组件层级的限制，非常适合用于传递全局性的数据，如主题、用户信息等。



## 组合式 API (Composition API)
我们一直在使用的 `<script setup>` 语法，其实就是组合式 API 的“语法糖”。

现在，让我们来深入理解它背后的设计思想。

### 深入理解 Composition API 的设计思想
在 Vue 2 中，我们使用“选项式 API (Options API)”。代码是按照 `data`, `methods`, `computed` 等选项来组织的。

当组件变大时，一个单一的功能（比如用户搜索）的逻辑，它的数据在 `data` 里，方法在 `methods` 里，计算属性在 `computed` 里，代码被分割得支离破碎。



**组合式 API (Composition API)** 允许我们**根据逻辑功能来组织代码**。

所有与“用户搜索”相关的响应式数据 (`ref`, `reactive`)、方法和侦听器 (`watch`) 都可以放在一起，形成一个高内聚的逻辑块。这使得代码更易于阅读和维护。

### 生命周期钩子函数
组件从被创建、挂载到页面上，再到更新和最终被销毁，会经历一系列的生命周期阶段。

Vue 允许我们在这些特定的阶段执行代码，这些函数被称为**生命周期钩子**。

在 `<script setup>` 中，钩子函数都是 `onXxx` 的形式。最常用的一个是：

+ `onMounted`：在组件被挂载到 DOM 之后调用。这是执行初始化操作（如从服务器获取数据）的理想位置。

```vue
<script setup>
  import { ref, onMounted } from 'vue'
  
  const data = ref(null)
  
  onMounted(async () => {
    console.log('组件已经挂载到页面上了！')
    const response = await fetch('https://api.example.com/data')
    data.value = await response.json()
  })
</script>

```

### 逻辑复用：封装自己的 `Composables`
这是组合式 API 最强大的能力！我们可以将一段可复用的、包含响应式状态的逻辑，提取到一个独立的函数中。

这个函数被称为 **Composable (组合式函数)**。按照约定，它们的名字通常以 `use` 开头。



挑战：假设我们有多个组件都需要追踪鼠标的坐标。我们总不能在每个组件里都写一遍监听 `mousemove` 事件的逻辑吧？

对策：我们可以创建一个 `useMouse.js` 的 Composable。



1. **创建 **`useMouse.js`

```javascript
// src/composables/useMouse.js
import { ref, onMounted, onUnmounted } from 'vue'

// 这是一个组合式函数
export function useMouse() {
  // 封装的状态
  const x = ref(0)
  const y = ref(0)

  // 封装的逻辑
  function update(event) {
    x.value = event.pageX
    y.value = event.pageY
  }

  onMounted(() => window.addEventListener('mousemove', update))
  onUnmounted(() => window.removeEventListener('mousemove', update))

  // 返回封装的状态，让外部可以使用
  return { x, y }
}
```

2. **在组件中使用**

```vue
<!-- src/App.vue -->
<script setup>
import { useMouse } from './composables/useMouse.js'

// 轻松获取响应式的鼠标坐标
const { x, y } = useMouse()
</script>
<template>
  鼠标位置: {{ x }}, {{ y }}
</template>

```

Composables 是 Vue 3 中实现逻辑复用的首选方式。



## 小结
你现在已经掌握了现代前端开发的基石——组件化思想：

+ 你学会了创建和使用**组件**，并通过 **Props** 和 **Events** 建立了清晰的父子通信模式。
+ 你掌握了 **Slots** 和 **Provide/Inject** 等高级技巧，让组件变得更加灵活和强大。
+ 你深入理解了**组合式 API** 的精髓，并学会了通过封装 **Composables** 来实现优雅的逻辑复用。



你现在已经有能力去构建一个结构良好、易于维护的大型应用了。