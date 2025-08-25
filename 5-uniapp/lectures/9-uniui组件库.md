同学们，前一天我们学习了如何使用 Uni-app 的内置组件来优化列表和表单。今天，我们将把目光投向 Uni-ui 组件库。Uni-ui 是 DCloud 官方推出的，一套符合 Uni-app 规范的组件库，它提供了比内置组件更丰富的样式和功能，可以帮助我们快速构建出更美观、更专业的应用界面。

**第九天的学习目标：**

完成今天的学习，你将能够：

+ 了解 Uni-ui 组件库的特点和优势。
+ 学会如何在 Uni-app 项目中安装和引入 Uni-ui。
+ 使用 Uni-ui 的组件来替换或增强我们现有页面的元素，例如使用更漂亮的按钮、卡片式列表等。
+ 进一步优化文章详情页的显示效果。
+ 学习一些基本的 CSS 布局和美化技巧，让页面看起来更协调。

**第九天的学习内容与操作步骤：**

**上午：安装 Uni-ui 并优化首页列表**

首先，我们需要在项目中安装 Uni-ui 库。安装完成后，我们就可以在首页的文章列表页中使用 Uni-ui 的组件来替换掉部分 `uni-list` 和 `uni-list-item`，或者直接使用 Uni-ui 提供的卡片组件来展示文章列表。

**1. 安装 Uni-ui 组件库**

安装 Uni-ui 最推荐的方式是通过 npm 或 yarn。

**步骤 1.1：打开项目终端**

在 HBuilderX 中，打开你的项目。在顶部菜单栏选择 **“运行(R)” -> “终端(T)” -> “新建终端”**。

**步骤 1.2：安装 Uni-ui**

在终端中输入以下命令并回车：

```bash
npm install @dcloudio/uni-ui
```

或者使用 yarn (如果你安装了 yarn):

```bash
yarn add @dcloudio/uni-ui
```

等待安装完成。安装成功后，你会在项目根目录的 `node_modules` 文件夹中看到 `@dcloudio/uni-ui` 目录。

**2. 在首页引入 Uni-ui 组件并进行优化**

 Uni-ui 组件的使用方式有两种：**按需引入**和**全局引入**。按需引入可以减少打包体积，全局引入则更方便，无需在每个页面都导入。对于初学者，我们先尝试按需引入。

**步骤 2.1：打开 **`pages/index/index.vue`** 文件**

定位到 `pages/index/index.vue`。

**步骤 2.2：在 **`<script>`** 标签中引入需要的 Uni-ui 组件**

我们将使用 `uni-card` 组件来展示文章列表项，它提供了卡片式的布局和阴影效果，比简单的列表项更具视觉冲击力。

```html
<script>
  // 引入 uni-card 组件
  import uniCard from '@dcloudio/uni-ui/lib/uni-card/uni-card.vue'
  // 如果还想使用 uni-list，也需要引入
  // import uniList from '@dcloudio/uni-ui/lib/uni-list/uni-list.vue'
  // import uniListItem from '@dcloudio/uni-ui/lib/uni-list-item/uni-list-item.vue'


  export default {
    // 在 components 选项中注册引入的组件
    components: {
      uniCard,
      // uniList,
      // uniListItem
    },
    data() {
      return {
        pageTitle: '欢迎来到我的智能网站',
        welcomeMessage: '你好，很高兴你来到这里！',
        articleList: [],
        loading: true
      }
    },
    onLoad() {
      console.log('页面加载完成，开始获取文章列表...');
      this.getArticleList();
    },
    onShow() {
        console.log('页面显示，重新获取文章列表以显示最新数据...');
        this.getArticleList();
    },
    methods: {
      async getArticleList() {
        this.loading = true;
        const db = uniCloud.database();

        try {
          const res = await db.collection('articles').orderBy('date', 'desc').get();

          console.log('获取文章列表成功：', res);
          this.articleList = res.result.data || [];
          console.log('文章列表数据已更新:', this.articleList);

        } catch (e) {
          console.error('获取文章列表失败：', e);
          uni.showToast({
            title: '加载文章列表失败',
            icon: 'none'
          });
        } finally {
          this.loading = false;
        }
      },
      // 函数：用于跳转到文章详情页并传递文章 ID
      goToArticleDetail(articleId) {
        console.log('点击文章卡片，准备跳转到详情页，文章ID:', articleId);
        uni.navigateTo({
          url: '/pages/articleDetail/articleDetail?id=' + articleId
        });
      },
      goToAddArticle() {
          console.log('点击添加新文章按钮，准备跳转到添加页面');
          uni.navigateTo({
              url: '/pages/addArticle/addArticle'
          });
      }
    }
  }
</script>

```

