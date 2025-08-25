## ——掌握网页的基本构成元素
> **学习目标**：  
✅ 理解 HTML 元素的基本语法与语义  
✅ 掌握常用 HTML 标签的用途与写法  
✅ 能阅读并理解静态网页的结构代码  
✅ 为后续学习 CSS 和前端开发打下坚实基础
>

---

## 1. HTML 文档结构
### 最小完整结构
每个 HTML 页面都从以下基本结构开始：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>页面标题</title>
</head>
<body>
  <!-- 页面内容 -->
</body>
</html>

```

### 各部分作用：
| 标签 | 说明 |
| --- | --- |
| `<!DOCTYPE html>` | 声明文档类型为 HTML5 |
| `<html>` | 根元素，`lang` 属性指定语言，如**<font style="color:rgb(64, 64, 64);background-color:rgb(236, 236, 236);"><html lang="zh-CN"></font>** |
| `<head>` | 存放元数据（不显示在页面上） |
| `<meta charset="UTF-8">` | 设置字符编码，避免乱码 |
| `<meta name="viewport">` | 响应式设计必需，适配移动设备 |
| `<title>` | 浏览器标签页显示的标题 |
| `<body>` | 所有可见内容的容器 |


> ✅ **重要原则**：  
所有要显示的内容都必须写在 `<body>` 标签内部。
>

---

## 2. 文本与段落
### 常用文本标签
| 标签 | 用途 | 示例 |
| --- | --- | --- |
| `<p>` | 段落 | `<p>这是一个段落。</p>` |
| `<h1>`-`<h6>` | 标题（h1 最大，h6 最小） | `<h1>主标题</h1>` |
| `<strong>` | 加粗（语义：重要） | `<strong>重要内容</strong>` |
| `<em>` | 斜体（语义：强调） | `<em>需要强调</em>` |
| `<br>` | 换行（空元素） | `第一行<br>第二行` |
| `<hr>` | 水平分隔线（空元素） | `<hr>` |


### 示例：
```html
<h1>欢迎来到我的网站</h1>
<p>这是一个介绍段落，<strong>这部分很重要</strong>，而<em>这个词需要强调</em>。</p>
<hr>
<p>第二段内容<br>换行显示。</p>

```

> 💡 **提示**：  
`<strong>` 和 `<em>` 比 `<b>` 和 `<i>` 更推荐，因为它们具有语义。
>

---

## 3. 链接（a 标签）
### 基本语法
```html
<a href="目标地址" target="打开方式">链接文字</a>

```

### 常见用法：
| 类型 | 示例 | 说明 |
| --- | --- | --- |
| 外部链接 | `<a href="https://www.example.com">访问网站</a>` | 使用完整 URL |
| 内部链接 | `<a href="about.html">关于我们</a>` | 同一网站内的页面跳转 |
| 锚点链接 | `<a href="#section1">跳转到第一节</a>` | 页面内跳转（需对应 id） |
| 邮件链接 | `<a href="mailto:admin@example.com">联系管理员</a>` | 点击打开邮件客户端 |
| 电话链接 | `<a href="tel:+8613800138000">拨打电话</a>` | 移动端拨号 |


### 打开方式：
+ `target="_self"`：在当前窗口打开（默认）
+ `target="_blank"`：在新标签页打开（常用）

> ⚠️ **安全提示**：使用 `_blank` 时建议加上 `rel="noopener"` 防止安全漏洞：
>

```html
<a href="https://example.com" target="_blank" rel="noopener">外部链接</a>
```

---

## 4. 图像（img 标签）
### 基本语法（空元素）
```html
<img src="图片路径" alt="替代文本" width="宽度" height="高度">
```

### 属性说明：
| 属性 | 说明 |
| --- | --- |
| `src` | 图片文件路径（必需） |
| `alt` | 替代文本（必需）：图片无法显示时的提示，也用于无障碍访问 |
| `width` / `height` | 设置尺寸（可选，推荐用 CSS 控制） |


### 示例：
```html
<img src="logo.png" alt="公司Logo" width="200">
<img src="photo.jpg" alt="风景照片">
```

### 路径写法：
+ 相对路径：`images/photo.jpg`
+ 绝对路径：`https://example.com/photo.jpg`

> ✅ **最佳实践**：
>
> + `alt` 属性永远不要省略
> + 小图可用相对路径，大图或外部图用绝对路径
>

---

## 5. 列表（ul/ol/li）
### 无序列表（ul）
用于没有顺序的项目，如导航、功能列表。

```html
<ul>
  <li>苹果</li>
  <li>香蕉</li>
  <li>橙子</li>
</ul>

```

### 有序列表（ol）
用于有顺序的项目，如步骤、排行榜。

```html
<ol>
  <li>第一步：准备材料</li>
  <li>第二步：开始制作</li>
  <li>第三步：完成</li>
</ol>

```

### 嵌套列表
```html
<ul>
  <li>水果
    <ul>
      <li>苹果</li>
      <li>香蕉</li>
    </ul>
  </li>
  <li>蔬菜</li>
</ul>

```

> 💡 **提示**：  
导航菜单通常用 `<ul>` + `<li>` + `<a>` 结构实现。
>

---

## 6. 表格（table/th/td）
### 基本结构
```html
<table>
  <thead>
    <tr>
      <th>姓名</th>
      <th>年龄</th>
      <th>城市</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>张三</td>
      <td>25</td>
      <td>北京</td>
    </tr>
    <tr>
      <td>李四</td>
      <td>30</td>
      <td>上海</td>
    </tr>
  </tbody>
</table>

```

