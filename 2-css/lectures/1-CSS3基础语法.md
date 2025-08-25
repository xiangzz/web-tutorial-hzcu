_——从语法结构到现代特性的系统讲解_

> **学习目标**：
>
> 1. 掌握 CSS 的完整语法规则与解析逻辑  
> 2. 理解选择器的匹配机制与优先级计算  
> 3. 深入掌握盒模型及其在布局中的实际影响  
> 4. 熟悉 CSS3 核心视觉特性（圆角、阴影、渐变、过渡、动画）  
> 5. 能够准确解读任意 CSS 代码片段的含义与效果
>

---

## 1. 什么是 CSS？
**CSS**（Cascading Style Sheets）是一种**声明式语言**，用于控制 HTML 文档的**表现形式**。

### 三层结构模型：
| 层级 | 技术 | 作用 |
| --- | --- | --- |
| 结构层 | HTML | 定义内容与结构（骨架） |
| 表现层 | CSS | 定义样式与外观（皮肤） |
| 行为层 | JavaScript | 定义交互与动态行为（肌肉） |


### CSS 的核心能力：
+ **样式控制**：颜色、字体、间距、背景等
+ **布局定位**：元素排列方式（Flex、Grid、定位）
+ **响应式设计**：适配不同屏幕尺寸
+ **动画交互**：过渡、变换、关键帧动画

> 💡 **关键理解**：CSS 不是“编程语言”，而是“描述语言”——你告诉浏览器“希望元素长什么样”，它负责渲染。
>

---

## 2. CSS 的引入方式详解
### 2.1 内联样式（Inline Styles）
直接写在 HTML 元素的 `style` 属性中。

```html
<p style="color: red; font-size: 18px; margin: 10px;">这是一段红色文字</p>
```

#### ✅ 优点：
+ 优先级最高（除非被 `!important` 覆盖）
+ 即时生效

#### ❌ 缺点：
+ 无法复用
+ 难以维护
+ 违背“结构与表现分离”原则

> ⚠️ **使用场景**：仅用于临时调试或动态样式（如 JS 修改）
>

---

### 2.2 内部样式表（Internal Style Sheet）
使用 `<style>` 标签将 CSS 写在 HTML 文件的 `<head>` 中。

```html
<head>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #f4f4f4;
    }
    h1 {
      color: #333;
    }
  </style>
</head>

```

#### ✅ 优点：
+ 集中管理样式
+ 可为当前页面定义专用样式

#### ❌ 缺点：
+ 不能跨页面复用
+ HTML 文件体积增大

> 📌 **适用场景**：单页应用、邮件模板、快速原型
>

---

### 2.3 外部样式表（External Style Sheet）
将 CSS 保存为独立的 `.css` 文件，通过 `<link>` 引入。

```html
<!-- HTML 文件 -->
<link rel="stylesheet" href="style.css">
```

```css
/* style.css 文件 */
body {
  margin: 0;
  padding: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}
```

#### ✅ 优点：
+ **高度复用**：多个页面共享同一份样式
+ **缓存优化**：浏览器可缓存 `.css` 文件，提升加载速度
+ **易于维护**：修改一处，全局生效
+ **结构清晰**：HTML 专注结构，CSS 专注样式

#### ✅ 最佳实践：
```html
<!-- 放在 <head> 中 -->
<link rel="stylesheet" href="reset.css">
<link rel="stylesheet" href="layout.css">
<link rel="stylesheet" href="components.css">
<link rel="stylesheet" href="theme.css">
```

> ✅ **推荐使用外部样式表作为项目标准做法**
>

---

### 2.4 @import 导入（了解即可）
在 CSS 文件中导入其他 CSS 文件。

```css
@import url('reset.css');
@import url('typography.css');

.main {
  padding: 20px;
}
```

#### ⚠️ 注意：
+ `@import` 必须写在文件最前面
+ 性能较差（阻塞渲染）
+ 现代开发中已被构建工具（如 Webpack）取代

---

## 3. CSS 语法规则
### 3.1 基本语法结构
```css
选择器 {
  属性名: 属性值;
  属性名: 属性值;
  /* 更多声明 */
}
```