**代码解释：**

+ `import uniCard from '@dcloudio/uni-ui/lib/uni-card/uni-card.vue'`：使用 `import` 语句从 Uni-ui 库中引入 `uni-card` 组件。注意这里的路径是 `lib` 下面的具体组件路径。
+ `components: { uniCard, ... }`：在 Vue 组件的 `components` 选项中注册引入的组件，这样才能在 `<template>` 中使用 `<uni-card>` 标签。

**步骤 2.3：在 **`<template>`** 标签中使用 **`<uni-card>`** 组件**

我们将循环渲染文章列表的部分替换为 `<uni-card>` 组件。

```html
<template>
  <view class="welcome-page">
    <text class="page-title">{{ pageTitle }}</text>
    <text class="welcome-message">{{ welcomeMessage }}</text>
    <!-- 添加新文章按钮 -->
    <button @click="goToAddArticle" style="margin-top: 20px; background-color: #28a745; color: white;">添加新文章</button>
    <!-- 加载提示 -->
    <view v-if="loading" class="loading-tip">
      <text>正在加载文章...</text>
    </view>
    <!-- 文章列表展示 - 使用 uni-card 组件优化 -->
    <view style="margin-top: 30px;">
      <text class="list-title">文章列表：</text>
      <!-- 循环渲染 uni-card，每个 card 代表一篇文章 -->
      <!-- uni-card 提供了一些属性来定制外观 -->
      <uni-card
        v-if="articleList.length > 0 && !loading"
        v-for="article in articleList"
        :key="article._id"
        :title="article.title"
        :extra="'作者: ' + article.author" /* extra 属性用于显示额外信息 */
        :note="'发布日期: ' + new Date(article.date).toLocaleDateString()" /* note 属性用于显示底部信息 */
        :thumbnail="'https://via.placeholder.com/100'" /* thumbnail 属性用于显示左侧缩略图，这里用一个占位图 */
        @click="goToArticleDetail(article._id)" /* 绑定点击事件，整个 card 可点击 */
      >
        <!-- card 的内容区域，可以放置文章摘要等，这里先简单展示部分内容 -->
         <text class="card-content-preview">{{ article.content.substring(0, 100) + (article.content.length > 100 ? '...' : '') }}</text> <!-- 显示文章前100个字符作为摘要 -->
      </uni-card>

      <!-- 如果没有文章，显示提示信息 -->
      <view v-if="articleList.length === 0 && !loading" class="no-articles">
        <text>还没有文章，快去添加第一篇文章吧！</text>
      </view>
    </view>
    <!-- 其他代码保持不变 -->

  </view>
</template>

```

**代码解释：**

+ 我们移除了之前的 `uni-list` 和 `uni-list-item` 结构。
+ 直接在 `v-for` 中循环 `<uni-card>` 组件。
+ `<uni-card>` 的属性：
    - `:title`：设置卡片的标题，我们绑定了文章标题。
    - `:extra`：设置卡片右上角的额外信息，我们显示作者。
    - `:note`：设置卡片底部的描述信息，我们显示发布日期。
    - `:thumbnail`：设置卡片左侧的缩略图 URL。这里我们暂时使用一个在线的占位图服务 (`https://via.placeholder.com/100`)。你可以根据实际情况替换为文章的封面图片 URL。
    - `@click`：绑定点击事件，使整个卡片区域可点击，跳转到详情页。
+ 在 `<uni-card>` 的内部，我们可以放置卡片的主体内容。我们简单地截取了文章内容的前 100 个字符作为摘要展示。

**步骤 2.4：调整样式**