### 表格标签说明：
| 标签 | 用途 |
| --- | --- |
| `<table>` | 定义整个表格 |
| `<thead>` | 表头部分（可选） |
| `<tbody>` | 表体部分（可选，但推荐使用） |
| `<tr>` | 表格行（table row） |
| `<th>` | 表头单元格（加粗居中，有语义） |
| `<td>` | 普通单元格（table data） |


> ✅ **语义优势**：  
使用 `<thead>` 和 `<tbody>` 有助于 CSS 样式控制和可访问性。
>

---

## 7. 表单与输入（form/input/label）
### 基本结构
```html
<form action="/submit" method="post">
  <label>
    用户名：
    <input type="text" name="username" placeholder="请输入用户名">
  </label>
  <label>
    密码：
    <input type="password" name="password">
  </label>
  <label>
    <input type="checkbox" name="remember"> 记住我
  </label>
  <button type="submit">登录</button>
</form>

```

### 常见 input 类型：
| `type` | 用途 | 示例 |
| --- | --- | --- |
| `text` | 单行文本 | `<input type="text">` |
| `password` | 密码输入 | `<input type="password">` |
| `email` | 邮箱输入（自动验证） | `<input type="email">` |
| `number` | 数字输入 | `<input type="number">` |
| `checkbox` | 复选框 | `<input type="checkbox">` |
| `radio` | 单选按钮 | `<input type="radio">` |
| `file` | 文件上传 | `<input type="file">` |
| `date` | 日期选择 | `<input type="date">` |


### 其他表单元素：
```html
<!-- 下拉选择 -->
<select name="city">
  <option value="bj">北京</option>
  <option value="sh">上海</option>
</select>
<!-- 多行文本 -->
<textarea name="message" rows="4">请输入留言</textarea>
<!-- 按钮 -->
<button type="submit">提交</button>
<button type="reset">重置</button>

```

### 重要属性：
+ `name`：提交时的字段名（必需）
+ `placeholder`：输入提示
+ `required`：必填项验证
+ `label`：关联输入项，提升可访问性

---

## 8. 内嵌内容（iframe）
### 基本语法
```html
<iframe src="https://example.com" width="600" height="400" title="嵌入页面"></iframe>

```

### 属性说明：
| 属性 | 说明 |
| --- | --- |
| `src` | 要嵌入的网页地址 |
| `width` / `height` | 设置尺寸 |
| `title` | 描述内容，用于无障碍访问 |
| `sandbox` | 安全沙箱（可选） |
| `allowfullscreen` | 支持全屏（如视频） |


### 常见用途：
+ 嵌入地图（Google Maps）
+ 嵌入视频（YouTube）
+ 嵌入第三方页面（如支付、登录）

> ⚠️ **安全注意**：  
不要随意嵌入不可信的网站，可能带来安全风险。
>

---

## 9. 语义化结构标签（HTML5）
### 现代页面常用结构标签：
```html
<header>    <!-- 页眉：logo、导航 -->
  <h1>网站标题</h1>
  <nav>导航...</nav>
</header>
<main>      <!-- 主要内容 -->
  <article> <!-- 独立内容，如文章 -->
    <h2>文章标题</h2>
    <p>文章内容...</p>
  </article>
  <aside>   <!-- 侧边栏 -->
    <h3>相关推荐</h3>
  </aside>
</main>
<footer>    <!-- 页脚 -->
  <p>&copy; 2024 版权信息</p>
</footer>

```

### 各标签用途总结：
| 标签 | 用途 |
| --- | --- |
| `<header>` | 页面或区块的头部 |
| `<nav>` | 导航链接集合 |
| `<main>` | 页面主要内容（唯一） |
| `<article>` | 可独立分发的内容（文章、帖子） |
| `<section>` | 内容区块（通常有标题） |
| `<aside>` | 附属内容（侧边栏、广告） |
| `<footer>` | 页脚信息 |


> ✅ **优势**：  
语义化标签让代码更清晰，有利于 SEO 和无障碍访问。
>

---

## 10. HTML 阅读技巧总结
### 如何快速理解一个 HTML 页面？
#### 1. 先看整体结构
+ 找 `<header>`、`<main>`、`<footer>` → 理解页面骨架
+ 看 `<nav>` → 了解导航结构

#### 2. 再看内容组织
+ 找 `<section>` 和 `<article>` → 理解内容区块
+ 看 `<h1>`-`<h6>` → 了解信息层级

#### 3. 识别交互元素
+ 找 `<form>` → 了解用户输入功能
+ 找 `<a>` 和 `<button>` → 了解可点击区域
+ 找 `<img>` 和 `<iframe>` → 了解多媒体内容

#### 4. 注意可访问性
+ 检查 `alt`、`label`、`title` 是否完整
+ 看是否有语义化标签

---

## ✅ 本章小结：HTML 核心元素一览
| 类别 | 常用标签 |
| --- | --- |
| **结构** | `html`, `head`, `body`, `header`, `main`, `footer` |
| **文本** | `p`, `h1-h6`, `strong`, `em`, `br`, `hr` |
| **链接** | `a` |
| **图像** | `img` |
| **列表** | `ul`, `ol`, `li` |
| **表格** | `table`, `tr`, `th`, `td`, `thead`, `tbody` |
| **表单** | `form`, `input`, `label`, `button`, `select`, `textarea` |
| **嵌入** | `iframe` |