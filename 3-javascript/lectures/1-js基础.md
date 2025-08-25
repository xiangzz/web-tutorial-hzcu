> **为什么学JS？**  
它不仅是网页的"灵魂"，更是全栈开发的核心语言。**掌握JS，你就掌握了让静态页面"活起来"的魔法**。
>

---

## 开篇：搭建你的JS 运行环境
> **关键认知**：JS不仅在浏览器运行，更可在**Node.js**环境独立执行（后端/桌面应用基础）
>

### 安装Node.js
```bash
# 1. 官网下载安装：https://nodejs.org (LTS版本)
# 2. 验证安装
node -v  # 应显示 v18.x 或更高
```

### 三种实操方式（立刻动手！）
| 方式 | 操作 | 用途 |
| --- | --- | --- |
| **REPL交互** | 输入`node`回车 → 直接写JS代码 | 即时验证小知识点 |
| **脚本执行** | `node hello.js` | 运行完整程序 |
| **浏览器控制台** | Chrome按F12 → Console | 网页交互实验 |


```javascript
// hello.js
console.log("我的第一个JS程序！"); 
console.log(2023 + "年"); // 猜猜输出什么？
```

```bash
node hello.js  // 运行脚本
```

> 💡 **为什么从Node.js开始？**  
避免浏览器环境干扰（如DOM/BOM），**专注语言核心机制**。就像学游泳先在泳池而非大海。
>

---

## JavaScript的本质
### 10天诞生的"网页反应剂"
1995年，Brendan Eich为**让网页拥有"反应能力"**（而不仅是静态文档），在10天内创造了JS。  
**设计哲学**：`简单易学` + `灵活强大` → **"像乐高一样自由组合"**

### 三大核心特性
| 特性 | 普通语言 | JavaScript | 为什么重要？ |
| --- | --- | --- | --- |
| **执行方式** | 编译型（先编译后执行） | **解释型+即时编译** | 无需等待编译，改代码立即生效 |
| **线程模型** | 多线程（同时做多事） | **单线程+事件循环** | 避免复杂锁机制，简单可靠 |
| **继承方式** | 类继承（Java/C++） | **原型继承** | 动态修改对象行为，更灵活 |


> 💡 **原型继承 vs 类继承**  
普通语言：像**工厂流水线**（先设计蓝图→造产品）  
JS：像**乐高改装**（直接给现有玩具加新零件）
>

### JS引擎工作全景图（V8为例）
```javascript
// 你的代码
const greeting = "Hello";
console.log(greeting + " World");
```