Uni-ui 组件自带样式，但我们可能需要调整一些外层容器的样式，或者覆盖 Uni-ui 的默认样式以达到我们想要的效果。

在 `<style>` 标签中，我们可以调整一些之前自定义的样式。

```css
<style>
  /* ... 基础样式保持不变 ... */

  .welcome-page {
    padding: 10px; /* 减少外层 padding，让卡片更贴边 */
    /* text-align: center; /* 可以移除或根据需要调整，因为卡片默认左对齐 */
  }

  .page-title {
    font-size: 28px;
    font-weight: bold;
    margin-bottom: 10px;
    text-align: center; /* 标题依然居中 */
  }

  .welcome-message {
    font-size: 16px;
    color: #666;
    margin-bottom: 20px;
    text-align: center; /* 欢迎信息依然居中 */
  }

  .loading-tip {
    margin-top: 20px;
    text-align: center;
    color: #888;
  }

  .list-title {
      display: block;
      font-size: 20px;
      font-weight: bold;
      margin-bottom: 15px;
      text-align: left;
      padding-left: 10px; /* 与卡片左侧对齐 */
  }

  .no-articles {
      margin-top: 20px;
      text-align: center;
      color: #888;
  }

   button {
      padding: 10px 20px;
      border-radius: 5px;
      font-size: 16px;
      /* 默认按钮样式，可以根据需要覆盖 */
   }

   button::after {
       border: none;
   }

   /* 新增：卡片内容预览样式 */
   .card-content-preview {
       font-size: 14px;
       color: #555;
       line-height: 1.5;
       margin-top: 10px; /* 与上面的元信息保持间距 */
       /* 如果内容中有换行符，uni-app 的 text 组件默认不渲染换行符 */
       /* 如果需要保留换行符，可以使用 rich-text 组件或进一步处理 */
       /* white-space: pre-wrap; /* 尝试保留空白符和换行符，但在 text 组件中效果可能有限 */
   }

   /* 如果需要调整 uni-card 的默认样式，可以使用深度选择器或查阅文档 */
   /* 例如，调整卡片的 padding */
   /* :deep(.uni-card) {
       padding: 10px !important;
   } */

</style>

```

保存 `index.vue` 文件。

**步骤 2.5：在浏览器中测试优化后的首页列表**

1. 运行或刷新你的应用。
2. 你应该会看到首页的文章列表已经变成了卡片式布局，每个文章项在一个独立的卡片内，并显示了标题、作者、发布日期和文章摘要（带有占位图）。
3. 点击任意一个卡片，测试跳转到详情页是否正常。

**下午：优化文章详情页与表单页**

现在我们继续优化文章详情页以及添加/修改文章页面的界面。

**3. 优化文章详情页**

文章详情页目前的布局也比较简单。我们可以使用一些 Uni-ui 的组件（虽然详情页主要展示内容，组件可能不多）或者一些基本的 CSS 样式来让它看起来更舒适。

**步骤 3.1：打开 **`pages/articleDetail/articleDetail.vue`** 文件**

定位到 `pages/articleDetail/articleDetail.vue`。

**步骤 3.2：调整样式或考虑使用组件**

详情页的主要内容是文章本身，Uni-ui 在内容展示方面没有特别通用的组件，更多的是针对表单、列表、导航等。我们可以主要通过 CSS 样式来优化详情页的排版。

