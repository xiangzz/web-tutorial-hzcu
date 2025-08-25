## 对象与原型
在 JavaScript 的世界里，有句话你必须牢记：“几乎万物皆对象”。

理解了对象，你就理解了这门语言的一半。而理解了原型，你就掌握了它的另一半。



### 普通创建对象
我们先从最熟悉的方式开始：创建一个对象。

对象，本质上就是一个**无序的、由键值对组成的属性集合**。



你可以把它想象成一个信息卡片或一个数据背包，里面装着各种相关的数据和功能。

```javascript
// 创建一个描述“用户”的对象字面量
const user = {
  // 属性 (Properties): 描述对象的数据
  name: "Alice",
  age: 30,
  isAdmin: true,

  // 方法 (Methods): 描述对象的行为，本质是值为函数的属性
  greet: function() {
    // 'this' 关键字是一个神奇的指针，它指向“调用这个方法的那个对象”
    // 在这里，user.greet() 被调用，所以 this 就是 user
    console.log(`大家好，我是 ${this.name}！`);
  }
};

// 使用对象
console.log(user.name); // 输出: "Alice"
user.greet();         // 输出: 大家好，我是 Alice！
```

这很简单，对吧？但现在，问题来了：如果我们想创建**很多个**类似的用户呢？



```javascript
const user1 = { name: "Alice", greet: function() { /*...*/ } };
const user2 = { name: "Bob", greet: function() { /*...*/ } };
const user3 = { name: "Charlie", greet: function() { /*...*/ } };
```

你会发现，`greet` 这个函数在每个对象里都重复了一遍。

如果有一万个用户，内存中就会有一万个功能完全相同的 `greet` 函数。这显然是一种巨大的浪费！

### 构造函数
为了解决重复创建的问题，JavaScript 提供了一种模式，叫做**构造函数 (Constructor Function)**。

它就像一个“对象制造工厂”，我们可以用它来批量生产结构相同的对象。

按照约定，构造函数的名字首字母通常大写。

```javascript
// 这是一个构造函数
function User(name, age) {
  // 1. 当使用 'new' 调用时，一个空对象会自动被创建，并赋值给 this
  console.log("一个新对象正在被创建...", this);

  // 2. 将参数赋值给 this 对象的属性
  this.name = name;
  this.age = age;
  this.isAdmin = false; // 默认值

  // 3. 构造函数会自动返回 this 对象（无需手动 return）
}

// 使用 'new' 关键字来调用构造函数，创建实例
const userAlice = new User("Alice", 30);
const userBob = new User("Bob", 25);

console.log(userAlice.name); // "Alice"
console.log(userBob.name);   // "Bob"
```

`new`** 关键字到底做了什么？**

1. **创建**一个新的空对象 `{}`。
2. 将这个新对象的 `[[Prototype]]`（我们马上会讲）链接到构造函数的 `prototype` 属性。
3. 将构造函数的 `this` 指向这个新对象。
4. 执行构造函数内部的代码。
5. 如果构造函数没有显式返回其他对象，则**自动返回**这个新创建的对象。

我们解决了批量生产对象的问题，但内存浪费的问题还在：如果我们在构造函数里添加方法，每个实例依然会有一份拷贝。

```javascript
function UserWithMethod(name) {
  this.name = name;
  this.greet = function() { // 每个实例都会有自己的 greet 函数
    console.log(`我是 ${this.name}`);
  };
}
```



### 原型 (Prototype)
问题：**为什么不把所有实例都需要共享的方法和属性，放在一个公共的地方呢？**

这个“公共的地方”，就是**原型 (Prototype)**。

每个构造函数都有一个天生自带的属性，叫做 `prototype`。

这个 `prototype` 属性本身也是一个对象。我们可以把需要共享的方法都放在这个对象上。



```javascript
function Person(name) {
  this.name = name;
}

// 不把 greet 方法放在构造函数里
// 而是放在 Person 构造函数的 prototype 对象上
Person.prototype.greet = function() {
  console.log(`你好，我是 ${this.name}`);
};

Person.prototype.sayGoodbye = function() {
  console.log("再见！");
};

// 现在，我们创建实例
const alice = new Person("Alice");
const bob = new Person("Bob");

// 调用方法
alice.greet(); // 输出: 你好，我是 Alice
bob.greet();   // 输出: 你好，我是 Bob

// 验证一下：alice 和 bob 的 greet 方法是同一个吗？
console.log(alice.greet === bob.greet); // true! 它们共享了同一个函数，节省了内存！
```

### 原型链 (Prototype Chain) 
你可能会好奇：我们调用 `alice.greet()` 时，`alice` 对象本身并没有 `greet` 方法啊，JavaScript 是如何找到并执行它的呢？

答案就是**原型链**。

每个由构造函数创建的实例对象，都有一个内部的、不可见的链接，叫做 `[[Prototype]]`，它指向其构造函数的 `prototype` 对象。

当你在一个对象上查找属性（比如 `alice.greet`）时，JavaScript 引擎会进行一场“寻宝之旅”：

