接下来，我们将共同学习如何从零开始，亲手搭建一个基于 uniapp 的智能内容管理功能的网站。

即使你没有任何编程经验，也完全不用担心，我们会手把手地指导大家完成每一个步骤。



# 学习目标
+ 理解网站是怎么组成的（前端、后端、数据库）。
+ 知道 Uni-app 是做什么的，为什么我们选择它。
+ 在你的电脑上准备好开发工具。
+ 创建你的第一个 Uni-app 项目，看到它运行起来。
+ 了解一个 Uni-app 项目里面都有哪些文件，它们是干什么的。
+ 学会使用 Uni-app 里最基础的“积木”——组件。
+ 学会让你的页面显示会变化的数据（数据绑定）。
+ 学会让你的按钮被点击时做出反应（事件处理）。



# 学习内容与操作步骤
## 理论基础与环境搭建
### 1. 认识网站的“三驾马车”：前端、后端、数据库
想象一下你去餐厅吃饭：

+ **菜单（前端）：** 这是你直接看到并能互动的界面。在网站里，前端就是你在浏览器或手机上看到的页面，比如文字、图片、按钮等等。你点击按钮、输入文字等操作，都发生在前端。
+ **厨房（后端）：** 这里是处理你的“订单”的地方。在网站里，后端就是运行在服务器上的程序，负责处理用户从前端发来的请求，比如保存你发布的文章、查找你要看的内容、或者进行一些复杂的计算。
+ **食材仓库（数据库）：** 这里存储了所有的“食材”，也就是数据。在网站里，数据库就是存放所有信息的地方，比如你的文章内容、用户信息、商品的详细信息等等。

**小结：** 前端负责展示和用户交互，后端负责处理业务逻辑和数据，数据库负责存储数据。它们各司其职，共同构成了一个完整的网站。

我们拿 Java 举例，下面是一个<font style="color:#DF2A3F;">“一锅炖”</font>式的代码，所有的操作都挤在一个 main 函数中。

```java
import java.util.Scanner; // 导入 Scanner 类，用于读取用户输入

/**
 * 该程序不断读取用户输入，并将每行输入倒序输出。
 * 输入 "exit" (不区分大小写) 可以退出程序。
 */
public class ReverseInput {

    public static void main(String[] args) {
        // 步骤 1: 创建 Scanner 对象以读取控制台输入
        // System.in 代表标准输入流 (通常是键盘)
        Scanner scanner = new Scanner(System.in);

        System.out.println("程序已启动。请输入任意文本，程序将倒序输出。");
        System.out.println("输入 'exit' (不区分大小写) 即可退出程序。");

        // 步骤 2: 使用无限循环持续读取用户输入
        while (true) {
            System.out.print("请输入: "); // 提示用户输入

            // 步骤 3: 读取用户输入的整行内容
            String originalInput = scanner.nextLine();

            // 步骤 4: 检查用户是否想退出程序
            // .equalsIgnoreCase() 用于不区分大小写地比较字符串
            if ("exit".equalsIgnoreCase(originalInput)) {
                System.out.println("收到退出指令，程序即将关闭。");
                break; // 跳出 while 循环
            }

            // 步骤 5: 倒序输出用户的输入
            // 5.1 创建一个 StringBuilder 对象，其内容与用户输入相同
            //     StringBuilder 是可变的字符序列，适合进行字符串修改操作
            StringBuilder stringBuilder = new StringBuilder(originalInput);

            // 5.2 使用 StringBuilder 的 reverse() 方法进行原地倒序
            stringBuilder.reverse();

            // 5.3 将倒序后的 StringBuilder 转换回 String 类型
            String reversedOutput = stringBuilder.toString();

            // 步骤 6: 打印倒序后的字符串
            System.out.println("倒序输出: " + reversedOutput);
            System.out.println(); // 打印一个空行，使输出更清晰
        }

        // 步骤 7: 关闭 Scanner 对象，释放系统资源
        // 这段代码只有在循环通过 break 退出后才会执行到
        scanner.close();
        System.out.println("Scanner 已关闭，程序结束。");
    }
}

```



但是稍作修改，会让我们的代码更为简洁：

