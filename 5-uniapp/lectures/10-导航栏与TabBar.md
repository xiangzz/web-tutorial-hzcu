同学们，一个好的应用除了功能完善、界面美观之外，清晰的导航结构也是至关重要的。

用户需要知道自己在应用的哪个位置，以及如何前往其他功能模块。

今天，我们将学习 Uni-app 中用于构建导航的两个重要组成部分：顶部的导航栏和底部的 TabBar。



**第十天的学习目标：**

完成今天的学习，你将能够：

+ 了解 Uni-app 的顶部导航栏的配置方式。
+ 学习如何在 `pages.json` 文件中全局配置导航栏。
+ 学习如何在单个页面的 `.vue` 文件中局部配置导航栏。
+ 了解 Uni-app 的底部 TabBar 的配置方式。
+ 学会如何在 `pages.json` 文件中配置底部 TabBar，包括 TabBar 的样式、图标和页面路径。
+ 理解配置导航栏和 TabBar 对页面生命周期的影响。
+ 为我们的智能内容管理平台添加底部 TabBar，并在不同页面之间进行切换。

**第十天的学习内容与操作步骤：**

**上午：配置顶部导航栏**

Uni-app 的顶部导航栏可以通过两种方式配置：全局配置和页面配置。全局配置在 `pages.json` 中进行，对所有页面生效；页面配置也在 `pages.json` 中进行，只对指定页面生效，且优先级高于全局配置。

**1. 全局配置顶部导航栏**

打开项目根目录下的 `pages.json` 文件。这是一个 JSON 格式的文件，用于配置整个 Uni-app 项目的页面路径、窗口样式、顶部导航、底部 TabBar 等。

在 `pages.json` 的根层级，有一个 `globalStyle` 字段，用于配置应用的全局样式，包括全局导航栏的样式。

```json
{
    "pages": [
        //pages数组中第一项表示应用启动页，参考：https://uniapp.dcloud.io/collocation/pages
        {
            "path": "pages/index/index",
            "style": {
                "navigationBarTitleText": "文章列表" // 首页导航栏标题
            }
        }, {
            "path": "pages/articleDetail/articleDetail",
            "style": {
                "navigationBarTitleText": "文章详情" // 详情页导航栏标题
            }

        }, {
            "path": "pages/addArticle/addArticle",
            "style": {
                "navigationBarTitleText": "添加文章" // 添加页导航栏标题
            }
        }, {
            "path": "pages/editArticle/editArticle",
            "style": {
                "navigationBarTitleText": "修改文章" // 修改页导航栏标题
            }
        }
    ],
    "globalStyle": {
        "navigationBarTextStyle": "white", // 导航栏标题和按钮颜色，可选 black/white
        "navigationBarTitleText": "Uni-app 云开发CMS", // 全局导航栏标题，会被页面自己的 navigationBarTitleText 覆盖
        "navigationBarBackgroundColor": "#007AFF", // 导航栏背景颜色
        "backgroundColor": "#F8F8F8" // 页面背景颜色
    },
    "uniIdRouter": {} // 其他配置，如 uni-id 路由
}
```

**代码解释：**

+ `globalStyle` 对象是全局样式配置。
+ `navigationBarTextStyle`：设置导航栏标题和按钮文字的颜色，通常设置为 `black` 或 `white`，以配合导航栏背景颜色。
+ `navigationBarTitleText`：设置全局的导航栏标题。请注意，如果页面自己的 `style` 中也设置了 `navigationBarTitleText`，则页面自己的标题会覆盖全局标题。
+ `navigationBarBackgroundColor`：设置导航栏的背景颜色。
+ `backgroundColor`：设置页面的背景颜色。

在上面的 `pages` 数组中，我们也为每个页面单独配置了 `navigationBarTitleText`。这样，当我们进入不同页面时，导航栏会显示该页面特有的标题。

保存 `pages.json` 文件。运行或刷新应用，你会看到顶部导航栏的颜色和标题已经根据配置发生了变化。

**2. 页面配置顶部导航栏**

页面配置的导航栏样式优先级高于全局配置。我们已经在 `pages` 数组中为每个页面配置了 `navigationBarTitleText`，这就是页面配置导航栏标题的一个例子。

除了标题，你还可以在页面的 `style` 中配置其他导航栏属性，例如：

```json
{
    "pages": [
        //... 其他页面
        {
            "path": "pages/index/index",
            "style": {
                "navigationBarTitleText": "文章列表",
                "navigationBarBackgroundColor": "#FF0000", // 首页导航栏背景色设置为红色，覆盖全局设置
                "enablePullDownRefresh": true // 允许首页下拉刷新
            }
        }
        //... 其他页面
    ],
    "globalStyle": {
        "navigationBarTextStyle": "white",
        "navigationBarTitleText": "Uni-app 云开发CMS",
        "navigationBarBackgroundColor": "#007AFF", // 全局背景色是蓝色
        "backgroundColor": "#F8F8F8"
    },
    "uniIdRouter": {}
}
```