#### 示例：
```css
h1 {
  color: #2c3e50;
  font-size: 2.5rem;
  margin-bottom: 1rem;
  text-align: center;
}
```

### 3.2 语法组成详解
| 组成部分 | 说明 |
| --- | --- |
| **选择器（Selector）** | 决定哪些元素应用样式（如 `h1`, `.btn`） |
| **声明块（Declaration Block）** | `{}` 内的所有内容 |
| **声明（Declaration）** | 一条完整的“属性: 值;”语句 |
| **属性（Property）** | 样式特征名称（如 `color`, `margin`） |
| **值（Value）** | 属性的具体取值（如 `red`, `20px`） |


### 3.3 注释语法
```css
/* 这是一个单行注释 */

/*
  这是一个
  多行注释
*/

p {
  color: red; /* 也可以写行内注释 */
}
```

> 💡 注释不会被浏览器解析，可用于代码说明或临时禁用样式。
>

---

## 4. 选择器系统
选择器是 CSS 的“定位器”，决定了样式作用于哪些元素。

### 4.1 基础选择器
| 选择器 | 示例 | 匹配对象 |
| --- | --- | --- |
| 类型选择器 | `p` | 所有 `<p>` 元素 |
| 类选择器 | `.header` | 所有 `class="header"` 的元素 |
| ID 选择器 | `#main` | `id="main"` 的唯一元素 |
| 通配符选择器 | `*` | 所有元素 |


```css
/* 类型选择器 */
p { color: #333; }

/* 类选择器 */
.error { color: red; }
.highlight { background: yellow; }

/* ID 选择器 */
#logo { width: 150px; }

/* 通配符选择器 */
* { margin: 0; padding: 0; box-sizing: border-box; }
```

> 🔔 **重要提示**：
>
> + 类名可重复使用，ID 必须唯一
> + 类名命名推荐使用语义化小写加连字符：`.nav-item`, `.card-title`
>

---

### 4.2 组合选择器
用于更精确地定位元素。

| 选择器 | 示例 | 含义 |
| --- | --- | --- |
| 后代选择器 | `div p` | div 内的所有 p 元素（包括嵌套层级） |
| 子元素选择器 | `ul > li` | ul 的直接子元素 li（不包括孙子） |
| 相邻兄弟选择器 | `h1 + p` | 紧接在 h1 后面的**第一个** p 元素 |
| 通用兄弟选择器 | `h1 ~ p` | h1 后面所有的同级 p 元素 |


```html
<div>
  <p>段落1</p>
  <p>段落2</p>
</div>
<p>段落3</p>

```

```css
div p     { color: blue; }    /* 段落1、2 蓝色 */
div > p   { font-weight: bold; } /* 段落1、2 加粗 */
h1 + p    { margin-top: 0; }   /* 紧接h1的p无上边距 */
h2 ~ p    { color: gray; }     /* h2后所有同级p变灰 */
```

---

### 4.3 属性选择器
根据元素的属性及其值进行匹配。

| 选择器 | 示例 | 含义 |
| --- | --- | --- |
| `[attr]` | `[target]` | 拥有 target 属性的元素 |
| `[attr=value]` | `[type="text"]` | type 属性等于 "text" |
| `[attr^=value]` | `[href^="https"]` | href 以 "https" 开头 |
| `[attr$=value]` | `[src$=".png"]` | src 以 ".png" 结尾 |
| `[attr*=value]` | `[class*="btn"]` | class 包含 "btn" |


```css
/* 所有外部链接添加图标 */
a[href^="http"]:not([href*="yourdomain"])::after {
  content: " ↗";
  font-size: 0.8em;
  color: #007acc;
}

/* PNG 图片圆角 */
img[src$=".png"] {
  border-radius: 8px;
}
```

---

### 4.4 伪类（Pseudo-classes）
用于定义元素的**特殊状态**。

| 伪类 | 示例 | 用途 |
| --- | --- | --- |
| `:hover` | `a:hover` | 鼠标悬停 |
| `:focus` | `input:focus` | 元素获得焦点（键盘导航） |
| `:active` | `button:active` | 元素被激活（点击时） |
| `:visited` | `a:visited` | 已访问的链接 |
| `:first-child` | `li:first-child` | 第一个子元素 |
| `:last-child` | `li:last-child` | 最后一个子元素 |
| `:nth-child(n)` | `tr:nth-child(odd)` | 第 n 个子元素（支持 odd/even） |