![](https://cdn.nlark.com/yuque/__mermaid_v3/5d815da5ab0a65fc7125609c32b6f45c.svg)

> 🔍 **深度洞察**：  
JS引擎**不是逐行解释**！V8会编译热点代码为机器码（比Python快10倍），这就是现代JS飞速的原因。
>

---

## 变量与数据类型
> **核心比喻**：  
变量 = **贴标签的储物箱**（内存空间）  
数据类型 = **箱子里装的东西种类**
>

### 声明变量
三种方式：`var`、`let`、`const`

这是JS中一个至关重要的知识点，也是新手最容易混淆的地方。

#### `const` (常量) - **首选**
`const` 用于声明一个**不会再被重新赋值**的变量，可以理解为“只读”的盒子。

```javascript
const PI = 3.14159;
const birthYear = 1990;

// 尝试修改它会导致错误
// birthYear = 1991; // ❌ 报错！Assignment to constant variable.
```

> ✅ **最佳实践**：  
**优先使用 **`const`。这能让你的代码更安全、更可预测。只有当你明确知道一个变量的值未来需要改变时，才使用 `let`。
>

#### `let` (变量) - **备选**
`let` 用于声明一个**值未来可能会改变**的变量。

```javascript
let age = 30;
age = 31; // ✅ 合法，age 的值现在是 31

let score; // ✅ 可以先声明一个空盒子，以后再放东西
score = 100;
```

`let`** 和 **`const`** 的共同点**：

+ **块级作用域**：它们都只在离自己最近的 `{}` 代码块内有效。这极大地减少了变量名冲突的风险。
+ **不可重复声明**：在同一个作用域内，你不能重复声明同名变量。

#### `var` (旧时代的变量) - **避免使用**
`var` 是老版本JS中唯一的声明方式，它存在一些设计缺陷，容易导致难以发现的bug，例如：

+ **函数作用域**：它的作用范围比 `let` 更大，容易“污染”外部变量。
+ **变量提升（Hoisting）**：声明会被“悄悄地”移动到代码顶部，导致在声明前使用也不会报错，而是得到 `undefined`。

> ❌ **结论**：  
在现代JavaScript开发中，**请忘记 **`var`，坚持使用 `const` 和 `let`。
>



✏️ 练习时间 

1. 声明一个名为 `myName` 的常量并赋值为你的名字。
2. 声明一个名为 `myAge` 的变量并赋值为你的年龄。
3. 尝试重新给 `myName` 赋值，看看控制台会报什么错？



### 变量的本质：命名内存空间
```javascript
let age = 25; // 创建名为age的箱子，放数字25
```

+ `age` → 箱子标签（变量名）
+ `25` → 箱内物品（值）

> 💡 **为什么需要变量？**  
想象超市：没有货架标签（变量名），收银员如何快速找到"牛奶"？  
**变量让程序记住数据，避免重复计算**
>

#### 变量命名规则
| 规则 | 说明 | 示例 |
| --- | --- | --- |
| **必须以字母、**`$`** 或 **`_`** 开头** | 不能以数字开头 | ✅ `name`, `$price`, `_temp` ❌ `1user` |
| **可包含字母、数字、**`$`**、**`_` | 不能包含空格或特殊符号 | ✅ `userAge`, `total_amount` |
| **区分大小写** | `age` 和 `Age` 是两个不同的变量 | ✅ `let age = 25; let Age = 30;` |
| **不能使用关键字** | 如 `let`, `const`, `if`, `for`  | ❌ `let let = 10;` |




> 🌰 **茶歇练习1**：  
以下哪些是合法变量名？  
`score`, `my-name`, `_temp`, `42life`, `null`, `userAge`
>

💡 答案（先思考再展开）

 合法：`score`, `_temp`, `userAge` 非法：`my-name`(含-), `42life`(数字开头), `null`(关键字)

---

### 数据类型全景：基本类型 vs 引用类型
> **关键区分**：  
**基本类型** → 箱子**直接装物品**（值存在栈内存）  
**引用类型** → 箱子**装钥匙**（钥匙指向堆内存中的真实物品）
>

#### 基本类型
基本类型是JS中最基础的数据单元，**值直接存储在变量访问的位置**（栈内存）。

+ `String` (字符串): 用于表示文本，必须用引号（单引号 `' '` 或双引号 `" "`）包裹。

```javascript
const name = "Alice";
const message = 'Hello World';
```

+ `Number` (数字): 用于表示整数或小数。

```javascript
const age = 25;
const price = 99.9;
```

+ `Boolean` (布尔值): 只有两个值：`true` (真) 和 `false` (假)，通常用于逻辑判断。

```javascript
const isLoggedIn = true;
const hasPermission = false;
```

+ `undefined`: 表示一个变量**已被声明，但从未被赋值**。这是JS自动赋予的默认值。

```javascript
let carName;
console.log(carName); // 输出: undefined
```

+ `null`: 表示一个变量被**有意地设置为空值**。它是一个程序员主动赋予的值，代表“无”或“空对象”。

```javascript
let user = null;
```

+ `Symbol` 和 `BigInt`: ES6及以后引入的较新类型，前者用于创建唯一的标识符，后者用于表示超大整数。初学阶段了解即可。

| 类型 | 示例 | 内存特点 | 常见陷阱 |
| --- | --- | --- | --- |
| `number` | `3.14`, `25` | 精确到15位 | `0.1+0.2 !== 0.3` |
| `string` | `"Hello"`, `'JS'` | 不可变 | `"a" + "b" === "ab"` |
| `boolean` | `true`, `false` | 仅两个值 | `if (0) → false` |
| `undefined` | `let x;` | 未赋值 | 声明未赋值变量的默认值 |
| `null` | `let y = null;` | 空值 | **typeof null === 'object'** (历史bug!) |
| `symbol` (ES6) | `Symbol('id')` | 唯一标识 | 用于对象唯一属性 |


> 💡 **为什么基本类型能调用方法？**  
`"hello".toUpperCase()` → JS**自动装箱**：临时创建String对象 → 调用方法 → 销毁对象
>



#### 引用类型
引用类型主要是 `Object` (对象)。数组 (`Array`)、函数 (`Function`) 等本质上都是特殊的对象。  
它们的值**存储在别处（堆内存），变量中只存放一个指向该地址的“门牌号”**。

```javascript
// 这是一个函数
const greet = function() {
  console.log("Hello!");
};
```

```javascript
// 创建一个包含水果名称的数组
const fruits = ["苹果", "香蕉", "橙子"];

// 访问数组元素（索引从 0 开始！）
console.log(fruits[0]); // 输出: "苹果"
console.log(fruits[1]); // 输出: "香蕉"

// 获取数组的长度
console.log(fruits.length); // 输出: 3

// 修改数组元素
fruits[1] = "葡萄";
console.log(fruits); // 输出: ["苹果", "葡萄", "橙子"]

// 操作数组
const colors = ["red", "green"];
colors.push("blue");      // colors 变为 ["red", "green", "blue"]
colors.pop();             // colors 变为 ["red", "green"]
colors.unshift("yellow"); // colors 变为 ["yellow", "red", "green"]
colors.shift();           // colors 变为 ["red", "green"]

// 遍历数组
const numbers = [1, 2, 3];
numbers.forEach(function(number) {
  console.log(number * 2);
});
// 依次输出: 2, 4, 6

```

```javascript
// 这是一个对象，是一个无序的、由键(key)-值(value)对组成的集合——其实可以看成一个字典
const user = {
  name: "李华", // 'name' 是键, "李华" 是值
  age: 28,
  isStudent: false,
  skills: ["JavaScript", "HTML", "CSS"], // 值也可以是数组
  sayHello: function() { // 值甚至可以是函数（我们称之为“方法”）
    console.log("大家好，我是" + this.name); // 'this' 指代 user 对象本身
  }
};

// 访问对象属性
// 1. 点表示法 (Dot Notation) - 更常用
console.log(user.name); // 输出: "李华"
console.log(user.skills[0]); // 输出: "JavaScript"

// 2. 方括号表示法 (Bracket Notation)
console.log(user['age']); // 输出: 28

// 调用对象的方法
user.sayHello(); // 输出: 大家好，我是李华
```

| 类型 | 示例 | 内存特点 | 关键区别 |
| --- | --- | --- | --- |
| `object` | `{name: "Alice"}` | **钥匙**存栈内存，**物品**在堆内存 | 修改对象 = 用钥匙开箱改内容 |
| `array` | `[1, 2, 3]` | 本质是对象 | `typeof [] === 'object'` |
| `function` | `function() {}` | 一等公民（可当参数/返回值） | `typeof function === 'function'` |


![](https://cdn.nlark.com/yuque/__mermaid_v3/9c2341082d9cd11c4e8656d619f71d94.svg)

> 🔑 **核心结论**：  
>
> + 基本类型：**复制 = 复制值**（开新箱子装同样物品）  
> + 引用类型：**复制 = 复制地址**（两把钥匙开同一个箱子）
>

> 💡 **核心区别：**`const`** 的陷阱**
>
> + 对于**基本类型**，`const` 意味着值不可变。
> + 对于**引用类型**，`const` 仅意味着“门牌号”不可变，但门后面的“房子”（对象的内容）是可以修改的！
>

```javascript
const user = { name: "Bob" };
user.name = "Charlie"; // ✅ 合法！我们修改的是对象的内容

// user = { name: "David" }; // ❌ 报错！我们试图改变“门牌号”
```

#### **茶歇练习2**：预测输出
```javascript
let a = 10;
let b = a;
b = 20;
console.log(a); // ??

let user1 = { name: "Tom" };
let user2 = user1;
user2.name = "Jerry";
console.log(user1.name); // ??
```

💡 答案（先思考再展开）

 a = 10（基本类型复制值） user1.name = "Jerry"（引用类型共用钥匙）

---

### 类型转换：JS的"变色龙"特性
> **为什么需要转换？**  
当不同"语言"的数据相遇时（如字符串+数字），JS会**自动尝试沟通**
>

#### 两大转换规则
1. **显式转换**（你主动要求）：

```javascript
Number("123")  // → 123 (字符串→数字)
String(42)     // → "42" (数字→字符串)
Boolean(0)     // → false
```

2. **隐式转换**（JS自动发生）：

```javascript
"5" - 2  // → 3 (字符串转数字)
"5" + 2  // → "52" (数字转字符串)
if ([]) { ... } // → true (对象转布尔)
```

#### 关键场景解析
| 表达式 | 转换逻辑 | 结果 |
| --- | --- | --- |
| `[] + []` | 空数组→空字符串 | `""` |
| `{} + {}` | 对象→`[object Object]` | `"[object Object][object Object]"` |
| `5 == "5"` | 字符串转数字 | `true` |
| `0 == false` | 布尔转数字 | `true` |


> ⚠️ **黄金法则**：  
**永远用 **`===`** 代替 **`==`（避免自动转换陷阱）  
`if (userInput === "0")` 比 `if (userInput == 0)` 安全100倍！
>

#### **茶歇练习3**：用===避免陷阱
```javascript
// 用户输入可能是字符串"0"
const userInput = "0";

// 以下哪种判断更安全？
if (userInput == 0) { ... }  // 方案A
if (userInput === "0") { ... } // 方案B
```

💡 答案

 方案B！方案A中"0"==0 → true（但用户可能想输入字符串"0"）

---

## 运算与控制流 
> **为什么需要控制流？**  
让程序像人类一样**思考决策**：  
_"如果是工作日 → 早起；如果是周末 → 睡懒觉"_
>

### 运算符
#### 算术运算符
```javascript
5 ** 2  // → 25 (幂运算，ES7新增)
10 % 3  // → 1 (取余)
```

#### 赋值运算符
```javascript
let count = 5;
count += 3; // → 8 (等价于 count = count + 3)
```

#### 逻辑运算符（短路求值）
```javascript
// 场景：用户登录后显示欢迎语
const user = { name: "Alice" };
console.log(user && user.name); // → "Alice" (user存在才取name)

// 场景：设置默认值
const theme = user.theme || "light"; // user.theme不存在时用"light"
```

> 💡 **短路求值本质**：  
`A && B` → A为真才执行B  
`A || B` → A为假才执行B
>

#### **茶歇练习4**：预测输出
```javascript
console.log(0 || "Hello"); 
console.log("Hi" && ""); 
console.log(10 ?? 20); // ??是空值合并运算符(ES11)
```

💡 答案

 "Hello" (0为假) → "" (字符串非空为真) → 10 (10非null/undefined)

---

### 控制流
#### 条件语句：if/else
```javascript
const hour = new Date().getHours();

if (hour < 12) {
  console.log("早上好！");
} else if (hour < 18) {
  console.log("下午好！");
} else {
  console.log("晚上好！");
}
```

#### switch语句：多条件分支
```javascript
const fruit = "apple";
switch (fruit) {
  case "apple":
    console.log("🍎 红色水果");
    break; // 必须加！否则会继续执行
  case "banana":
    console.log("🍌 黄色水果");
    break;
  default:
    console.log("❓ 未知水果");
}
```

#### 循环语句：重复执行
```javascript
// 场景：打印1-5
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// 场景：遍历数组
const colors = ["red", "green", "blue"];
for (const color of colors) {
  console.log(color);
}
```

> 💡 **循环本质**：  
就像跑步机——`for`控制跑步时间，`color`是跑步时看到的风景
>

#### **茶歇练习5**：写一个循环
```javascript
// 用循环打印： 
// 1 is odd
// 2 is even
// 3 is odd
// ...直到10
```

💡 参考答案

```javascript
for (let i = 1; i <= 10; i++) { 
  const type = i % 2 === 0 ? "even" : "odd";
  console.log(`${i} is ${type}`); 
}
```



## 函数 
> **一句话理解**：  
函数是一个**封装了特定功能**的代码块，你可以给它起个名字，然后在任何需要的地方**调用**它。
>

### 函数的三种创建方式
```javascript
// 1. 函数声明（可提升）
function greet(name) {
  return `Hello, ${name}!`;  // 如果一个函数没有 return 语句，它会默认返回 undefined
}

// 2. 函数表达式（更常用）
const calculate = function(a, b) {
  return a * b;
};

// 3. 箭头函数（ES6革命）
const multiply = (a, b) => a * b;
```

### 箭头函数 vs 普通函数
```javascript
const user = {
  name: "小明",
  regularFn: function() {
    console.log(this.name); // ✅ "小明" (this指向调用者)
  },
  arrowFn: () => {
    console.log(this.name); // ❌ "" (this指向外层作用域)
  }
};

user.regularFn(); 
user.arrowFn(); 
```

> 💡 **箭头函数核心**：  
**没有自己的**`this`！它像"影子"一样绑定外层`this`。  
**适用场景**：回调函数（如`array.map(item => ...)`)  
**禁用场景**：对象方法、构造函数
>



### 作用域：变量的“势力范围”
作用域决定了你可以在哪里访问一个变量。

+ **全局作用域 (Global Scope)**：在所有代码块 `{}` 之外声明的变量，在代码的任何地方都可以访问。
+ **局部作用域/函数作用域 (Local/Function Scope)**：在函数内部声明的变量，**只能在该函数内部访问**。

```javascript
const globalVar = "我是一个全局变量";

function testScope() {
  const localVar = "我是一个局部变量";
  console.log(globalVar); // ✅ 可以访问全局变量
  console.log(localVar);  // ✅ 可以访问自己内部的局部变量
}

testScope();

console.log(globalVar); // ✅ 可以访问全局变量
// console.log(localVar); // ❌ 报错！ReferenceError: localVar is not defined
```

> ✅ **最佳实践**：  
尽量减少全局变量的使用。因为任何代码都可以修改它，容易导致不可预知的错误。让变量的作用域尽可能小，是编写健壮代码的好习惯。
>



🌰 茶歇练习6：修复this问题

```javascript
const button = document.querySelector('#my-btn');
const logger = {
  prefix: "点击:",
  handleClick: function() {
    console.log(this.prefix + "按钮"); 
  }
};
button.addEventListener('click', logger.handleClick);
// 问题：点击时prefix为undefined！如何修复？
```

💡 三种解决方案

 // 方案1：箭头函数（推荐） handleClick: () => { ... }

 // 方案2：bind绑定 button.addEventListener('click', logger.handleClick.bind(logger));

 // 方案3：包装函数 button.addEventListener('click', () => logger.handleClick());

---

## 对象与原型
### 对象的本质：属性的集合
```javascript
const user = {
  name: "Alice",   // 属性
  age: 30,
  greet: function() { // 方法
    console.log(`我是${this.name}`);
  }
};
```

#### 属性描述符：对象的"隐形规则"
```javascript
const product = {};
Object.defineProperty(product, 'price', {
  value: 99.9,
  writable: false,   // 不能修改
  enumerable: false  // for...in看不见
});

product.price = 199; // 严格模式报错！
```

### 原型链：JS继承的"秘密通道"
```javascript
function Person(name) {
  this.name = name;
}
Person.prototype.greet = function() {
  console.log(`你好，我是${this.name}`);
};

const alice = new Person("Alice");
alice.greet(); // "你好，我是Alice"
```

![](https://cdn.nlark.com/yuque/__mermaid_v3/ef4c4b22265d964e04e9345d3d1fb9a6.svg)