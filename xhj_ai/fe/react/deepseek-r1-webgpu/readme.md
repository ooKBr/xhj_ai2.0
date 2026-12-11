# deepseek-r1-webgpu

简历中的超然项目，将覆盖以下技能
## 端侧模型
有别于OpenAI\DeepSeek API 调用， llm 在远程，和调用端不在一起。
OpenAI、DeepSeek API 调用相对于端侧模型
- 贵
- 不安全
  context 会随着请求发送到

ollama 本地开源模型部署，在用户端， 端侧模型。
手机端，汽车端，Agent 划分的
开源小参数模型就能完成这些任务。
浏览器端，开源随时下载，随时使用
webgpu

## React + TS
AI时代的大型项目首选前端技术
  - react 比 vue 难入门
  - react+TS 适合大型项目
  - AI 训练代码里 react的偏多

### 新建项目
react+ts+eslint(代码约束，大公司必备的，代码风格一致)
'' ""  ;  eslint 负责代码约束

## tailwindcss
有了它之后几乎不再需要写css，原子css类，

## react 组件
搭积木的方式搭建页面，是由一组html，css，js 组合在一起，成为一个组件，一个功能单元
vue 通过 template，script，style 三明治的方式写在一个文件中 所以说vue 好入门
react？ 用tsx封装一个组件（函数） 函数就是组件
  只要函数 返回html 就是组件
  函数return 之前的js 部分，  css？ 引入样式

## tailwind 运行原理
- 不是原生css
- 原子类css框架，提供一堆的css类名（原子类）
- 有了这些后就不用写css样式了，选择器+css rules 太低效了。
- 只要vite 插件就可以使用，将我们申明的类名 它的样式提取出来，加到代码里
- 原子类名（英文单词）， 简单，语义化很好，特别适合自然语义编程。
  如果说以前的css 选择器，rules(key:value) 太底层，太低效 二进制
  tailwindcss 写类名就好，已成为 vibe UI的基本构成

- className？
  类名class
  class 是js 里的类名（OOP）关键字，函数里面写JSX
  所以不能用class，不然它会理解魏你要声明一个js类，className 没有这个问题

- JSX
  JSX 是 React 专用语法（模板），能在 JS 代码里直接写HTML 标签，编译后转为原生 DOM 操作。
  react 最为骄傲的一大特性之一，非常方便的表达UI 界面
  jsvascript with xml  
  <div></div>  html 特有的XML

## React 合成事件
- onClick 最原始的 DOM 0级事件监听
  html，css，js 三剑客 不要耦合在一起，模块化分离
- DOM 1 ？
  DOM n ？ html 标准的执行迭代
  没有DOM 1 事件监听，因为这个版本没有更新事件相关
- addEventListener DOM 2级事件监听
- 同一个dom 元素可以多次监听同一事件
- react 代码洁癖，能不发明新概念就不发明
  vue 发明 @ 事件绑定 ...
  react 直接用已在的概念 onClick  作为高手没有学习成本
- react 里的事件并不是原生事件，是合成事件
   
{/* 
    循环输出 v-for vue  react 绝对不去发明
         map ? 一个数组返回一个新数组 
         原来json数组   渲染的精度条jsx
*/}

## 封装进度条组件
比较独立，可复用的业务模块
把它单独的从App。vue 中抽离出来，作为组件

## 组件树
- 代替DOM 树
- 基于组件封装的组件树
  一眼看出页面的组件构成
  页面的组件化程度，粒度
  前端发展的必然
  页面及交付越来越复杂，组件作为开发的最小单元
  团队好协作，好复用，好维护

## 进度条组件
- 容器 100%
- 子元素（进度条，宽度 props percentage 来长大的）
设计组件
percentage 使用 es12 提供的 空值合并运算符
??=0 当percentage 为空时，赋值为0，
如果传了呢？ 则不赋值，为传入的值
初始化的时候，没有下载进度这个概念的，
组件里使用??= 空值合并  没传值为空，赋值为0
封装者多考虑，使用者用的爽。

## 两种数据
- state 数据状态
  useState 申明  组件自有状态 ，组件自己打理 
- props 数据属性
  从父组件传递给子组件的属性，不能在子组件里修改
  报告父组件 才可以修改
- 子组件主要负责展示，父组件给我申明props  我显示成什么样子。
- 组件封装和健壮性 做的可以