```css
button {
  background: #007bff;
  color: white;
  border: none;
  padding: 10px 20px;
}

button:hover {
  background: #0056b3;
  cursor: pointer;
}

button:active {
  transform: translateY(1px);
}

/* 表格隔行变色 */
tr:nth-child(even) {
  background-color: #f8f9fa;
}
```

---

### 4.5 伪元素（Pseudo-elements）
用于创建**不存在于 DOM 中的虚拟元素**，通常用于装饰。

| 伪元素 | 示例 | 用途 |
| --- | --- | --- |
| `::before` | `p::before` | 在元素内容前插入内容 |
| `::after` | `p::after` | 在元素内容后插入内容 |
| `::first-line` | `p::first-line` | 选中第一行文字 |
| `::first-letter` | `p::first-letter` | 选中首字母 |


```css
.quote::before {
  content: "“";
  font-size: 2em;
  color: #ccc;
  float: left;
  line-height: 0.8;
}

.clearfix::after {
  content: "";
  display: table;
  clear: both;
}
```

> ⚠️ 注意：伪元素必须配合 `content` 属性使用（`::first-line` 等例外）
>

---

## 5. 层叠与优先级（Cascading & Specificity）
当多个规则作用于同一元素时，浏览器如何决定应用哪个样式？

### 5.1 层叠规则（Cascading Order）
优先级从低到高：

1. 浏览器默认样式（User Agent Style）
2. 用户样式表（User Stylesheet）
3. 外部/内部样式表（Author Stylesheet）
4. 内联样式（Inline Style）
5. `!important` 声明（最高优先级）

> ✅ **例外**：`!important` 可打破正常优先级，但应慎用。
>

```css
p {
  color: red !important;
}
```

---

### 5.2 特异性（Specificity）计算
当多个规则来自同一来源时，按选择器的“权重”决定胜负。

| 选择器类型 | 权重 |
| --- | --- |
| 内联样式 | 1000 |
| ID 选择器 | 100 |
| 类、属性、伪类 | 10 |
| 元素、伪元素 | 1 |


#### 计算示例：
```css
/* 0,0,0,1 */
p { color: black; }

/* 0,0,1,0 */
.error { color: red; }

/* 0,1,0,0 */
#header { color: blue; }

/* 0,0,1,1 */
div.error { color: green; }  /* 胜出 */

/* 1,0,0,0 */
<p style="color: purple;">文本</p>  /* 最高优先级 */
```

> 💡 **记忆口诀**：`内联 > ID > 类 > 元素`
>

---

## 6. 盒模型（Box Model）深入剖析
每个块级元素都是一个矩形盒子，由四层组成。



