在我们之前的学习中，HTML赋予了网页骨架，CSS为它穿上了漂亮的衣裳。

但它依然是静态的，像一张精美的海报，无法与用户互动。

今天，我们将学习JavaScript中最重要的两个概念——**BOM**和**DOM**，它们就是赋予网页灵魂和生命力的魔法。



想象一下，你正在建造一个机器人。HTML是它的骨骼结构，CSS是它的外壳和涂装。

而我们接下来要做的，就是为它装上大脑和神经系统（JavaScript），让它能够感知环境（用户操作）并做出反应（页面变化）。

BOM和DOM就是连接大脑与身体的关键。



**核心认知**：

+ **BOM (Browser Object Model - 浏览器对象模型)**：你的JS代码与**浏览器窗口**本身沟通的桥梁。它不关心网页里面有什么内容，只关心浏览器这个“框框”本身。比如，你想知道浏览器窗口多大、想让它跳转到新页面、或者弹出一个警告框，这些都是BOM的工作。



+ **DOM (Document Object Model - 文档对象模型)**：你的JS代码与**网页内容**沟通的桥梁。它把你的HTML代码理解成一个树状的结构，上面挂满了各种节点（比如标题、段落、图片）。你想修改某个标题的文字、想让一张图片动起来、或者想给一个按钮增加点击功能，这些都是DOM的舞台。



**一个简单的比喻**：把浏览器想象成一个房子（BOM），网页内容就是房子里的家具和装饰（DOM）。

                           BOM让你能开窗、关门、移动整个房子；而DOM让你能移动家具、更换壁纸、开关台灯。



## BOM
BOM的核心是`window`对象，它代表了整个浏览器窗口。

实际上，在全局作用域中，我们调用的所有BOM相关方法，默认都是在`window`对象上操作的。

### 弹窗交互：与用户的第一次对话
这是最直接的与用户沟通的方式，虽然现在有些“过时”，但在某些场景下依然有用。

```javascript
// 1. 警告框 (alert) - 单向通知，用户只能点击“确定”
window.alert("欢迎来到我的网站！"); // window可以省略

// 2. 确认框 (confirm) - 提供选择，返回布尔值
const isReady = confirm("你准备好开始学习JS了吗？");

if (isReady) {
  console.log("太棒了！让我们开始吧！");
} else {
  console.log("没关系，可以先收藏一下哦。");
}

// 3. 输入框 (prompt) - 获取用户输入
const username = prompt("请输入你的昵称：", "匿名英雄"); // 第二个参数是默认值
if (username) { // 如果用户输入了内容（而不是取消或为空）
  alert("你好, " + username + "!");
}
```

### 页面导航：`location`对象
`location`对象掌管着当前页面的URL，是实现页面跳转的关键。

```javascript
// 获取当前页面的URL
console.log("当前网址是: " + location.href);

// 设置新的URL，实现页面跳转
// 假设我们有一个“回到首页”的按钮
// document.getElementById('home-btn').onclick = function() {
//   location.href = "https://www.google.com";
// };

// 重新加载页面（刷新）
// location.reload();
```

### 定时器：让子弹飞一会儿
`setTimeout`和`setInterval`是JS异步编程的基石，也是实现动画、定时任务的核心。

```javascript
// 延迟执行：3秒后执行一次
const timeoutId = setTimeout(() => {
  alert("惊喜！这是一个延迟3秒的弹窗。");
}, 3000); // 时间单位是毫秒

// clearTimeout(timeoutId); // 如果想在触发前取消，可以调用这个

// 周期执行：每隔1秒打印一次数字
let count = 0;
const intervalId = setInterval(() => {
  count++;
  console.log("现在是第 " + count + " 秒");
  if (count >= 5) {
    clearInterval(intervalId); // 满足条件后，清除定时器，否则会一直执行
    console.log("定时器已停止。");
  }
}, 1000);
```

### 历史记录：`history`对象
`history`对象允许你操作浏览器的会话历史，就像点击了浏览器的“前进”和“后退”按钮。