```html
<template>
  <view class="container">
    <text class="page-title">文章详情</text>
    <!-- 加载提示：当 loading 为 true 时显示 -->
    <view v-if="loading" class="loading-tip">
      <text>正在加载文章详情...</text>
    </view>
    <!-- 文章详情内容：当 article 有数据且 loading 为 false 时显示 -->
    <view v-if="article && !loading" class="article-detail">
      <!-- 考虑使用 uni-section 组件作为标题和元信息的容器 -->
      <!-- uni-section 需要单独引入和注册 -->
      <!-- <uni-section :title="article.title" type="line"></uni-section> -->

      <text class="detail-title">{{ article.title }}</text>
      <text class="detail-meta">作者：{{ article.author }} | 发布日期：{{ new Date(article.date).toLocaleDateString() }}</text>
      <!-- 文章内容，如果内容是富文本，应使用 rich-text 组件 -->
      <!-- text 组件只支持部分简单样式和换行符 -->
      <text class="detail-content">{{ article.content }}</text>
       <!-- 如果内容是富文本 HTML： -->
       <!-- <rich-text :nodes="article.content"></rich-text> -->


      <!-- 修改文章按钮 -->
      <button @click="goToEditArticle" style="margin-top: 20px;">修改文章</button>
      <!-- 删除文章按钮 -->
      <button @click="deleteArticle" style="margin-top: 10px; background-color: #f00; color: white;">删除文章</button>
    </view>
    <!-- 如果没有找到文章且加载完成，显示提示 -->
    <view v-if="!article && !loading" class="no-article-tip">
      <text>未找到该文章或文章不存在。</text>
    </view>
  </view>
</template>
<script>
  export default {
    data() {
      return {
        articleId: null,
        article: null,
        loading: true
      }
    },
    onLoad(options) {
      console.log('详情页接收到的参数:', options);
      if (options.id) {
        this.articleId = options.id;
        this.getArticleDetail();
      } else {
        console.error('未接收到文章ID！');
        uni.showToast({ title: '文章ID丢失，无法加载', icon: 'none', duration: 2000 });
        setTimeout(() => { uni.navigateBack(); }, 2000);
      }
    },
     // onShow 生命周期：确保从修改页返回时详情是更新的
     onShow() {
         console.log('详情页显示，重新加载文章详情...');
         // 只有当 articleId 存在时才重新加载，避免没有ID时报错
         if(this.articleId) {
             this.getArticleDetail();
         }
     },
    methods: {
      async getArticleDetail() {
        if (!this.articleId) {
          console.warn('文章ID不存在，无法获取详情。');
          this.loading = false;
          return;
        }

        this.loading = true;
        const db = uniCloud.database();

        try {
          const res = await db.collection('articles').doc(this.articleId).get();

          console.log('获取文章详情成功：', res);

          if (res.result.data && res.result.data.length > 0) {
            this.article = res.result.data[0];
            console.log('文章数据已加载到 article 变量:', this.article);
          } else {
            this.article = null;
            console.warn('根据ID未找到该文章。');
             uni.showToast({ title: '未找到该文章', icon: 'none', duration: 2000 });
          }

        } catch (e) {
          console.error('获取文章详情失败：', e);
           uni.showToast({ title: '加载文章详情失败', icon: 'none', duration: 2000 });
        } finally {
          this.loading = false;
        }
      },
      goToEditArticle() {
        if (!this.articleId) {
          uni.showToast({ title: '文章ID不存在，无法修改', icon: 'none' });
          return;
        }
        console.log('点击修改文章按钮，准备跳转到修改页面，文章ID:', this.articleId);
        uni.navigateTo({
          url: '/pages/editArticle/editArticle?id=' + this.articleId
        });
      },
      deleteArticle() {
        console.log('点击删除文章按钮');
        uni.showModal({
            title: '确认删除',
            content: '确定要删除这篇文章吗？',
            success: (res) => {
                if (res.confirm) {
                    console.log('用户点击确定，开始执行删除操作...');
                    this.confirmDeleteArticle();
                } else if (res.cancel) {
                    console.log('用户点击取消删除。');
                }
            }
        });
      },
      async confirmDeleteArticle() {
          if (!this.articleId) {
              uni.showToast({ title: '文章ID不存在，无法删除', icon: 'none' });
              console.warn('文章ID不存在，confirmDeleteArticle 函数终止。');
              return;
          }

          uni.showLoading({ title: '正在删除...' });

          const db = uniCloud.database();

          try {
              const res = await db.collection('articles').doc(this.articleId).remove();

              console.log('删除文章云函数调用结果：', res);

              if (res.result && res.result.deleted > 0) {
                  uni.hideLoading();
                  uni.showToast({ title: '文章删除成功', icon: 'success', duration: 1500 });
                  console.log('文章已成功从云数据库删除。');
                  setTimeout(() => {
                      uni.navigateBack();
                  }, 1500);
              } else {
                   uni.hideLoading();
                   uni.showToast({ title: '删除失败，未找到该文章', icon: 'none', duration: 2000 });
                   console.warn('删除失败，未找到对应文档或删除操作未成功。');
              }


          } catch (e) {
              uni.hideLoading();
              console.error('删除文章失败：', e);
               uni.showToast({ title: '删除文章失败', icon: 'none', duration: 2000 });
          }
      }
    }
  }
</script>
<style>
  .container {
    padding: 20px;
  }
  .page-title {
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 15px;
    text-align: center;
  }

  /* 优化文章详情样式 */
  .article-detail {
    margin-top: 20px;
    /* 移除边框和阴影，让内容更干净 */
    /* border: 1px solid #eee; */
    /* box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1); */
    padding: 0; /* 移除外层 padding，让内部元素控制间距 */
    background-color: #fff;
  }

  .detail-title {
    font-size: 22px;
    font-weight: bold;
    margin-bottom: 10px;
    color: #333;
    padding: 0 10px; /* 增加左右内边距 */
  }

  .detail-meta {
    font-size: 14px;
    color: #666;
    margin-bottom: 15px;
    border-bottom: 1px dashed #eee;
    padding: 0 10px 10px 10px; /* 增加左右和底部内边距 */
  }

  .detail-content {
    font-size: 16px;
    line-height: 1.6;
    color: #333;
    padding: 0 10px; /* 增加左右内边距 */
    margin-bottom: 20px; /* 内容下方增加间距，与按钮隔开 */
  }

  /* 新增：加载提示样式 */
  .loading-tip {
    margin-top: 20px;
    text-align: center;
    color: #888;
  }

  /* 新增：未找到文章提示样式 */
   .no-article-tip {
      margin-top: 20px;
      text-align: center;
      color: #888;
   }

  /* 按钮样式可以进一步美化，例如圆角、不同颜色等 */
  button {
      padding: 10px 20px;
      border-radius: 5px;
      font-size: 16px;
      /* 默认按钮样式，可以根据需要覆盖 */
      border: none; /* 移除默认边框 */
      line-height: normal; /* 移除 line-height 影响 */
       display: block; /* 让按钮独占一行 */
       width: calc(100% - 40px); /* 按钮宽度适应容器，减去 padding */
       margin-left: 20px; /* 增加左侧外边距 */
       margin-right: 20px; /* 增加右侧外边距 */
  }

  button::after {
      border: none;
  }


  /* 删除按钮单独设置颜色 */
  button[style*="background-color: #f00"] {
      background-color: #f00 !important; /* 确保颜色生效 */
  }

</style>

```

