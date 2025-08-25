本章将探索 Vue 最神奇、最核心的两个概念：**响应式系统**和**模板指令**。理解了它们，你就掌握了 Vue 的精髓。

## 响应式系统
在第一部分，我们用 `ref` 创建了一个 `message`。我们提到它是“响应式”的，但这意味着什么呢？

想象一下，如果 `message` 只是一个普通的 JavaScript 字符串，当我们在某个函数里改变了这个字符串的值，Vue 会知道吗？它会自动更新页面吗？

答案是不会。普通的 JavaScript 变量是“沉默”的，它的变化无法通知到任何人。



为了解决这个问题，Vue 3 设计了一套强大的响应式系统。它就像一个“情报网络”，任何被这个网络“标记”过的数据，它的一举一动都会被 Vue 侦测到。

一旦数据变化，Vue 就会立即收到通知，并以最高效的方式更新界面。这，就是响应式的魔力。

### 响应式基础：`ref` 与 `reactive`
Vue 3 提供了两个主要的工具来创建响应式数据：`ref` 和 `reactive`。

#### ref
+ `ref`**：处理一切的“魔法盒”**`ref` 可以接收任何类型的值（基本类型如字符串、数字，或复杂类型如对象、数组）并返回一个响应式的“盒子”。

```vue
<script setup>
import { ref } from 'vue'

const counter = ref(0) // 一个装着数字 0 的盒子
const user = ref({ name: 'Alice', age: 20 }) // 一个装着用户对象的盒子

function increment() {
  // 要修改或访问盒子里面的值，我们需要通过 .value 属性
  counter.value++
  user.value.age++
}
</script>
<template>
  <p>计数器: {{ counter }}</p>
  <p>{{ user.name }} 的年龄是 {{ user.age }}</p>
  <button @click="increment">点我增加</button>
</template>

```

**逻辑要点**：

    1. **为什么需要 **`.value`**？** 因为 JavaScript 本身没有响应式系统。Vue 通过将你的值包装在一个特殊的对象里（这个对象有 `.value` 属性）来实现追踪。  
                  当我们读取或修改 `.value` 时，Vue 的“情报网络”就能侦测到这个行为。
    2. **模板中的特例**：细心的你可能发现了，在 `<template>` 中我们直接写 `{{ counter }}` 而不是 `{{ counter.value }}`。  
                       这是 Vue 为我们做的一个优化，它在模板中会**<font style="color:#DF2A3F;">自动“拆箱”</font>**，让我们写代码更方便。

#### reactive
+ `reactive`**：专为对象而生**`reactive` 专门用来让**对象或数组**变成响应式。它会“解开”这个对象，让对象内部的每一个属性都变成响应式的。

```vue
<script setup>
import { reactive } from 'vue'

const state = reactive({
  username: 'Bob',
  level: 99,
  items: ['剑', '盾']
})

function levelUp() {
  // 直接修改属性，不需要 .value
  state.level++
  state.items.push('药水')
}
</script>
<template>
  <p>玩家: {{ state.username }}</p>
  <p>等级: {{ state.level }}</p>
  <button @click="levelUp">升级</button>
</template>

```

**逻辑要点**：

    1. `reactive` 返回的是一个代理对象，所以我们可以像操作普通对象一样直接访问和修改它的属性，并且这些操作都是响应式的。
    2. **限制**：`reactive` **<font style="color:#DF2A3F;">只能用于对象类型（</font>**`**<font style="color:#DF2A3F;">Object</font>**`**<font style="color:#DF2A3F;">, </font>**`**<font style="color:#DF2A3F;">Array</font>**`**<font style="color:#DF2A3F;">, </font>**`**<font style="color:#DF2A3F;">Map</font>**`**<font style="color:#DF2A3F;">, </font>**`**<font style="color:#DF2A3F;">Set</font>**`**<font style="color:#DF2A3F;">）</font>**。  
           你不能给它传递一个字符串或数字。同时，你不能直接替换整个 `reactive` 对象，否则会失去响应性。
+ **如何选择？**
    - 当你需要处理**基本类型**（String, Number, Boolean）时，**只能用 **`ref`。
    - 当你需要处理**对象或数组**时，`ref`** 和 **`reactive`** 都可以**。
    - **个人习惯和团队规范**：一个常见的约定是，用 `ref` 处理所有数据，包括对象，这样代码风格更统一；  
                                 另一个约定是，用 `ref` 处理基本类型，用 `reactive` 处理对象类型，这样意图更清晰。  
                                 ※ 初学者可以先遵循“**基本类型用 **`ref`**，对象数组用 **`reactive`”的原则。

### 计算属性 (`computed`)
**【挑战】**：有时候，我们需要根据现有的数据**<font style="color:#DF2A3F;">派生出一些新的数据</font>**。例如，我们有一个商品列表，每个商品有价格和数量，我们想显示总价。  
                 我们当然可以在模板里写 `{{ price * quantity }}`。但如果这个逻辑很复杂，或者多处都在使用，模板就会变得臃肿且难以维护。