```javascript
// history.back();     // 后退一页
// history.forward();  // 前进一页
// history.go(-2);     // 后退两页
```

---

## DOM
如果说BOM是宏观调控，那么DOM就是精雕细琢。

DOM是网页开发的核心，你绝大部分的JS代码都是在和DOM打交道。



**<font style="color:#DF2A3F;">DOM操作的“三步走”心法</font>**

记住这个流程，你就能应对90%的DOM操作场景：

1. **找对人 (获取元素)**：先要告诉JS，你要操作的是页面上的哪个部分。
2. **下指令 (修改内容/样式/属性)**：找到它之后，就可以改变它的文字、颜色、大小等。
3. **加监听 (添加交互)**：让它能“听懂”用户的行为（如点击、鼠标滑过），并执行相应的代码。

### 如何精确地“找对人”？
DOM提供了多种方法来捕获页面元素，就像特工有多种方式锁定目标。

```html
<div class="container">
  <h1 id="title">欢迎</h1>
  <p class="content">这是一个段落。</p>
  <p class="content">这是另一个段落。</p>
  <ul>
    <li>苹果</li>
    <li>香蕉</li>
  </ul>
</div>

```

```javascript
// 1. 通过ID获取 (最常用，最快) - ID是唯一的，像身份证号
const titleElement = document.getElementById('title');
console.log(titleElement); // 输出<h1>元素对象

// 2. 通过类名获取 - 返回一个HTMLCollection（伪数组）
const contentParagraphs = document.getElementsByClassName('content');
console.log(contentParagraphs); // 输出包含两个<p>元素的集合
console.log(contentParagraphs[0]); // 可以通过索引访问第一个

// 3. 通过标签名获取 - 返回一个HTMLCollection
const listItems = document.getElementsByTagName('li');
console.log(listItems.length); // 输出: 2

// 4. 通过CSS选择器获取 (强大灵活，强烈推荐！)
// querySelector 只返回匹配到的第一个元素
const containerDiv = document.querySelector('.container');
const firstListItem = document.querySelector('ul li');

// querySelectorAll 返回所有匹配的元素，是一个NodeList（伪数组）
const allParagraphs = document.querySelectorAll('.content');
allParagraphs.forEach(p => { // NodeList可以直接用forEach遍历
  console.log(p.textContent);
});
```

### 随心所欲地“下指令”
找到了元素，我们就可以对它为所欲为了。

```javascript
const title = document.getElementById('title');

// 1. 修改文本内容
title.textContent = "JS让网页活起来！"; // 推荐！只修改文本，更安全
// title.innerText = "这也是一种方式"; // 与textContent类似，但有细微差别

// 2. 修改HTML内容 (innerHTML) - 可以解析HTML标签，但要注意安全风险
const container = document.querySelector('.container');
// container.innerHTML = "<h2>这是一个新的二级标题</h2><p>原来的内容都没了。</p>";

// 3. 修改样式 (style)
title.style.color = "blue"; // CSS属性名用驼峰命名法 (background-color -> backgroundColor)
title.style.fontSize = "40px";
title.style.paddingLeft = "20px";
title.style.backgroundColor = "#f0f0f0";

// 4. 修改属性
const myImage = document.querySelector('img');
// myImage.src = "new_image.jpg";
// myImage.alt = "新的图片描述";
```

### 让元素“活”起来的“加监听”
这是实现交互的关键。我们使用`addEventListener`方法，告诉元素：“嘿，听着！如果用户对你做了某个动作（比如'click'点击），你就执行这段代码。”