**代码解释：**

+ 我们主要通过调整 `.article-detail` 及其子元素的 CSS 样式来优化排版，比如移除边框和阴影，增加内边距和外边距，让内容区域更干净。
+ 我们还在 `onShow` 生命周期中添加了 `getArticleDetail()` 调用，确保从修改页返回时详情页能加载最新的数据。
+ 按钮的样式也进行了一些调整，使其独占一行并适应容器宽度。

保存 `articleDetail.vue` 文件。

**4. 优化文章添加/修改页面的表单**

我们已经在前一天使用了 `uni-forms` 和 `uni-forms-item` 组件。Uni-ui 版本提供了更丰富的 `uni-forms` 样式和校验功能。只要我们正确安装了 Uni-ui，并按需或全局引入了 `uni-forms` 和 `uni-forms-item` 组件，就可以享受到 Uni-ui 提供的样式。

**步骤 4.1：确认 **`addArticle.vue`** 和 **`editArticle.vue`** 中是否引入了 Uni-ui 的 **`uni-forms`** 组件**

打开 `pages/addArticle/addArticle.vue` 和 `pages/editArticle/editArticle.vue`。

确保在 `<script>` 标签中有类似以下的引入语句和 `components` 注册：

```javascript
<script>
  // 引入 uni-forms 和 uni-forms-item 组件
  import uniForms from '@dcloudio/uni-ui/lib/uni-forms/uni-forms.vue'
  import uniFormsItem from '@dcloudio/uni-ui/lib/uni-forms-item/uni-forms-item.vue'

  export default {
    // 注册组件
    components: {
      uniForms,
      uniFormsItem
    },
    data() {
      // ... 数据
    },
    methods: {
      // ... 方法
    }
  }
</script>

```