在上面的例子中，首页的导航栏背景色被设置为红色，它会覆盖 `globalStyle` 中设置的蓝色背景色。

**注意：** 并非所有导航栏属性都可以在页面 `style` 中配置，具体的支持情况请查阅 Uni-app 官方文档。通常，页面的 `style` 主要用于配置页面的标题、是否启用下拉刷新等。导航栏的返回按钮通常是 Uni-app 自动管理的，当你使用 `uni.navigateTo` 跳转到下一页时，下一页的导航栏会自动出现返回按钮。

**下午：配置底部 TabBar**

底部 TabBar 是移动应用中非常常见的导航模式，它允许用户在几个主要的页面之间快速切换。 Uni-app 的 TabBar 只能在 `pages.json` 中进行全局配置，且最多只能配置 5 个 Tab。

**3. 配置底部 TabBar**

**步骤 3.1：打开 **`pages.json`** 文件**

定位到项目根目录下的 `pages.json`。

**步骤 3.2：添加 **`tabBar`** 字段**

在 `pages.json` 的根层级，添加一个 `tabBar` 字段。`tabBar` 是一个对象，包含 TabBar 的整体样式和各个 Tab 项的配置。

```json
{
    "pages": [
        //pages数组中第一项表示应用启动页，参考：https://uniapp.dcloud.io/collocation/pages
        {
            "path": "pages/index/index",
            "style": {
                "navigationBarTitleText": "文章列表"
                // 首页不再允许下拉刷新，因为 TabBar 页面通常不适合下拉刷新
                // "enablePullDownRefresh": true
            }
        }, {
            "path": "pages/articleDetail/articleDetail",
            "style": {
                "navigationBarTitleText": "文章详情"
            }

        }, {
            "path": "pages/addArticle/addArticle",
            "style": {
                "navigationBarTitleText": "添加文章"
            }
        }, {
            "path": "pages/editArticle/editArticle",
            "style": {
                "navigationBarTitleText": "修改文章"
            }
        },
        // 新增一个用于 TabBar 的页面，例如一个“我的”页面
        {
            "path": "pages/my/my",
            "style": {
                "navigationBarTitleText": "我的"
            }
        }
    ],
    "globalStyle": {
        "navigationBarTextStyle": "white",
        "navigationBarTitleText": "Uni-app 云开发CMS",
        "navigationBarBackgroundColor": "#007AFF",
        "backgroundColor": "#F8F8F8"
    },
    "tabBar": {
        "color": "#7A7E83", // TabBar 默认文字颜色
        "selectedColor": "#007AFF", // TabBar 选中文字颜色
        "backgroundColor": "#F8F8F8", // TabBar 背景颜色
        "borderStyle": "black", // TabBar 上边框颜色，可选 white/black
        "list": [ // TabBar 的 Tab 项列表，最多 5 个
            {
                "pagePath": "pages/index/index", // Tab 对应的页面路径
                "text": "首页", // Tab 显示的文字
                "iconPath": "static/tabs/home.png", // Tab 未选中时的图标路径 (相对根目录)
                "selectedIconPath": "static/tabs/home-active.png" // Tab 选中时的图标路径 (相对根目录)
            },
            {
                "pagePath": "pages/my/my", // Tab 对应的页面路径
                "text": "我的", // Tab 显示的文字
                "iconPath": "static/tabs/my.png", // Tab 未选中时的图标路径
                "selectedIconPath": "static/tabs/my-active.png" // Tab 选中时的图标路径
            }
        ]
    },
    "uniIdRouter": {}
}
```

**代码解释：**

+ `tabBar` 是一个对象，包含整个 TabBar 的配置。
+ `color`：设置 TabBar 中 Tab 项的文字默认颜色。
+ `selectedColor`：设置 TabBar 中 Tab 项的文字选中颜色。
+ `backgroundColor`：设置 TabBar 的背景颜色。
+ `borderStyle`：设置 TabBar 上边框的颜色，用于分隔 TabBar 和页面内容。
+ `list`：这是一个数组，每个元素代表一个 Tab 项。每个 Tab 项是一个对象，包含以下属性：
    - `pagePath`：**必填**，当前 Tab 项对应的页面路径。**这个路径必须在 **`pages`** 数组中定义过。**
    - `text`：**必填**，Tab 项的文字。
    - `iconPath`：**必填**，Tab 项未选中时的图标路径。**路径是相对于项目根目录的。**
    - `selectedIconPath`：**必填**，Tab 项选中时的图标路径。

**步骤 3.3：准备 TabBar 图标**

你需要准备 TabBar 使用的图标文件，并将其放置在项目根目录下的 `static` 文件夹中（或者其他你指定的路径）。为了适配不同分辨率的设备，建议提供两套图标：普通状态图标和选中状态图标。

例如，你可以在项目根目录下创建 `static/tabs` 文件夹，并将准备好的 `home.png`、`home-active.png`、`my.png`、`my-active.png` 等图标文件放入其中。

**注意：** 图标文件的格式通常为 PNG，建议尺寸适中，方便 Uni-app 进行缩放。