```html
<!DOCTYPE html>
<html>
<head>
    <style>
        #title { cursor: pointer; } /* 鼠标放上去变成小手，提示用户可以点击 */
    </style>
</head>
<body>
  <h1 id="title">欢迎光临</h1>
  <button id="btn">变色</button>
  <script>
    // 1. 获取元素
    const title = document.getElementById('title');
    const btn = document.getElementById('btn');

    // 2. 为按钮添加点击事件监听
    btn.addEventListener('click', function() {
      // 当按钮被点击时，这里的代码就会执行
      console.log("按钮被点击了！");
      title.style.color = "red";
      title.style.fontSize = "3rem";
      title.textContent = "我被按钮控制了！";
    });

    // 3. 也可以为标题本身添加事件
    title.addEventListener('mouseover', () => {
      // 当鼠标悬停在标题上时
      title.style.backgroundColor = "yellow";
    });

    title.addEventListener('mouseout', () => {
      // 当鼠标离开标题时
      title.style.backgroundColor = "transparent"; // transparent是透明
    });
  </script>
</body>
</html>

```

---

### 练习：实战小项目
任务目标：创建一个按钮，点击后： 

     1. 将<h1>的文字改为"Hello JS" 

     2. 整个页面的背景变成淡蓝色 

     3. 按钮自身消失 

```html
<h1 id="demo">初始文字</h1>
<button id="magic-btn">施法</button>
```

💡 **参考答案与心路历程**

```javascript
// 第一步：先“找对人”。我们需要操作按钮和标题，还有整个页面背景(body)。
const btn = document.getElementById('magic-btn'); 
const demoH1 = document.getElementById('demo');
const body = document.body; // document.body 是一个特殊且便捷的获取body元素的方式

// 第二步：给关键角色“加监听”。我们的“剧本”由点击按钮触发。
btn.addEventListener('click', () => { 
  // 这里的箭头函数就是“剧本”内容，定义了点击后会发生什么。

  // 剧本第一幕：修改标题文字
  // 找到了demoH1，然后用textContent给它下达修改文本的“指令”。
  demoH1.textContent = "Hello JS"; 
  
  // 剧本第二幕：修改背景颜色
  // 找到了body，通过style属性给它下达修改背景色的“指令”。
  body.style.backgroundColor = "lightblue"; 
  
  // 剧本第三幕：让按钮消失
  // 找到了按钮自己(btn)，通过style属性把它设置为不显示。
  // display: "none" 会让元素在页面上彻底消失，不占任何空间。
  btn.style.display = "none"; 
});
```



### **进阶探索**
#### DOM节点遍历
除了用选择器直接定位，我们还可以利用元素间的“亲属关系”来移动。

+ **父节点 (**`parentNode`**)**: 找到当前元素的直接上级。
+ **子节点 (**`children`**)**: 获取当前元素的所有直接子元素（最常用）。
+ **兄弟节点 (**`nextElementSibling`**, **`previousElementSibling`**)**: 获取下一个或上一个兄弟元素。

**应用场景**：当你操作一个元素后，需要紧接着操作它旁边或外层的元素时，这种方法非常方便。

<font style="color:#DF2A3F;background-color:rgb(252, 252, 252);">代码：点击某个列表项后，让它的下一个列表项高亮。</font>

```html
<ul id="task-list">
  <li>任务一</li>
  <li class="active">任务二</li>
  <li>任务三</li>
  <li>任务四</li>
</ul>

<script>
  const activeItem = document.querySelector('.active'); // 找到当前活动的项

  // 找到它的父元素 (<ul>)
  console.log(activeItem.parentNode); 

  // 找到它的下一个兄弟 (<li>任务三</li>)
  const nextItem = activeItem.nextElementSibling;
  if (nextItem) { // 检查一下是否存在，避免已经是最后一项了
    nextItem.style.color = 'green';
  }
</script>
```

#### 动态创建与删除元素
这是动态网页的精髓！比如，一个待办事项列表，任务是动态添加的，而不是写死在HTML里的。

**三步曲：创建 → 设置 → 添加**

1. `document.createElement('标签名')`: 在内存中创建一个新的元素。
2. `元素.textContent = '...'`: 设置它的内容、属性等。
3. `父元素.appendChild(新元素)`: 将新元素挂载到DOM树上，让它显示在页面中。

**实战**：一个简单的“添加评论”功能。