```java
import java.util.Scanner; // 导入 Scanner 类

/**
 * 该程序演示了简单的逻辑分离：
 * - main 方法负责用户交互（读取输入、打印输出、控制流程）。
 * - reverseString 方法负责核心的字符串倒序逻辑。
 */
public class ReverseInputSeparated {

    /**
     * 核心逻辑函数（"后端"）：接收一个字符串并返回其倒序版本。
     *
     * @param inputString 需要倒序的原始字符串。
     * @return 倒序后的字符串。 如果输入为 null，则返回 null。
     */
    public static String reverseStringLogic(String inputString) {
        // 健壮性考虑：处理 null 输入
        if (inputString == null) {
            return null;
        }
        // 使用 StringBuilder 进行高效的字符串倒序
        return new StringBuilder(inputString).reverse().toString();
    }

    /**
     * 主函数（"前端"交互）：处理用户输入输出和程序流程。
     *
     * @param args 命令行参数（未使用）。
     */
    public static void main(String[] args) {
        // 1. 初始化输入工具
        Scanner scanner = new Scanner(System.in);

        // 2. 显示引导信息
        System.out.println("程序已启动。请输入任意文本，程序将倒序输出。");
        System.out.println("输入 'exit' (不区分大小写) 即可退出程序。");

        // 3. 循环处理用户输入
        while (true) {
            System.out.print("请输入: "); // 提示输入

            // 3.1 读取用户输入
            String originalInput = scanner.nextLine();

            // 3.2 检查退出条件
            if ("exit".equalsIgnoreCase(originalInput)) {
                System.out.println("收到退出指令，程序即将关闭。");
                break; // 退出循环
            }

            // 3.3 调用核心逻辑函数处理数据 ("调用后端")
            String reversedOutput = reverseStringLogic(originalInput);

            // 3.4 显示处理结果
            // 可以增加对 null 的检查，虽然在此场景下 reverseStringLogic 不会返回 null (除非输入就是 null)
            if (reversedOutput != null) {
                System.out.println("倒序输出: " + reversedOutput);
            } else {
                System.out.println("输入为 null，无法处理。"); // 处理 reverseStringLogic 返回 null 的情况
            }
            System.out.println(); // 空行分隔，界面更友好
        }

        // 4. 清理资源
        scanner.close();
        System.out.println("Scanner 已关闭，程序结束。");
    }
}

```



### 2. 认识我们的“秘密武器”：Uni-app
我们选择 Uni-app 来开发网站，主要是因为它的一个超能力：**它可以让我们用一套代码，同时开发出可以在网页、微信小程序、支付宝小程序、甚至是手机 App (iOS 和 Android) 上运行的应用！** 这就大大提高了开发效率，非常适合我们进行快速学习和实践。

而 Uni-app 的**云开发**功能，更是为我们省去了搭建和维护后端服务器的麻烦。它提供了现成的“厨房”和“食材仓库”，我们只需要调用它提供的功能，就可以轻松实现后端和数据库的操作。

### 3. 准备你的开发“工具箱”
现在，我们需要在你的电脑上安装一些必要的工具，才能开始编写代码。

**步骤 3.1：下载和安装 HBuilderX**

HBuilderX 是我们主要的开发工具，它是一个专门为 Uni-app 优化的代码编辑器和集成开发环境。

+ 打开你的浏览器，访问 Uni-app 的官方网站（uni-app.dcloud.net.cn），或者直接在搜索引擎搜索“HBuilderX 下载”。
+ 进入下载页面，找到适合你电脑操作系统的版本（Windows、macOS）。**建议下载带有“App 开发”或“Uni-app 插件”的版本，功能更全。**
+ 下载完成后，找到下载的文件（通常是一个安装包或压缩文件）。
+ 双击安装包，按照屏幕上的提示进行安装。通常只需要一直点击“下一步”或“同意”即可。如果你下载的是压缩文件，解压到你喜欢的目录，然后找到里面的 HBuilderX.exe (Windows) 或 HBuilderX.app (macOS) 运行即可。

**步骤 3.2：安装 Node.js (如果你的电脑上还没有)**

Uni-app 的开发需要 Node.js 环境。大部分前端开发都会用到它。

+ 打开你的浏览器，在搜索引擎搜索“Node.js 下载”。
+ 进入 Node.js 的官方网站（nodejs.org），下载适合你电脑操作系统的**LTS 版本**（长期支持版本，比较稳定）。
+ 下载完成后，双击安装包，按照提示进行安装。安装过程中，**非常重要的一步是确保勾选了“Add to PATH”选项**，这样你才能在命令行里直接使用 Node.js。其他选项通常保持默认即可。

**步骤 3.3：验证安装是否成功**