**【对策】**：Vue 提供了 `computed` (计算属性) 来优雅地解决这个问题。计算属性就像一个“聪明的助理”，它会根据你依赖的数据自动计算出一个新值。

                 <font style="background-color:#FBDE28;">提前把数值关系都列出来，即找出自变量 x1, x2, x3... 后，定义好 f，也即这里的 computed，这样 y = f(x1,x2,x3...)就会自动算出来了。</font>

```vue
<script setup>
import { ref, computed } from 'vue'

const firstName = ref('张')
const lastName = ref('三')

// 定义一个计算属性 fullName
const fullName = computed(() => {
  // 它的值依赖于 firstName 和 lastName
  return firstName.value + ' ' + lastName.value
})
</script>
<template>
  <p>姓: {{ firstName }}</p>
  <p>名: {{ lastName }}</p>
  <p>全名: {{ fullName }}</p>
</template>

```

**逻辑要点**：

1. **依赖缓存**：这是计算属性最重要的特性！`fullName` 只有在它依赖的 `firstName` 或 `lastName` 发生变化时才会重新计算。如果这两个值没变，无论你访问多少次 `fullName`，它都会立即返回之前缓存的结果，而不会重复执行计算函数。这比一个每次调用都会执行的普通方法性能要好得多。
2. **声明式**：你只需要声明 `fullName` 是如何由其他数据计算得来的，剩下的交给 Vue 就好。

### 侦听器 (`watch` & `watchEffect`)
**【挑战】**：计算属性解决了<font style="background-color:#FBDE28;">“根据A计算出B”</font>的问题。但有时我们需要的不是计算一个新值，而是在某个数据变化时**执行一个动作**（或称为“副作用”）。  
                 比如，向服务器发送一个请求，或者将数据保存到浏览器的 `localStorage`。

**【对策】**：Vue 提供了侦听器来处理这类需求。

#### watch
+ `watch`**：精确的“哨兵”**`watch` 像一个哨兵，它精确地监视你指定的一个或多个数据源。一旦数据源变化，它就执行你提供的回调函数。

```vue
<script setup>
import { ref, watch } from 'vue'

const question = ref('')
const answer = ref('你还没有提问呢！')

// watch 监视着 question 的变化
watch(question, async (newQuestion, oldQuestion) => {
  if (newQuestion.includes('?')) {
    answer.value = '思考中...'
    // 可以在这里执行异步操作，比如 API 请求
    await new Promise(resolve => setTimeout(resolve, 1000))
    answer.value = '这是一个好问题！'
  }
})
</script>

<template>
  <p>
    问一个问题 (请以 '?' 结尾):
    <input v-model="question" />
  </p>
  <p>{{ answer }}</p>
</template>

```

**逻辑要点**：

    1. **明确的数据源**：`watch` 的<font style="color:#DF2A3F;">第一个参数是它要侦听的数据源</font>。
    2. **访问新旧值**：回调函数可以<font style="color:#DF2A3F;">接收到变化后的新值和变化前的旧值</font>。
    3. **执行副作用**：`watch` 的主要应用场景就是在数据变化时执行异步操作或开销较大的操作。

#### watchEffect
+ `watchEffect`**：智能的“追踪者”**`watchEffect` 更智能一些。你不需要明确指定要监视谁，它会<font style="color:#DF2A3F;">自动追踪在它内部用到的所有响应式数据</font>。  
                           只要其中任何一个数据变化，它就会重新执行。

```vue
import { ref, watchEffect } from 'vue'
const userID = ref(1)
const userData = ref(null)

watchEffect(async () => {
  // 它立即执行，并自动追踪 userID，因为这里内部用到的响应式数据就是userID
  // 当 userID 变化时，这个函数会重新运行
  const response = await fetch(`https://api.example.com/users/${userID.value}`)
  userData.value = await response.json()
})
```

#### `watch` vs `watchEffect`
+ `watch` 更适合需要精确控制、需要访问旧值、或者在特定条件下才执行侦听的场景。
+ `watchEffect` 更适合逻辑简单，只需要根据依赖自动执行副作用的场景，代码更简洁。

---

## 模板与指令
我们已经掌握了如何创建和管理“活”的数据。

现在，让我们学习如何使用这些数据灵活地构建和控制我们的 HTML 结构。

Vue 中用来操作模板的特殊属性，都以 `v-` 开头，我们称之为**指令**。

### 4.1 条件渲染
#### `v-if`, `v-else-if`, `v-else`
当我们需要根据某个条件来决定一个元素是否应该被渲染到页面上时，就需要<font style="color:#DF2A3F;background-color:#FBDE28;">条件渲染</font>。  
`v-if` 系列指令就像 JavaScript 中的 `if...else` 语句。

```vue
<script setup>
import { ref } from 'vue'
const score = ref(85)
</script>
<template>
  <div v-if="score >= 90">优秀</div>
  <div v-else-if="score >= 60">及格</div>
  <div v-else>不及格</div>
</template>
```

#### `v-if` vs `v-show`
+ `v-show``v-show` 也用于根据条件显示或隐藏元素。

```vue
<template>
  <h1 v-show="true">你能看到我</h1>