1. **第一站：检查对象自身。** 引擎会先看 `alice` 对象自己有没有 `greet` 属性。在这个例子里，没有。
2. **第二站：沿着 **`[[Prototype]]`** 链接向上查找。** 引擎发现 `alice` 自身没有，就会通过 `[[Prototype]]` 链接，找到 `Person.prototype` 对象。
3. **找到宝藏！** 引擎在 `Person.prototype` 上找到了 `greet` 方法。于是立即停止查找，并执行这个方法。
4. `this`** 的魔法**：最关键的是，即使 `greet` 方法是在 `Person.prototype` 上找到的，当它被执行时，其内部的 `this` 依然会指向最初发起调用的那个对象——`alice`！这就是为什么 `alice.greet()` 能正确打印出 "Alice" 的名字。

这个由 `[[Prototype]]` 链接起来的查找路径，就是**原型链**。

![](https://cdn.nlark.com/yuque/__mermaid_v3/ef4c4b22265d964e04e9345d3d1fb9a6.svg)  
_(这张图展示了这个过程)_

**如果 **`Person.prototype`** 上也没有呢？**  
寻宝之旅会继续！因为 `Person.prototype` 本身也是一个普通对象，所以它也有自己的 `[[Prototype]]`，指向 `Object.prototype`。`Object.prototype` 是所有对象的“老祖宗”，它上面定义了很多通用的方法，比如 `toString()`, `hasOwnProperty()` 等。如果最终在 `Object.prototype` 上还没找到，并且它的 `[[Prototype]]` 是 `null`（原型链的终点），那么引擎就会放弃，返回 `undefined`。



**练习：解开 **`**arr.toString()**`** 的秘密**

```javascript
const arr = [1, 2, 3];

// 我们从未在 arr 上定义过 toString 方法，但它可以工作
console.log(arr.toString()); // 输出: "1,2,3"

// 问题：这个 toString() 方法到底在哪？请用代码验证你的猜想。
```

**答案与解析**：  
`toString()` 方法存在于 `Array.prototype` 上。

**验证过程**：

1. `arr` 是一个数组实例，它的构造函数是 `Array`。
2. 因此，`arr` 的 `[[Prototype]]` 指向 `Array.prototype`。
3. 我们可以通过非标准的 `__proto__` 属性或 `Object.getPrototypeOf()` 来验证这一点。

```javascript
// 验证 arr 的原型是 Array.prototype
console.log(Object.getPrototypeOf(arr) === Array.prototype); // true
// 或者 (非标准，仅用于学习和调试)
// console.log(arr.__proto__ === Array.prototype); // true

// 检查 Array.prototype 上是否存在 toString 方法
console.log(typeof Array.prototype.toString); // "function"
console.log(Array.prototype.hasOwnProperty('toString')); // true
```

寻宝之旅是这样的：`arr.toString()` -> `arr`自身没有 -> 查找`Array.prototype` -> 找到了！执行它。



### 语法糖 `class` 
构造函数和原型的模式非常强大，但语法上看起来有些分散和不直观。

为了让代码更清晰、更接近传统面向对象语言的写法，ES6 引入了 `class` 关键字。

**重要**：`class` **只是语法糖 (Syntactic Sugar)**！它的底层实现**完全没有改变**，依然是基于原型和原型链。

它只是把原来分散的写法，更优雅地组织在了一起。



```javascript
// 使用 class 关键字
class Student {
  // constructor 方法就是构造函数
  constructor(name, studentId) {
    this.name = name;
    this.studentId = studentId;
  }

  // 直接在 class 内部定义的方法，会自动被添加到 Student.prototype 上
  study() {
    console.log(`${this.name} is studying.`);
  }

  greet() {
    console.log(`Hello, my student ID is ${this.studentId}.`);
  }
}

const student1 = new Student("Tom", "S12345");
student1.study(); // "Tom is studying."

// 验证一下，study 方法是不是真的在 prototype 上？
console.log(typeof Student.prototype.study); // "function"
console.log(student1.hasOwnProperty('study')); // false
```

看，`class` 的写法是不是比 `function` + `prototype` 的写法清晰多了？

但请务必记住，这只是外表的变化，其内在的“寻宝之旅”——原型链机制，是完全一样的。



### Java 类 vs. JavaScript 原型
| 概念 / 特性 | Java (基于类的继承) | JavaScript (基于原型的继承) |
| :--- | :--- | :--- |
| **核心哲学**   _Core Philosophy_ | **蓝图模式 (Blueprint Model)**   先有类（蓝图），再有对象（实例）。类定义了对象的结构和行为。 | **委托/传承模式 (Delegation/Apprenticeship Model)**   对象直接关联其他对象。当一个对象找不到属性时，它会委托其原型（师傅）去查找。 |
| **继承关系**   _Inheritance Relationship_ | **类与类之间的关系 (Class-to-Class)**   `class Child extends Parent {}`   子类继承父类，是一种静态的、在编译时就确定的关系。 | **对象与对象之间的关系 (Object-to-Object)**   `child.__proto__` -> `parent`   实例的原型指向另一个对象，是一种动态的、在运行时形成的链接。 |
| **定义方式**   _Definition Method_ | `class`** 关键字**   `class Car { ... }`<br/>`class SUV extends Car { ... }` | **构造函数 + **`prototype`** 属性 (传统)**   `function Car() { ... }`<br/>`Car.prototype.drive = ...`   `class`** 语法糖 (现代)**   `class Car { ... }`   （**注意**：JS的`class`只是语法糖，底层仍是原型！） |
| **实例创建**   _Instance Creation_ | `new`** 关键字**   根据类的定义，在内存中创建一个全新的、独立的实例。 | `new`** 或 **`Object.create()`   `new`会创建一个新对象，并将其`[[Prototype]]`链接到构造函数的`prototype`属性上。 |
| **方法存储**   _Method Storage_ | **存储在类定义中**   所有实例共享同一份方法字节码，但每个实例有自己的实例变量。 | **存储在原型对象 (**`prototype`**) 上**   所有实例通过原型链共享**同一个函数实例**。这非常节省内存。 |
| **运行时添加新方法**   _Adding New Methods at Runtime_ | **不允许**   必须修改类的源代码，然后重新编译整个程序。 | **允许！**   可以直接修改原型对象，所有已存在的实例会**立即获得**新方法。   `Car.prototype.honk = function() { ... };`<br/>`const myCar = new Car();`<br/>`myCar.honk(); // 即使在创建实例后添加，也能调用！` |
| **“父类”引用**   _Reference to "Parent"_ | `super`** 关键字**   用于在子类中显式调用父类的构造器或方法。 | `super`** (在**`class`**语法中)**   同样用于调用父类的构造器或方法，其本质是沿着原型链查找。   **原型链本身**   属性查找是自动沿着`__proto__`链向上进行的，无需显式调用。 |
| **构造器**   _Constructor_ | **与类同名的特殊方法**   可以重载（多个同名但参数不同的构造器）。 | **构造函数本身 或 **`class`**中的**`constructor`**方法**   一个类只能有一个`constructor`方法。 |
| **静态成员**   _Static Members_ | `static`** 关键字**   成员属于类本身，而不是任何实例。通过`ClassName.staticMethod()`调用。 | **直接作为构造函数的属性**   因为函数在JS中也是对象，所以可以直接给它添加属性。   `function Car() {}`<br/>`Car.brand = "Generic"; // 这就是静态属性`<br/>`// class 语法`<br/>`class Car { static brand = "Generic"; }` |
| **类型检查**   _Type Checking_ | `instanceof`** 操作符**   检查一个对象是否是某个类或其子类的实例。这是在**类继承体系**中进行的检查。 | `instanceof`** 操作符**   检查一个对象的**原型链**上，是否存在指定构造函数的`prototype`属性。检查的是**原型链关系**，而非严格的类关系。 |
| **结构**   _Structure_ | **刚性 (Rigid)**   一旦类被定义和编译，其实例的结构（属性、方法）就被固定了。 | **动态和可变 (Dynamic & Mutable)**   可以在运行时随时给对象或其原型添加/删除属性和方法。 |
| **终极比喻**   _The Ultimate Analogy_ | **建筑公司**   先有`HouseBlueprint`（父类），然后设计师扩展它得到`VillaBlueprint`（子类）。所有建出来的别墅（实例）都严格遵守蓝图。 | **功夫门派**   有个开山祖师`Master`（原型对象）。新来的弟子`student`拜他为师。当问`student`一个他不会的招式时，他会说：“我不会，但我师傅会”，然后去请教`Master`。这个`student`以后也可以收自己的徒孙。 |




## 面向对象特性
现在，让我们看看经典的OOP三大特性是如何在JavaScript中实现的。

### 继承 (Inheritance)
使用 `class` 语法，继承通过 `extends` 和 `super` 关键字实现。

```javascript
class Person {
  constructor(name) {
    this.name = name;
  }
  walk() {
    console.log(`${this.name} is walking.`);
  }
}

class Developer extends Person { // 使用 extends 实现继承
  constructor(name, skills) {
    super(name); // 调用父类的 constructor，必须在 `this` 之前调用
    this.skills = skills;
  }

  sayHello() {
    console.log(`Hello, my name is ${this.name}.`);
  }
}

const dev = new Developer('Charlie', ['Python']);
dev.sayHello(); // 调用自己的方法
dev.walk();     // 调用继承自父类的方法
```

底层原理：`Developer.prototype` 的原型被设置为了 `Person.prototype`，从而形成了原型链。

### 封装 (Encapsulation)
封装是指将数据（属性）和操作数据的代码（方法）捆绑在一起，并对外部隐藏对象的内部状态。

+ **公共属性：** 默认的属性和方法都是公共的。
+ **私有属性：** 现代JavaScript（ES2022）支持使用 `#` 前缀来创建真正的私有字段和方法。

```javascript
class Wallet {
  #balance = 0; // # 表示这是一个私有字段

  #logTransaction(amount) { // # 表示这是一个私有方法
    console.log(`Transaction: ${amount}`);
  }

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
      this.#logTransaction(amount);
    }
  }

  getBalance() {
    return this.#balance;
  }
}

const myWallet = new Wallet();
myWallet.deposit(100);
console.log(myWallet.getBalance()); // 输出: 100

// console.log(myWallet.#balance); // 语法错误：无法从外部访问私有字段
// myWallet.#logTransaction(50);   // 语法错误：无法从外部访问私有方法
```

### 多态 (Polymorphism)
多态是指不同对象可以对同一消息（方法调用）作出不同的响应。

由于JavaScript是**动态类型**语言，它天生就支持多态，我们甚至不需要像静态语言那样定义接口或抽象类。

这个特性通常被称为“鸭子类型” (Duck Typing)——“如果它走起来像鸭子，叫起来也像鸭子，那么它就是一只鸭子”。

```javascript
class Dog {
  makeSound() {
    console.log('Woof Woof!');
  }
}

class Cat {
  makeSound() {
    console.log('Meow!');
  }
}

// 这个函数不关心传入的是什么类型的对象，
// 只要这个对象有一个 makeSound 方法即可。
function animalSound(animal) {
  animal.makeSound();
}

const myDog = new Dog();
const myCat = new Cat();

animalSound(myDog); // 输出: Woof Woof!
animalSound(myCat); // 输出: Meow!
```



## 异步编程 
### 为什么需要异步？


想象一下你在一家餐厅点餐。

+ **同步 (Synchronous) 模式**：厨师接到你的订单，然后你必须站在厨房门口，眼巴巴地看着他一步步做完你的菜。在菜做好之前，你不能回到座位上玩手机、和朋友聊天，什么都不能做。如果厨师很慢，整个餐厅的客人都得排队等着，效率极低。
+ **异步 (Asynchronous) 模式**：你点完餐，拿到一个取餐器。然后你就可以回到座位上自由活动了。厨师在后台做菜，这期间你完全不受影响。当菜做好时，取餐器会震动提醒你。你再去取餐即可。

JavaScript 的主线程就是那个“忙碌的你”。如果采用同步模式处理耗时操作（比如请求服务器数据、读取大文件），整个网页就会被“冻结”，无法响应任何用户操作，就像你被卡在厨房门口一样。

### <font style="color:rgb(64, 64, 64);">如何实现异步？</font>
#### Callbacks
<font style="color:rgb(64, 64, 64);">这是最古老的异步实现方式。</font>**回调函数 Callback **<font style="color:rgb(64, 64, 64);">就是一个被作为参数传递给另一个函数的函数，它会在那个异步操作完成之后被“回调”执行。</font>

<font style="color:rgb(64, 64, 64);"></font>

**<font style="color:rgb(64, 64, 64);">示例 1：</font>**`**<font style="color:rgb(64, 64, 64);">setTimeout</font>**`**<font style="color:rgb(64, 64, 64);">，最简单的异步操作</font>**

<font style="color:rgb(64, 64, 64);"></font>

`<font style="color:rgb(64, 64, 64);">setTimeout(func, duration)</font>`<font style="color:rgb(64, 64, 64);"> 会在指定的时间 duration 后执行函数 func，但它不会阻塞后续代码的执行。</font>

```javascript
console.log("1. 我要开始订外卖了。");

// 2秒后执行回调函数
setTimeout(() => {
  console.log("3. 叮咚！外卖到了！");
}, 2000);

console.log("2. 外卖还没到，我先打一局游戏。");

// --- 输出顺序 ---
// 1. 我要开始订外卖了。
// 2. 外卖还没到，我先打一局游戏。
// 3. 叮咚！外卖到了！
```

**分析**<font style="color:rgb(64, 64, 64);">：程序立即打印了1和2，然后设置了一个2秒的定时器就继续往下走了。2秒后，定时器触发，执行了回调函数，打印了3。</font>



**<font style="color:rgb(64, 64, 64);">示例 2：模拟获取用户数据</font>**



<font style="color:rgb(64, 64, 64);">假设我们有一个函数，它需要1.5秒才能从服务器拿到用户数据。</font>

```javascript
function fetchUserData(userId, callback) {
  console.log(`正在为用户 ${userId} 获取数据...`);
  // 模拟网络延迟
  setTimeout(() => {
    const userData = {
      id: userId,
      name: "张三",
      email: "zhangsan@example.com"
    };
    // 数据获取成功，调用回调函数并传入数据
    callback(null, userData); // 第一个参数通常是错误对象，成功时为 null
  }, 1500);
}

// 调用函数，并提供一个回调来处理结果
fetchUserData(101, (error, user) => {
  if (error) {
    console.error("获取数据失败:", error);
  } else {
    console.log("成功获取到用户信息:", user);
  }
});
```



> 回调地狱 (Callback Hell)
>
> 如果多个异步操作之间存在依赖关系，代码就会变得非常丑陋。
>

比如：

1. 先获取用户信息。
2. 然后用用户信息去获取他的订单列表。
3. 再用订单信息去获取商品详情。

```javascript
fetchUserData(101, (err, user) => {
  if (err) {
    console.error(err);
  } else {
    console.log("拿到用户:", user);
    fetchUserOrders(user.id, (err, orders) => {
      if (err) {
        console.error(err);
      } else {
        console.log("拿到订单:", orders);
        fetchOrderDetails(orders[0].id, (err, details) => {
          if (err) {
            console.error(err);
          } else {
            console.log("拿到商品详情:", details);
            // 如果还有下一步...天啊！
          }
        });
      }
    });
  }
});
```

这种层层嵌套的结构被称为“回调地狱”或“毁灭金字塔”，它难以阅读、难以维护、错误处理也非常繁琐。

#### Promise
为了解决回调地狱的问题，ES6 引入了 `Promise`。Promise 是一个对象，它代表了一个尚未完成但最终会完成（或失败）的异步操作。

一个 Promise 就像一张“承诺”的收据，它有三种状态：

+ `pending`: 进行中，初始状态。
+ `fulfilled`: 已成功，操作成功完成。
+ `rejected`: 已失败，操作失败。



##### Promise 封装


让我们把上面的 `fetchUserData` 改写成返回 Promise 的版本。

```javascript
function fetchUserDataWithPromise(userId) {
  // 返回一个新的 Promise 实例
  return new Promise((resolve, reject) => {
    console.log(`(Promise) 正在为用户 ${userId} 获取数据...`);
    setTimeout(() => {
      const success = Math.random() > 0.2; // 模拟80%的成功率
      if (success) {
        const userData = { id: userId, name: "李四" };
        resolve(userData); // 成功时调用 resolve，将 Promise 状态变为 fulfilled
      } else {
        reject("网络错误：无法获取用户数据！"); // 失败时调用 reject，将 Promise 变为 rejected
      }
    }, 1500);
  });
}
```



##### 消费 Promise
使用`.then()`, `.catch()`, `.finally()`



```javascript
fetchUserDataWithPromise(102)
  .then(user => {
    // 当 Promise 状态变为 fulfilled 时，这里的代码会执行
    console.log("Promise 成功:", user);
  })
  .catch(error => {
    // 当 Promise 状态变为 rejected 时，这里的代码会执行
    console.error("Promise 失败:", error);
  })
  .finally(() => {
    // 无论成功还是失败，这里的代码总会执行
    console.log("Promise 操作结束。");
  });
```

Promise 通过 `.then()` 的链式调用，优雅地解决了回调地狱。

```javascript
// 假设 fetchUserOrders 和 fetchOrderDetails 也返回 Promise
fetchUserDataWithPromise(103)
  .then(user => {
    console.log("第一步：拿到用户", user);
    return fetchUserOrders(user.id); // 返回下一个 Promise
  })
  .then(orders => {
    console.log("第二步：拿到订单", orders);
    return fetchOrderDetails(orders[0].id); // 返回再下一个 Promise
  })
  .then(details => {
    console.log("第三步：拿到详情", details);
  })
  .catch(error => {
    // 链条中任何一个环节出错，都会被这个 catch 捕获
    console.error("链式调用中发生错误:", error);
  });
```

看，代码结构从“金字塔”变成了扁平的“流水线”，清晰易读！



##### `Promise.all` 并行
当你需要等待多个互不依赖的异步任务都完成后再进行下一步，`Promise.all` 非常有用。

```javascript
const promise1 = fetchUserDataWithPromise(1);
const promise2 = fetchSomeConfig(); // 假设这是另一个返回Promise的函数
const promise3 = Promise.resolve("一个立即成功的值"); // 也可以是普通值

console.log("开始并行执行多个 Promise...");

Promise.all([promise1, promise2, promise3])
  .then(results => {
    // results 是一个数组，包含了所有 Promise 的成功结果，顺序与传入时一致
    console.log("所有 Promise 都成功了！结果:", results);
    const userData = results[0];
    const config = results[1];
    // ... 在这里处理所有数据
  })
  .catch(error => {
    // 注意：只要有一个 Promise 失败，整个 Promise.all 就会立即失败
    console.error("并行任务中有一个失败了:", error);
  });
```



#### `async/await`
`async/await` 是 ES2017 引入的，它是建立在 Promise 之上的终极语法糖 ，让你能够用**看似同步的方式来编写异步代码**，

`async/await`是目前最推荐的异步编程方式。

**核心规则**：

1. `async` 关键字用于声明一个函数是异步的。异步函数会自动返回一个 Promise。
2. `<font style="color:#DF2A3F;">await</font>`<font style="color:#DF2A3F;"> 关键字</font>**<font style="color:#DF2A3F;">只能</font>**<font style="color:#DF2A3F;">在 </font>`<font style="color:#DF2A3F;">async</font>`<font style="color:#DF2A3F;"> 函数内部使用</font>。它会暂停函数的执行，等待它后面的 Promise 完成，然后返回 Promise 的结果。
3. 错误处理通常使用标准的 `try...catch` 语句。

#####  代替 Promise 
```javascript
async function displayOrderDetails(userId) {
  try {
    console.log("Async/Await 开始执行...");

    // await 会“暂停”在这里，直到 Promise 完成，并把结果赋值给 user
    const user = await fetchUserDataWithPromise(userId);
    console.log("第一步：拿到用户", user);

    const orders = await fetchUserOrders(user.id);
    console.log("第二步：拿到订单", orders);

    const details = await fetchOrderDetails(orders[0].id);
    console.log("第三步：拿到详情", details);

    return details; // async 函数的返回值会被包装成一个 fulfilled 的 Promise
  } catch (error) {
    // 任何一个 await 的 Promise 失败，都会被 catch 捕获
    console.error("Async/Await 流程中出错:", error);
    throw error; // 可以选择将错误继续向上抛出
  }
}

// 调用 async 函数
displayOrderDetails(104)
  .then(details => console.log("最终成功拿到详情:", details))
  .catch(err => console.error("调用 displayOrderDetails 失败"));
```

对比一下 Promise 链，`async/await` 的代码几乎和同步代码一模一样，逻辑清晰，自上而下，非常直观。

##### `async/await` + `Promise.all` 
处理并行任务时，`async/await` 和 `Promise.all` 是天作之合。

```javascript
async function fetchDashboardData() {
  try {
    console.log("开始并行获取仪表盘数据...");

    // 将多个 Promise 放入 Promise.all
    // await 会等待 Promise.all 完成
    const [userData, productData] = await Promise.all([
      fetchUserDataWithPromise(201),
      fetchProducts() // 假设这是另一个获取产品的异步函数
    ]);

    console.log("仪表盘数据全部加载完毕！");
    console.log("用户信息:", userData);
    console.log("产品信息:", productData);
    // ... 在这里渲染你的仪表盘
  } catch (error) {
    console.error("加载仪表盘数据失败:", error);
  }
}

fetchDashboardData();
```

**注意**：不要像下面这样写，因为这样会变成串行执行，效率低下！

```javascript
// 错误示范：串行执行
async function fetchSequentially() {
  const userData = await fetchUserDataWithPromise(201); // 等待这个完成...
  const productData = await fetchProducts(); // ...再开始下一个
}
```

### 任务处理机制
> **一句话概括**：  
JavaScript 是单线程语言，靠“事件循环”协调同步与异步任务。  
核心机制是：**宏任务 → 清空微任务 → 渲染（浏览器）→ 下一个宏任务**
>

#### 调用栈（Call Stack）
> **是什么？**  
调用栈是 JavaScript 引擎（如 V8）内部的一个**栈型数据结构**，用于追踪当前正在执行的函数。
>

> **怎么工作？**
>

+ 每当你调用一个函数，它就被压入栈顶。
+ 函数执行完毕后，从栈中弹出。
+ 栈顶的函数就是**当前正在运行的代码**。

> 🌰 示例：
>

```javascript
function foo() { bar(); }
function bar() { console.log('hello'); }
foo();
```

执行过程：

```plain
[foo]     → 执行 foo
[bar]     → foo 调用 bar
[]        → bar 执行完，栈空
```

> ⚠️ 注意：调用栈一次只能执行一个任务，这就是 JS “单线程”的体现。
>



#### 任务队列
JavaScript 不是只有一个任务队列，而是有两个：

| 队列 | 用途 | 执行时机 |
| --- | --- | --- |
| ✅ **宏任务队列** | 存放“外部事件”或“新阶段任务” | 每次只取一个，执行完后清微任务 |
| ✅ **微任务队列** | 存放“当前操作的后续逻辑” | 每个宏任务结束后**立即清空** |




##### 宏任务（MacroTask）
> **定义**：  
宏任务是事件循环中的一个**完整执行单元**，通常代表一个“外部事件”的到来。
>

> **常见例子**：
>

+ `setTimeout`, `setInterval`
+ `setImmediate`（Node.js）
+ I/O 操作（网络请求、文件读写）
+ 用户交互（点击、键盘事件）
+ `requestAnimationFrame`
+ 页面初次渲染

> **关键特征**：
>

+ 每次只执行一个宏任务。
+ 执行完后，**必须清空微任务队列**，再进入下一个宏任务。
+ 宏任务之间，浏览器有机会进行 **UI 渲染和用户响应**。

> 🧠 类比：  
宏任务就像电影院的一场电影 —— 一场结束，才能开始下一场。
>

##### 微任务（MicroTask）
> **定义**：  
微任务是**当前宏任务的“收尾工作”**，用于处理“刚刚完成的操作”的回调。
>

> **常见例子**：
>

+ `Promise.then()`, `.catch()`, `.finally()`
+ `queueMicrotask()`
+ `MutationObserver`（监听 DOM 变化）
+ Node.js 中的 `process.nextTick()`（优先级更高）

> **关键特征**：
>

+ 在**每个宏任务结束后立即执行**。
+ 会**一口气清空整个微任务队列**，包括执行过程中新产生的微任务。
+ **不允许其他宏任务插队**，非常及时。

> 🧠 类比：  
微任务就像服务员说：“您点的菜好了，我现在就把配菜和酱料一起上。”
>

#### 事件循环
> **它做什么？**  
事件循环是一个持续运行的机制，它的职责是：
>
> **当调用栈为空时，从任务队列中取出下一个任务，压入调用栈执行。**
>

> 🔁 它的工作流程像一个无限循环：
>

```latex
while (true) {
  1. 清空微任务队列
  2. （浏览器）尝试渲染页面
  3. 取一个宏任务执行
}
```

事件循环的每一轮执行流程如下：

![](https://cdn.nlark.com/yuque/__mermaid_v3/c8c97dbb2ce6eec32f741dcae63a9e4b.svg)

##### 清空微任务
> 当前宏任务执行完毕，调用栈为空时：
>

1. 检查**微任务队列**是否为空。
2. 如果有任务，**逐个取出并执行**，直到队列清空。
3. **执行过程中产生的新微任务，也会被加入队列末尾，并继续执行**（类似“递归清空”）。

> ⚠️ 危险提示：  
如果微任务不断产生新的微任务（如递归 `Promise.then`），会导致**微任务队列永不为空**，从而“饿死”宏任务！
>

##### 渲染
> 浏览器专属步骤：
>

+ 如果有 DOM 变化，浏览器会在此时进行 **页面重绘（repaint）或回流（reflow）**。
+ 用户可以在此时与页面交互（点击、滚动等）。

> 💡 提示：  
这就是为什么长时间运行的同步代码或无限微任务会导致“页面卡死”——它阻止了渲染。
>

##### 取宏任务
> 从**宏任务队列**中取出最老的一个任务（FIFO），压入调用栈执行。
>

> 这个宏任务可能包含：
>

+ 同步代码
+ 新的异步操作（产生新的宏/微任务）

##### 重复
> 当这个宏任务执行完毕，调用栈再次为空：
>

1. 再次回到 1检查并**清空微任务队列**（因为刚执行的任务可能产生了新的微任务）
2. 尝试渲染
3. 取下一个宏任务





### 经典面试题
```javascript
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('D');

// 输出顺序：为什么是A → D → C → B
```

> **为什么**？  
1️⃣ 同步代码：A, D  
2️⃣ 微任务：C (Promise优先)  
3️⃣ 宏任务：B (setTimeout最后)
>



链式调用

```javascript
// 要求：先获取用户 → 再获取订单 → 最后打印
function getUser() {
  return Promise.resolve({ id: 1, name: "Alice" });
}
function getOrder(userId) {
  return Promise.resolve({ orderId: "A123" });
}

// 用Promise链实现
```

💡 参考答案

 getUser() .then(user => getOrder(user.id)) .then(order => console.log(`订单: ${order.orderId}`));

---



## 模块系统 
想象一下你正在建造一个巨大的乐高城堡。

如果你把成千上万个零件全都倒在一个大箱子里，每次想找一个特定的零件都会是一场灾难。

一个聪明的建造者会把不同类型、不同颜色的零件分门别类地放在带标签的小抽屉里。

在编程世界里，这些“小抽屉”就是**模块 (Module)**。

### 为什么需要模块？
在模块系统出现之前，JavaScript代码的组织方式非常原始。

我们通常在HTML里引入多个`<script>`标签：

```html
<!-- 远古时代的做法 -->
<script src="jquery.js"></script>
<script src="slider.js"></script>
<script src="main.js"></script>

```

这种方式有几个致命的缺点：

1. **全局污染**：`slider.js`里定义的变量和函数会存在于全局作用域中，`main.js`也可以访问和修改它，反之亦然。当项目变大时，很容易发生命名冲突和意外覆盖，导致难以追踪的bug。
2. **依赖关系不明确**：从代码本身，你看不出`main.js`依赖于`slider.js`。必须严格保证`<script>`标签的顺序，一旦顺序错了，程序就会崩溃。
3. **维护困难**：当你想复用某个功能时，你可能需要把相关的`<script>`标签和代码片段小心翼翼地复制到新项目中，这非常繁琐且容易出错。

**模块系统**就是为了解决这些问题而生的。它允许我们将代码分割成独立的、可复用的文件（模块）。每个模块都有自己的作用域，不会污染全局，并且可以明确地声明它需要什么（导入），以及它能提供什么（导出）。



### CommonJS 
在ESM成为官方标准之前，Node.js社区率先制定了一套模块规范，名为**CommonJS (CJS)**。

它至今仍是许多Node.js项目和后台开发的基础。

**核心思想**：

+ 使用 `require()` 函数来**导入**一个模块。
+ 使用 `module.exports` 对象来**导出**模块对外暴露的接口。

#### 示例 1：创建一个简单的数学模块 (CJS)
假设我们有一个 `math-cjs.js` 文件：

```javascript
// math-cjs.js

// 定义一个函数
const add = (a, b) => a + b;

// 定义另一个函数
const subtract = (a, b) => a - b;

// 通过 module.exports 导出一个包含这两个函数的对象
module.exports = {
  add,
  subtract
};

console.log("CJS数学模块被加载了！");
```

#### 示例 2：使用这个模块
现在，在另一个文件 `app-cjs.js` 中使用它：

```javascript
// app-cjs.js

// 使用 require 导入模块。Node.js会找到文件并执行它
// require 返回的是 math-cjs.js 中 module.exports 的值
const math = require('./math-cjs.js');

const sum = math.add(5, 3);
const difference = math.subtract(10, 4);

console.log(`5 + 3 = ${sum}`);
console.log(`10 - 4 = ${difference}`);
```

**如何运行？**  
在你的终端里，进入这两个文件所在的目录，然后执行：

```bash
node app-cjs.js
```

你会看到输出：

```plain
CJS数学模块被加载了！
5 + 3 = 8
10 - 4 = 6
```

**CommonJS 特点总结**：

+ **动态加载**：`require()`是同步执行的。代码执行到`require()`时，会停下来去加载并执行模块文件，然后才继续往下走。你甚至可以把它放在`if`语句里，根据条件加载不同模块。
+ **值拷贝**：导出的基本类型是值的拷贝，但导出对象是引用的拷贝。
+ **主要用于服务器端**：由于其同步加载的特性，非常适合文件都在本地硬盘上的服务器环境。

### ES Modules (ESM)
随着JavaScript语言的发展，拥有一个统一的、官方的模块系统变得至关重要。

ES6（ECMAScript 2015）正式引入了ES Modules (ESM)。

**核心思想**：

+ 使用 `export` 关键字来**导出**。
+ 使用 `import` 关键字来**导入**。

ESM提供了两种导出方式：**命名导出 (Named Exports)** 和 **默认导出 (Default Export)**。

#### 示例 3：创建ESM数学模块
让我们创建一个 `math-esm.js` 文件：

```javascript
// math-esm.js

// 1. 命名导出 (Named Exports)
// 可以导出多个，导入时必须使用花括号且名字要匹配
export const PI = 3.14159;

export function add(a, b) {
  return a + b;
}

// 2. 默认导出 (Default Export)
// 每个模块只能有一个默认导出。导入时可以随意命名
const multiply = (a, b) => a * b;

export default multiply;
```

#### 示例 4：使用ESM模块
现在，在 `app-esm.js` 中导入并使用它：

```javascript
// app-esm.js

// 导入默认导出的成员，并可以给它任意命名（这里叫 'mult'）
import mult from './math-esm.js';

// 导入命名导出的成员，必须使用花括号 {} 且名称要一致
// 也可以使用 'as' 起别名：import { add as sum } from './math-esm.js';
import { PI, add } from './math-esm.js';

console.log(`圆周率是: ${PI}`);

const sum = add(10, 20);
console.log(`10 + 20 = ${sum}`);

const product = mult(5, 5);
console.log(`5 * 5 = ${product}`);
```

### 模块在不同环境中的实践
#### 在现代浏览器中使用 ESM
这是ESM最直接的应用场景。你只需要在`<script>`标签中添加 `type="module"`。

`index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <title>ESM in Browser</title>
</head>
<body>
    <h1>查看控制台的输出</h1>
    <!-- 告诉浏览器这是一个模块，它会自动处理导入 -->
    <script type="module" src="app-esm.js"></script>
</body>
</html>

```

当你用浏览器打开这个`index.html`文件时，浏览器会自动读取`app-esm.js`，

发现它`import`了`math-esm.js`，于是会再去请求`math-esm.js`，等所有模块都加载完毕后，再执行代码。

> **浏览器模块特性**：
>
> + **自动延迟执行**：`type="module"`的脚本默认是`defer`的，即在HTML文档解析完毕后才执行。
> + **独立作用域**：模块内的顶层变量不会成为全局变量。
> + **CORS限制**：出于安全原因，通过`file://`协议本地打开HTML文件通常无法加载模块，你需要通过一个本地服务器（如VS Code的Live Server插件）来访问。
>

#### 在 Node.js 中使用 ESM
Node.js 最初是基于CommonJS构建的，但现在已经完全支持ESM。

你有两种主要方式来告诉Node.js你要使用ESM：



**方式一 (推荐): 在 **`package.json`** 中声明**

1. 在你的项目根目录下，创建一个`package.json`文件。如果还没有，可以运行 `npm init -y`。
2. 在该文件中添加一行 `"type": "module"`。

`package.json`

```json
{
  "name": "my-esm-project",
  "version": "1.0.0",
  "description": "",
  "main": "app-esm.js",
  "type": "module",  // <-- 关键在于这里！
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC"
}
```

现在，你可以直接运行：

```bash
node app-esm.js
```

****

**方式二: 使用 **`.mjs`** 文件扩展名**

如果你不想修改`package.json`，可以把你的ESM文件命名为`.mjs`（代表 "module JavaScript"），Node.js会自动将其识别为ESM。

+ `math-esm.mjs`
+ `app-esm.mjs`  
然后运行 `node app-esm.mjs`。



### ESM vs. CommonJS
| 特性 | ES Modules (ESM) | CommonJS (CJS) |
| :--- | :--- | :--- |
| **语法** | `import` / `export` | `require()` / `module.exports` |
| **加载方式** | **异步加载** (浏览器) / **同步加载** (Node.js) | **同步加载** |
| **分析时机** | **静态分析** (在代码编译/解析阶段) | **动态分析** (在代码运行时) |
| `this`** 指向** | 模块顶层的 `this` 是 `undefined` | 模块顶层的 `this` 指向 `module.exports` |
| **环境** | 现代浏览器和所有新版Node.js | 历史上的Node.js和一些旧的构建工具 |


> 💡 **深度洞察：“静态分析”vs. “动态分析”**
>
> 这是两者最本质的区别。ESM的`import`和`export`语法是静态的，你必须把它们写在文件的顶层。
>



**为什么这很重要？**  
因为工具（如Webpack、Vite）可以在**不运行代码**的情况下，就能分析出模块之间的依赖关系，从而实现一个强大的优化功能——**Tree Shaking**。

**Tree Shaking** 就像摇晃一棵树，把枯死的叶子（未被使用的代码）摇下来。因为ESM的依赖关系是确定的，打包工具可以精确地知道你`import`了`math-esm.js`里的`add`函数，但没有用`PI`，于是在最终打包生成的文件里，就会把`PI`这个变量移除，从而减小文件体积。



而CommonJS的`require()`是动态的，你可以这样写：

```javascript
if (condition) {
  const myModule = require('./some-module.js'); // 运行时才能确定
}
```

工具无法在打包时确定`some-module.js`是否会被加载，因此无法进行有效的Tree Shaking。

### 总结
+ **模块化是现代JavaScript开发的基石**，它能让你的代码更有条理、更易维护、更方便复用。
+ **ESM是未来的标准**。对于所有新项目，无论是前端还是后端，都应**<font style="color:#DF2A3F;">优先使用ESM</font>**。
+ **CommonJS依然重要**。在维护旧的Node.js项目或使用一些尚未完全支持ESM的工具时，你仍然需要理解和使用它。

#### **练习**
1. **创建工具模块**：创建一个名为 `utils.js` 的ESM模块。
    - 在里面创建一个**命名导出**的函数 `capitalize(str)`，功能是将字符串的首字母大写。
    - 在里面创建一个**默认导出**的函数 `greet(name)`，返回 "Hello, [name]!"。
2. **主应用**：创建另一个文件 `main.js`。
    - 从 `utils.js` 中导入这两个函数。
    - 使用 `capitalize` 函数将 "world" 变为 "World"。
    - 使用 `greet` 函数生成问候语 "Hello, Alice!"。
    - 将结果打印到控制台。
3. **在浏览器中运行**：创建一个 `index.html` 文件，通过 `<script type="module">` 引入 `main.js`，并在浏览器中查看结果。