**步骤 3.4：创建 TabBar 对应的页面**

`tabBar` 中 `list` 字段里配置的 `pagePath` 对应的页面必须在 `pages` 数组中定义过。我们配置了 `pages/index/index` 和 `pages/my/my`。`pages/index/index` 已经存在，我们需要创建一个简单的 `pages/my/my` 页面。

+ 在 HBuilderX 中，右键点击 `pages` 文件夹，选择 **“新建页面”**，输入页面名称 `my`。

打开 `pages/my/my.vue` 文件，简单添加一些内容：

```html
<template>
  <view class="container">
    <text class="page-title">我的页面</text>
    <text>这里是“我的”功能模块的内容。</text>
    <!-- 可以在这里添加个人中心、设置等内容 -->
  </view>
</template>
<script>
  export default {
    data() {
      return {

      }
    },
    methods: {

    }
  }
</script>
<style>
  .container {
    padding: 20px;
    text-align: center;
  }
  .page-title {
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 15px;
  }
</style>

```

保存 `my.vue` 文件。

**步骤 3.5：在浏览器中测试底部 TabBar**

1. 运行或刷新你的应用。
2. 如果配置正确，你会在应用底部看到一个 TabBar，包含“首页”和“我的”两个 Tab 项。
3. 点击不同的 Tab 项，观察页面是否能在首页和我的页面之间切换。注意，Tab 页面之间的切换不会销毁页面实例，而是隐藏/显示，这对于保持页面状态和性能有好处。

**重要概念：Tab 页面与非 Tab 页面的区别**

+ **Tab 页面：** 在 `tabBar.list` 中配置的页面就是 Tab 页面。 Tab 页面之间的切换使用 `uni.switchTab` 方法，它不会销毁页面实例，只进行显示/隐藏。
+ **非 Tab 页面：** 不在 `tabBar.list` 中配置的页面就是非 Tab 页面，例如我们的文章详情页、添加文章页、修改文章页。这些页面之间的跳转使用 `uni.navigateTo`、`uni.redirectTo` 等方法，跳转到新页面时会销毁当前页面（除了 `navigateTo` 会将当前页压入栈）。

**这带来了一个重要的区别：** Tab 页面通常需要使用 `onShow` 生命周期钩子来在页面重新显示时更新数据，因为 `onLoad` 只会在页面第一次加载时执行。而非 Tab 页面每次使用 `navigateTo` 进入时都会触发 `onLoad`。我们在前面优化首页和详情页时，已经在 `onShow` 中添加了数据加载逻辑，这对于它们成为 Tab 页面后能够及时更新数据非常重要。

**4. TabBar 与页面跳转**

+ **跳转到 Tab 页面：** 必须使用 `uni.switchTab({ url: '/pages/xxx/xxx' })` 方法。 `switchTab` 不能传递参数。
+ **跳转到非 Tab 页面：** 可以使用 `uni.navigateTo({ url: '/pages/xxx/xxx?param=...' })`、`uni.redirectTo({...})`、`uni.reLaunch({...})` 等方法。

在我们的应用中：

+ 在详情页点击“修改文章”按钮，跳转到修改页，应该继续使用 `uni.navigateTo`。
+ 在添加文章页添加成功后，返回列表页（首页），可以使用 `uni.navigateBack`，它会返回到堆栈中的上一个页面，如果上一个页面是首页且首页是 Tab 页面，Uni-app 会自动切换到首页 Tab。

**第十天总结：**

今天我们学习了 Uni-app 中至关重要的导航配置：顶部导航栏和底部 TabBar。通过在 `pages.json` 文件中进行简单的配置，我们就能够为应用添加清晰的视觉导航，并实现页面之间的切换。理解 Tab 页面与非 Tab 页面的区别以及相应的跳转方法是 Uni-app 开发中的基础。

通过今天的学习，我们的智能内容管理平台不仅功能完善，界面也通过 Uni-ui 和基础样式进行了一定程度的美化，并且拥有了用户友好的底部导航。

**课后作业：**

+ 尝试修改 `pages.json` 中 `tabBar` 的样式，比如改变选中颜色、背景颜色等，看看效果。
+ 尝试为“我的”页面添加一些基本内容，比如显示用户头像、用户名等（虽然我们还没有用户系统，可以先用占位符代替）。
+ 思考：如果我们想从详情页跳转到“我的”页面，应该使用哪个跳转方法？为什么？（答案是 `uni.switchTab`，因为“我的”页面是 Tab 页面）
+ 查阅 Uni-app 官方文档中关于 [pages.json 配置](https://uniapp.dcloud.net.cn/collocation/pages.html) 的详细说明，了解更多可以配置的属性，比如顶部导航栏的自定义按钮、页面滚动设置等。

明天，我们将继续提升用户体验，学习如何添加上拉加载更多和下拉刷新功能，让我们的列表页更加完善。

请继续保持您的学习热情！如果您在今天的学习中有任何疑问或遇到困难，请随时提出，我会提供帮助。