</template>
```

+ **原理不同**：`v-if` 是“真正”的条件渲染。如果条件为假，对应的元素和它的子组件会**被销毁和移除**出 DOM。
+ **原理不同**：`v-show` 无论条件真假，元素**始终会被渲染**在 DOM 中，它只是简单地切换元素的 CSS `display` 属性。
+ **性能考量**：如果需要非常频繁地切换，使用 `v-show` 性能更好，因为它不涉及 DOM 元素的创建和销毁。  
                 如果条件很少改变，或者初始条件为假时，使用 `v-if` 更合适，因为它可以减少初始渲染的开销。

### 列表渲染 (`v-for`)
当我们需要根据一个数组来渲染一个列表时，总不能一个一个地手写 `<li>` 吧？  
****`v-for` 指令可以轻松地帮我们遍历数组或对象。

```vue
<script setup>
import { reactive } from 'vue'
const todos = reactive([
  { id: 1, text: '学习 Vue' },
  { id: 2, text: '编写讲义' },
  { id: 3, text: '休息一下' }
])
</script>
<template>
  <ul>
    <li v-for="todo in todos" :key="todo.id">
      {{ todo.text }}
    </li>
  </ul>
</template>

```

**逻辑要点**：

1. **语法**：`v-for` 的语法是 `item in items`，也可以是 `(item, index) in items` 来同时获取索引。
2. `:key`** 的重要性**：`key` 是一个特殊的属性，它为每个被渲染的节点提供了一个唯一的“身份证”。Vue 使用 `key` 来识别每个节点，从而在列表数据变化时，能够高效地复用和重新排序现有元素，而不是盲目地重新渲染整个列表。**在 **`v-for`** 中总是带上 **`:key`** 是一个必须遵守的最佳实践**，并且 `key` 的值应该是稳定且唯一的，通常使用数据项的 `id`。

### 事件处理 (`v-on` 或 `@`)
一个网页应用需要能响应用户的交互，比如点击按钮、输入文字等。  
我们使用 `v-on` 指令来监听 DOM 事件，并执行相应的 JavaScript 代码。



`v-on` 有一个非常常用的简写形式：`@`。

```vue
<script setup>
import { ref } from 'vue'
const count = ref(0)

function increment() {
  count.value++
}
</script>
<template>
  <!-- v-on:click 的简写是 @click -->
  <button @click="increment">
    点击次数: {{ count }}
  </button>
</template>

```

+ **事件修饰符**：Vue 提供了一些事件修饰符，来简化常见的事件处理逻辑，比如 `.prevent` (阻止默认行为) 和 `.stop` (停止事件冒泡)。

```vue
<form @submit.prevent="onSubmit">...</form>

```

### 表单输入绑定 (`v-model`)
处理**<font style="color:#DF2A3F;">表单</font>**时，我们经常需要将输入框的值和我们的数据同步。传统的做法是监听 `input` 事件，然后手动更新数据，非常繁琐。  


`v-model` 指令为我们提供了“双向数据绑定”的语法糖。它会自动根据输入框的类型，将 `value` 属性和 `input` 事件的逻辑包装好。

```vue
<script setup>
  import { ref } from 'vue'
  const message = ref('')
</script>

<template>
  <input v-model="message" placeholder="在这里输入...">
  <p>你输入的是: {{ message }}</p>
</template>

```

**逻辑要点**：上面这行 `v-model` 代码，本质上等价于：  
`<input :value="message" @input="event => message = event.target.value">`  
`v-model` 极大地简化了表单处理。



## 样式绑定
我们经常需要根据数据的状态动态地改变元素的样式，比如当一个任务完成后，给它加上删除线。  
Vue 允许我们使用 `v-bind` (简写 `:`) 来动态地绑定 `class` 和 `style`。

### 绑定 Class
```vue
<script setup>
  import { ref } from 'vue'
  const isActive = ref(true)
</script>

<template>
  <!-- 对象语法：当 isActive 为 true 时，添加 active class -->
  <div :class="{ active: isActive }"></div>
</template>

<style>
  .active { color: red; }
</style>

```

### 绑定 Style
```vue
<script setup>
import { ref } from 'vue'
const activeColor = ref('red')
const fontSize = ref(20)
</script>
<template>
  <!-- 对象语法，属性名可以用驼峰式或短横线分隔式 -->
  <div :style="{ color: activeColor, fontSize: fontSize + 'px' }">
    动态样式
  </div>
</template>

```

---

**第二部分小结**

现在，你已经具备了构建动态交互界面的能力：

+ 你理解了 Vue 的**响应式系统**，并学会了使用 `ref`, `reactive`, `computed`, 和 `watch` 来创建和管理你的“智能数据”。
+ 你掌握了 Vue 的核心**指令**，能够使用 `v-if`, `v-for`, `v-on (@)`, `v-model` 和 `:class/:style` 来随心所欲地控制你的模板。

你现在看到的不再是一个个孤立的知识点，而是一个完整的工作流：**定义响应式数据 -> 使用指令将数据和模板关联 -> 响应用户交互来更新数据 -> 数据更新后视图自动变化**。