安装完成后，我们需要确认 Node.js 和 npm (Node.js 的包管理器，安装 Node.js 时会自动安装) 是否安装成功并且可以在命令行中使用。

+ 打开你电脑的命令行工具：
    - **Windows：** 按下 `Win + R` 键，输入 `cmd` 或 `powershell`，然后按回车。
    - **macOS：** 打开“启动台”或在 Spotlight 搜索中搜索“终端”，然后打开。
+ 在命令行中输入：

```bash
node -v
```

然后按回车。你应该会看到 Node.js 的版本号，例如 `v18.17.1`。

+ 接着输入：

```bash
npm -v
```

然后按回车。你应该会看到 npm 的版本号，例如 `9.6.7`。

如果都能看到版本号，恭喜你！你的开发环境已经准备就绪了。如果出现错误，检查一下安装过程是否有遗漏，或者搜索一下具体的错误信息。

### 4. 你的第一个 Uni-app 项目：Hello Uni-app!


`<font style="color:rgb(233, 105, 0);">uni-app</font>`<font style="color:rgb(44, 62, 80);"> 是</font>`<font style="color:rgb(233, 105, 0);">DCloud</font>`<font style="color:rgb(44, 62, 80);">公司开发的、 使用 </font>[<font style="color:rgb(66, 185, 131);">Vue.js</font>](https://vuejs.org/)<font style="color:rgb(44, 62, 80);"> 的框架，开发者编写一套代码，可发布到iOS、Android、Web（响应式）、以及各种小程序（微信/支付宝/百度/头条/飞书/QQ/快手/钉钉/淘宝）、快应用等多个平台。</font>

`<font style="color:rgb(233, 105, 0);">DCloud</font>`<font style="color:rgb(44, 62, 80);">拥有900万开发者、数百万应用、12亿手机端月活用户、数千款uni-app插件、70+微信/qq群。阿里小程序工具官方内置uni-app（</font>[<font style="color:rgb(66, 185, 131);">详见</font>](https://opendocs.alipay.com/mini/ide/overview)<font style="color:rgb(44, 62, 80);">），腾讯课堂官方为uni-app录制培训课程（</font>[<font style="color:rgb(66, 185, 131);">详见</font>](https://ask.dcloud.net.cn/article/35640)<font style="color:rgb(44, 62, 80);">），开发者可以放心选择。</font>

`<font style="color:rgb(233, 105, 0);">uni-app</font>`<font style="color:rgb(44, 62, 80);">在手，做啥都不愁。即使不跨端，</font>`<font style="color:rgb(233, 105, 0);">uni-app</font>`<font style="color:rgb(44, 62, 80);">也是很好的小程序开发框架（</font>[<font style="color:rgb(66, 185, 131);">详见</font>](https://ask.dcloud.net.cn/article/35947)<font style="color:rgb(44, 62, 80);">）、App跨平台框架、H5开发框架。不管领导安排什么样的项目，你都可以快速交付，不需要转换开发思维、不需要更改开发习惯</font>

<font style="color:rgb(44, 62, 80);"></font>

`<font style="color:rgb(233, 105, 0);">uni-app</font>`<font style="color:rgb(44, 62, 80);">实现了一套代码，同时运行到多个平台；</font>

<font style="color:rgb(44, 62, 80);">如下图所示，一套代码，同时运行到iOS模拟器、Android模拟器、web、微信开发者工具、支付宝小程序Studio、百度开发者工具、抖音开发者工具、QQ开发者工具（底部每个终端选项卡，代表1个终端模拟器）：</font>

![](https://cdn.nlark.com/yuque/0/2025/png/26735479/1745479111691-1f726d57-a80d-4215-9a22-c6c728b17f3a.png)

<font style="color:rgb(44, 62, 80);">实际运行效果如下（点击图片可放大）：</font>

![](https://cdn.nlark.com/yuque/0/2025/png/26735479/1745479109191-1e30345e-0327-431e-8f68-1f50d3f54a43.png)





现在，让我们用 HBuilderX 创建一个全新的 Uni-app 项目。

**步骤 4.1：创建项目**

+ 打开 HBuilderX。
+ 点击菜单栏的 **“文件” -> “新建” -> “项目”**。
+ 在弹出的窗口中，选择 **“Uni-app”**。
+ 在“项目名称”框里，输入一个你喜欢的项目名称，比如 `my-first-uniapp`。
+ 选择一个你想把项目文件存放在哪个文件夹里。
+ 在“模板”选项中，选择 **“默认模板”**。
+ 点击窗口右下角的 **“创建”** 按钮。

HBuilderX 会自动为你生成项目文件，并在左侧的“项目管理器”中打开你的新项目。

**步骤 4.2：运行你的项目**

创建好项目后，我们来看看它长什么样！

+ 在“项目管理器”中，找到 `pages` 文件夹，展开它，你会看到一个 `index` 文件夹，再展开，里面有一个 `index.vue` 文件。这个文件就是我们项目的首页代码。
+ 点击菜单栏的 **“运行” -> “运行到浏览器”**。
+ HBuilderX 会弹出一个子菜单，列出你电脑上安装的浏览器。**选择一个你常用的浏览器（比如 Chrome、Firefox）**。

HBuilderX 会启动一个本地的开发服务器，并在你选择的浏览器中自动打开一个新标签页。你应该会看到一个非常简单的页面，上面可能写着“Hello uni-app”。

**恭喜！这是你亲手创建并运行的第一个 Uni-app 项目！** 以后我们在编写代码后，都可以用这种方式来实时查看效果。

### 5. 初识 Uni-app 项目结构
一个 Uni-app 项目就像一个有组织的家，每个房间都有自己的用途。我们简单了解一下项目的“骨架”，方便以后找到对应的文件。

在 HBuilderX 左侧的“项目管理器”里，你会看到类似这样的目录结构：

```plain
├── components       // 存放可重用的自定义组件
├── pages            // 存放网站的所有页面
│   └── index
│       └── index.vue // 首页代码
├── static         // 存放静态资源（图片、字体等）
├── unicloud       // Uni-app 云开发相关的代码（后面会用到）
├── App.vue        // 应用的根组件，全局样式、生命周期等
├── main.js        // 应用的入口文件
├── manifest.json  // 应用的配置文件（名称、图标、权限等）
├── pages.json     // 页面路由配置文件（页面路径、窗口样式等）
└── ...其他一些文件
```

**重点关注的几个文件和目录：**

+ `pages`** 目录：** 你创建的每一个页面（比如首页、文章详情页、发布页面）的代码都会放在这里。每个页面通常是一个 `.vue` 文件。
+ `pages.json`** 文件：** 这个文件非常重要！它告诉 Uni-app 你的项目有哪些页面，每个页面的地址是什么，以及页面的窗口样式（比如顶部导航栏的颜色、标题文字）。当你新建页面后，需要在这个文件里注册。
+ `manifest.json`** 文件：** 你的应用的“身份证”。在这里你可以设置应用的名字、图标、版本号等等。
+ `App.vue`** 文件：** 这个文件是整个 Uni-app 应用的入口点之一，你可以在这里设置一些全局通用的样式或者监听应用的生命周期事件。

**不用急着完全记住所有文件，随着我们开发的深入，你会慢慢熟悉它们的作用。现在，只需要知道页面的代码主要在 **`pages`** 里，配置信息在 **`manifest.json`** 和 **`pages.json`** 里就可以了。**

---

## 组件使用、数据绑定与事件处理
### 6. 使用 Uni-app 的基本“积木”——组件
Uni-app 提供了很多内置的组件，它们是构成页面的基本元素，就像我们搭积木一样使用它们。

打开 `pages/index/index.vue` 文件。在 `<template>` 标签里面，我们可以编写页面的结构代码。

**步骤 6.1：认识和使用 View 和 Text 组件**

+ `view`**：** 可以理解为一个“容器”，用来包裹其他组件，类似于网页开发中的 `<div>` 标签。
+ `text`**：** 用来显示文本内容，类似于网页开发中的 `<span>` 或 `<p>` 标签。**注意：在 Uni-app 里，纯文本内容通常需要放在 **`<text>`** 组件里。**

在 `index.vue` 的 `<template>` 标签里，把原来的内容替换成下面的代码：

```html
<template>
  <view>
    <text>这是一段使用 text 组件显示的文字。</text>
    <view>
      <text>这段文字在一个 view 容器里。</text>
    </view>
  </view>
</template>

```

保存文件 (Ctrl + S 或 Cmd + S)。如果你的项目还在运行中，浏览器中的页面会自动刷新，你应该能看到这两段文字。

**步骤 6.2：使用 Button 组件**

+ `button`**：** 就是一个按钮。

在刚才的代码下方，添加一个按钮：

```html
<template>
  <view>
    <text>这是一段使用 text 组件显示的文字。</text>
    <view>
      <text>这段文字在一个 view 容器里。</text>
    </view>
    <button>这是一个按钮</button>
  </view>
</template>

```

保存后查看效果，页面上多了一个按钮。

**步骤 6.3：使用 Input 组件**

+ `input`**：** 用户输入框，用来接收用户输入的内容。

在按钮下方，添加一个输入框：

```html
<template>
  <view>
    <text>这是一段使用 text 组件显示的文字。</text>
    <view>
      <text>这段文字在一个 view 容器里。</text>
    </view>
    <button>这是一个按钮</button>
    <input placeholder="请在这里输入内容" />
  </view>
</template>

```

保存后查看效果，页面上多了一个输入框，并且有灰色的提示文字“请在这里输入内容”。`placeholder` 属性就是用来设置提示文字的。

**练习：** 自己在页面上多加几个不同的组件，比如再加几个 `text` 和 `view`，试试看它们是如何排列的。

### 7. 让你的页面“活”起来：数据绑定
很多时候，页面上的内容不是固定的，而是需要根据数据来变化的，比如显示用户的名字、文章的标题等。数据绑定可以帮助我们实现这一点。

在 Uni-app (基于 Vue.js) 中，我们通常把需要变化的数据存放在 `<script>` 标签里的 `data` 对象中。

**步骤 7.1：在 data 中定义数据**

在 `index.vue` 文件的 `<script>` 标签里，添加以下代码（如果已经有 `export default {}`，就直接在里面添加 `data()` 方法）：

```javascript
<script>
  export default {
    data() {
      return {
        // 在这里定义你的数据变量
        greeting: '你好，世界！',
        siteName: '我的智能内容平台'
      }
    }
  }
</script>

```

这里我们在 `data` 里定义了两个数据变量：`greeting` 和 `siteName`，并给了它们初始值。

**步骤 7.2：在页面中使用数据：插值语法 {{ }}**

现在，我们把页面上固定显示的文字，替换成 `data` 里定义的变量。使用 `{{ 变量名 }}` 这样的语法就可以了。

修改 `<template>` 标签里的代码：

```html
<template>
  <view>
    <text>{{ greeting }}</text>
    <view>
      <text>欢迎来到：{{ siteName }}</text>
    </view>
    <button>这是一个按钮</button>
    <input placeholder="请在这里输入内容" />
  </view>
</template>

```

保存后查看效果，你会发现页面上显示的内容变成了 `data` 里对应变量的值。

**原理：** 当 `data` 里的数据发生变化时，Uni-app 会自动更新页面上使用了这个数据的地方，非常方便！

**练习：** 在 `data` 里多添加一些变量（比如你的名字、今天的日期），并在页面上显示出来。

### 8. 响应用户的操作：事件处理
网站不仅仅是用来展示内容的，还需要和用户进行交互。比如，当用户点击按钮时，我们希望执行一些操作。这就是事件处理。

我们可以给组件添加事件监听器，当特定的事件发生时，执行我们定义的函数。最常见的事件就是 `@click`，表示鼠标点击事件。

**步骤 8.1：在 methods 中定义函数**

在 `index.vue` 文件的 `<script>` 标签里，添加 `methods` 对象，用于存放你要执行的函数。在刚才的 `data` 下面添加：

```javascript
<script>
  export default {
    data() {
      return {
        greeting: '你好，世界！',
        siteName: '我的智能内容平台',
        buttonMessage: '点击我，看文字变化！'
      }
    },
    methods: {
      // 在这里定义你的函数
      changeText() {
        // 当这个函数被调用时，改变 greeting 变量的值
        this.greeting = '文字已经成功改变了！';
        this.buttonMessage = '文字已变化';
        // 你也可以在开发者工具的控制台输出信息，方便调试
        console.log('按钮被点击了！');
      }
    }
  }
</script>

```

我们在 `methods` 中定义了一个名为 `changeText` 的函数，它会修改 `data` 中的 `greeting` 和 `buttonMessage` 变量。`this` 指向当前页面的实例，所以我们可以通过 `this.变量名` 来访问和修改 `data` 中的数据。`console.log()` 可以在浏览器开发者工具的“Console”选项卡中看到输出的信息。

**步骤 8.2：给组件添加事件监听**

现在，我们给按钮添加 `@click` 事件监听，让它在被点击时调用 `changeText` 函数。同时，我们也把按钮上的文字用数据绑定来控制。

修改 `<template>` 标签里的按钮代码：

```html
<template>
  <view>
    <text>{{ greeting }}</text>
    <view>
      <text>欢迎来到：{{ siteName }}</text>
    </view>
    <!-- 给按钮添加 @click 事件监听，调用 changeText 函数 -->
    <button @click="changeText">{{ buttonMessage }}</button>
    <input placeholder="请在这里输入内容" />
  </view>
</template>

```

保存后查看效果。现在，当你点击按钮时，上面的文字和按钮上的文字都会发生变化！同时，打开浏览器的开发者工具（通常按 F12 键，然后切换到“Console”选项卡），你会看到“按钮被点击了！”这条输出信息。

**练习：** 尝试给其他的组件也添加事件监听，比如给 `view` 添加 `@click` 事件。在 `methods` 中定义新的函数，让它们在事件触发时执行不同的操作。

### 9. 完成你的第一个小项目：欢迎页面
是时候运用今天学到的知识，完成一个简单的小项目了！

#### 项目要求
创建一个简单的欢迎页面，包含以下内容：

1. 一个标题，显示“欢迎来到我的智能网站”。
2. 一段文字，显示一段欢迎信息。
3. 一个按钮，文字是“点击查看惊喜”。
4. 当你点击按钮时，那段欢迎信息和按钮上的文字会发生变化。

#### 动手操作
+ 继续在 `pages/index/index.vue` 文件里修改代码。
+ 在 `<script>` 标签的 `data` 里定义标题文字、欢迎信息文字和按钮文字的变量。
+ 在 `<script>` 标签的 `methods` 里定义一个函数，用来改变欢迎信息和按钮文字变量的值。
+ 在 `<template>` 标签里，使用 `view`, `text`, `button` 组件来构建页面结构。
+ 使用 `{{ }}` 将 `data` 里的变量绑定到页面上。
+ 使用 `@click` 给按钮添加事件监听，调用你在 `methods` 中定义的函数。
+ （可选）在 `<style>` 标签里，给页面和文字添加一些简单的样式（比如居中、改变字体大小）。

#### 参考结构
> #### 你可以根据自己的想法进行调整

```html
<template>
  <view class="welcome-page">
    <text class="page-title">{{ pageTitle }}</text>
    <text class="welcome-text">{{ welcomeMessage }}</text>
    <button @click="handleButtonClick">{{ buttonLabel }}</button>
  </view>
</template>
<script>
  export default {
    data() {
      return {
        pageTitle: '欢迎来到我的智能网站',
        welcomeMessage: '你好，很高兴你来到这里！',
        buttonLabel: '点击查看惊喜'
      }
    },
    methods: {
      handleButtonClick() {
        // 修改这里的代码，让文字变化
        this.welcomeMessage = '哇！你发现了隐藏信息！感谢你的支持！';
        this.buttonLabel = '惊喜已出现';
      }
    }
  }
</script>
<style>
  /* 在这里添加样式 */
  .welcome-page {
    display: flex; /* 使用 Flexbox 布局 */
    flex-direction: column; /* 子元素垂直排列 */
    align-items: center; /* 子元素水平居中 */
    justify-content: center; /* 子元素垂直居中 */
    padding: 20px; /* 内边距 */
    min-height: 100vh; /* 页面高度至少为视口高度 */
  }

  .page-title {
    font-size: 28px; /* 字体大小 */
    font-weight: bold; /* 字体加粗 */
    margin-bottom: 20px; /* 底部外边距 */
  }

  .welcome-text {
    font-size: 16px;
    margin-bottom: 30px;
    text-align: center; /* 文字居中 */
  }

  button {
    width: 200px; /* 按钮宽度 */
  }
</style>

```

**完成后：** 在浏览器中运行你的项目，看看你亲手搭建的第一个页面吧！可以尝试修改代码，比如改变文字内容、颜色、大小等等。

****

# 总结
今天我们从零开始，搭建了开发环境，创建了第一个 Uni-app 项目，并学习了 Uni-app 最基础的组件、数据绑定和事件处理。你已经成功迈出了网站开发的第一步！不要小看这些基础知识，它们是构建更复杂功能的基础。

**如果遇到任何问题，不要卡住！** 可以查阅 Uni-app 的官方文档，或者把你的问题记录下来，我们会在答疑环节一起解决。

明天，我们将学习如何在不同页面之间跳转，以及如何展示列表数据，为我们后续开发内容列表页面做准备！

祝你学习愉快！期待看到你完成的欢迎页面！