```javascript
<div id="comments-section">
  <h3>评论区</h3>
</div>
<input type="text" id="comment-input" placeholder="说点什么...">
<button id="submit-btn">发布</button>

<script>
  const commentsSection = document.getElementById('comments-section');
  const input = document.getElementById('comment-input');
  const btn = document.getElementById('submit-btn');

  btn.addEventListener('click', () => {
    const commentText = input.value; // 获取输入框的内容

    if (commentText.trim() === '') { // 避免添加空评论
      alert('评论内容不能为空！');
      return; // 结束函数
    }

    // 1. 创建一个新的<p>元素
    const newComment = document.createElement('p');

    // 2. 设置它的内容和样式
    newComment.textContent = commentText;
    newComment.className = 'comment-item'; // 给它一个类名，方便用CSS美化

    // 3. 将它添加到评论区
    commentsSection.appendChild(newComment);

    // 清空输入框，方便下次输入
    input.value = '';
  });
</script>
```

#### `event`对象与事件委托
##### `event` 对象：事件现场的“第一手资料”
<font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">当你给一个元素添加事件监听时，触发事件时，浏览器会自动创建一个</font><font style="color:rgb(26, 28, 30);">event</font><font style="color:rgb(26, 28, 30);background-color:rgb(252, 252, 252);">对象，并把它作为参数传给你的回调函数。这个对象里包含了这次事件的所有详细信息。</font>

在`addEventListener`的回调函数中，你可以接收一个`event`参数。它包含了本次事件的所有信息。

+ `event.target`: **极其重要！** 它告诉你究竟是哪个元素**真正触发**了事件。
+ `event.preventDefault()`: 阻止元素的默认行为（如`<a>`标签的跳转、表单的提交刷新）。

##### 事件委托：更聪明的监听方式
如果一个列表里有100个项都需要点击，不要给100个项都绑定事件！利用**<font style="color:#DF2A3F;">事件会“冒泡”</font>**的特性，**只在它们的父元素上绑定一个事件监听器**。

**优点**：性能更高，且对后续动态添加的新元素依然有效！

**实战**：一个可点击的待办事项列表。

```html
<ul id="todo-list">
  <li>吃饭</li>
  <li>睡觉</li>
  <li>打豆豆</li>
</ul>

<script>
  const todoList = document.getElementById('todo-list');

  todoList.addEventListener('click', (event) => {
    // event.target 就是你点击的那个 <li>
    // 我们检查一下确保点击的是li，而不是ul的空白处
    if (event.target.tagName === 'LI') {
      event.target.style.textDecoration = 'line-through'; // 加上删除线
      console.log("你点击了: " + event.target.textContent);
    }
  });
</script>
```

#### 更专业的样式切换 —— `classList`
直接用 `element.style.color = 'red'` 会将样式写在HTML行内，权重高且不灵活。专业的做法是：**JS只负责切换类名，CSS负责定义样式。**

+ `element.classList.add('类名')`
+ `element.classList.remove('类名')`
+ `element.classList.toggle('类名')` (存在就删除，不存在就添加，完美用于切换)

**实战**：实现“夜间模式”切换。

```css
/* style.css */
.dark-mode {
  background-color: #333;
  color: #f0f0f0;
}
```

```css
<button id="theme-toggle">切换模式</button>
<p>这是一段文字，会随着模式切换而改变颜色。</p>

<script>
  const toggleBtn = document.getElementById('theme-toggle');
  
  toggleBtn.addEventListener('click', () => {
    // 直接给body元素切换 'dark-mode' 这个类
    document.body.classList.toggle('dark-mode');
  });
</script>
```

### **总结与展望**
+ **BOM** 让我们能够控制浏览器本身，实现跳转、弹窗、定时等功能。
+ **DOM** 则是我们手中最强大的画笔，通过 **“获取元素 → 修改内容 → 添加交互”** 的三步心法，可以任意改变网页的每一个细节，响应用户的每一次操作。