如果你是全局引入了 Uni-ui 的 `uni-forms` 组件，则无需在每个页面单独引入和注册。**全局引入的方法**是在 `main.js` 中进行配置（这个我们后面可以再详细介绍，目前先按需引入即可）。

**步骤 4.2：调整样式**

同样，我们可以根据需要调整表单页的一些样式。

打开 `pages/addArticle/addArticle.vue` 和 `pages/editArticle/editArticle.vue`。

调整 `<style>` 标签中的样式，例如：

```css
<style>
  /* ... 基础样式保持不变 ... */

  .container {
    padding: 20px;
  }

  .page-title {
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 20px;
    text-align: center;
  }

   /* 可以移除或调整 .add-form / .edit-form 的样式 */
  /* .add-form, .edit-form {
    margin-top: 20px;
    padding: 15px;
    background-color: #fff;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  } */

   /* 可以在这里调整 uni-forms 和 uni-forms-item 的样式 */
   /* 例如，调整 label 的宽度或对齐方式 */
    /* :deep(.uni-forms-item__label) {
        width: 80px !important; // 设置 label 宽度
    } */


  .input,
  .textarea {
    /* 保持输入框和文本域的通用样式 */
    width: 100%;
    border: 1px solid #ccc;
    padding: 10px 12px;
    font-size: 14px;
    box-sizing: border-box;
    border-radius: 4px;
    outline: none;
    transition: border-color 0.3s ease;
  }

  .input:focus,
  .textarea:focus {
    border-color: #007aff;
  }

  .textarea {
    height: 200px;
    resize: vertical;
  }

  .no-article-tip {
     margin-top: 20px;
     text-align: center;
     color: #888;
  }

   button {
      padding: 10px 20px;
      border-radius: 5px;
      font-size: 16px;
      /* 根据页面功能设置按钮颜色 */
      /* 添加页: background-color: #28a745; */
      /* 修改页: background-color: #007aff; */
      color: white;
      border: none;
      line-height: normal;
      margin-left: auto;
      margin-right: auto;
      display: block;
   }

   button::after {
       border: none;
   }
</style>

```

保存 `addArticle.vue` 和 `editArticle.vue` 文件。

**步骤 4.3：在浏览器中测试优化后的表单页**

1. 运行或刷新你的应用。
2. 进入添加文章页或修改文章页。
3. 你应该会看到表单使用了 Uni-ui `uni-forms` 提供的默认样式，校验错误信息也会以更友好的方式显示。
4. 测试表单的添加和修改功能是否正常。

**第九天总结：**

今天我们成功引入并初步使用了 Uni-ui 组件库，通过 `uni-card` 组件优化了首页的文章列表展示，使其更具视觉吸引力。我们还回顾并调整了文章详情页以及表单页的样式，让整个应用的界面看起来更加协调和美观。

使用组件库是提升前端开发效率和应用美观度的重要手段。Uni-ui 只是 Uni-app 生态中的一个官方组件库，还有许多优秀的第三方组件库可以选择。

**课后作业：**

+ 深入学习 Uni-ui 官方文档中关于 [uni-card](https://uniapp.dcloud.net.cn/component/uniui/uni-card.html)、[uni-forms](https://uniapp.dcloud.net.cn/component/uniui/uni-forms.html) 的更多用法，尝试应用一些其他属性来定制组件外观。
+ 尝试在文章详情页中使用 Uni-ui 的 `uni-section` 组件来包裹标题和元信息，看看效果。
+ 尝试在添加或修改页面的表单中添加一个图片上传的功能（虽然我们还没讲到文件上传，可以先留白，思考如何通过表单组件集成它）。
+ 研究 Uni-ui 的其他常用组件，比如 `uni-icons` (图标)、`uni-popup` (弹窗)、`uni-nav-bar` (导航栏) 等，看看哪些可以应用到我们的应用中。

明天，我们将进一步探索 Uni-app 的导航栏和底部 tabbar 组件，为我们的应用添加更清晰的导航结构。