### 6.1 标准盒模型（content-box）
![](https://cdn.nlark.com/yuque/0/2025/png/26735479/1755709743712-6a114141-ee3a-48cd-acb3-8a8d178ec626.png)

```css
box-sizing: content-box; /* 默认值 */
```

```plain
总宽度 = width + 左右 padding + 左右 border + 左右 margin
```

```css
.box {
  width: 200px;
  padding: 20px;
  border: 5px solid #ccc;
  margin: 10px;
}
/* 实际占用宽度 = 200 + 40 + 10 + 20 = 270px */
```

### 6.2  IE 盒模型（border-box）
![](https://cdn.nlark.com/yuque/0/2025/png/26735479/1755709758607-20542cfb-8f54-402d-b5e5-dfc04495b1b0.png)

```css
box-sizing: border-box;
```

```plain
width 包含了 content + padding + border
```

```css
.box {
  box-sizing: border-box;
  width: 200px;
  padding: 20px;
  border: 5px solid #ccc;
}
/* 实际内容区宽度 = 200 - 40 - 10 = 150px */
```



---

## 7. 常用 CSS3 属性详解
### 7.1 文本与字体
| 属性 | 示例 | 说明 |
| --- | --- | --- |
| `color` | `color: #333;` | 文字颜色 |
| `font-family` | `font-family: 'Roboto', sans-serif;` | 字体栈 |
| `font-size` | `font-size: 1.2rem;` | 字号（推荐用 rem） |
| `font-weight` | `font-weight: 600;` | 字重（400=normal, 700=bold） |
| `text-align` | `text-align: center;` | 对齐方式 |
| `line-height` | `line-height: 1.6;` | 行高（无单位为倍数） |
| `text-transform` | `text-transform: uppercase;` | 大小写转换 |
| `letter-spacing` | `letter-spacing: 1px;` | 字符间距 |


---

### 7.2 背景（Background）
| 属性 | 示例 | 说明 |
| --- | --- | --- |
| `background-color` | `#f8f9fa` | 背景色 |
| `background-image` | `url(bg.jpg)` | 背景图 |
| `background-repeat` | `no-repeat` | 是否重复 |
| `background-position` | `center center` | 起始位置 |
| `background-size` | `cover` / `contain` | 尺寸模式 |
| `background-attachment` | `fixed` | 滚动行为 |


```css
.hero {
  background: url('/images/hero.jpg') no-repeat center center;
  background-size: cover;
  background-attachment: fixed;
  height: 100vh;
}
```

---

### 7.3 边框与圆角
| 属性 | 示例 | 说明 |
| --- | --- | --- |
| `border` | `1px solid #ddd` | 简写：宽度 样式 颜色 |
| `border-radius` | `8px` 或 `50%` | 圆角（可设四个角） |
| `box-shadow` | `0 2px 8px rgba(0,0,0,0.1)` | 阴影（X Y 模糊 扩散 颜色） |


```css
.card {
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}
```

---

## 8. CSS3 视觉增强特性
### 8.1 渐变（Gradients）
#### 线性渐变：
```css
.gradient {
  background: linear-gradient(45deg, #ff6b6b, #51cf66);
}
```

#### 径向渐变：
```css
.radial {
  background: radial-gradient(circle, #ff9a9e, #fecfef);
}
```

---

### 8.2 过渡（Transitions）
实现属性变化的平滑动画。

```css
.button {
  background: #007bff;
  transition: background 0.3s ease, transform 0.2s;
}

.button:hover {
  background: #0056b3;
  transform: translateY(-2px);
}
```

| 属性 | 说明 |
| --- | --- |
| `transition-property` | 过渡的属性（如 `background`, `all`） |
| `transition-duration` | 持续时间（如 `0.3s`） |
| `transition-timing-function` | 缓动函数（`ease`, `linear`, `cubic-bezier()`） |
| `transition-delay` | 延迟时间 |


---

### 8.3 变换（Transform）
改变元素的形状、位置、大小。

```css
.icon {
  transform: scale(1.1) rotate(5deg);
}
```

| 函数 | 示例 | 说明 |
| --- | --- | --- |
| `translate(x,y)` | `translate(10px, -5px)` | 位移 |
| `scale(sx,sy)` | `scale(1.2)` | 缩放 |
| `rotate(angle)` | `rotate(45deg)` | 旋转 |
| `skew(ax,ay)` | `skew(10deg)` | 倾斜 |


---

### 8.4 动画（Animation）
通过 `@keyframes` 定义关键帧动画。

```css
@keyframes fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}

.fade-in {
  animation: fadeIn 1s ease-in;
}
```

| 属性 | 说明 |
| --- | --- |
| `animation-name` | 关键帧名称 |
| `animation-duration` | 持续时间 |
| `animation-timing-function` | 缓动 |
| `animation-delay` | 延迟 |
| `animation-iteration-count` | 次数（`infinite` 无限循环） |
| `animation-direction` | 方向（`alternate` 来回播放） |


---

## 9. 小结与综合练习
### ✅ 本章知识图谱
```plain
CSS3 基础语法
├── 引入方式：内联、内部、外部
├── 语法规则：选择器 + 声明块
├── 选择器：基础、组合、属性、伪类、伪元素
├── 层叠与优先级：!important > 内联 > ID > 类 > 元素
├── 盒模型：content-box vs border-box
├── 核心属性：文本、背景、边框、显示
└── CSS3 特性：渐变、过渡、变换、动画
```

---

### 