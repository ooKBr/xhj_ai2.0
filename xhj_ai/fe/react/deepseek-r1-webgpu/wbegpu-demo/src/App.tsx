// 现代前端开发框架
// .vue->tsx 组件化  tsx  typescript + jsx 
// 响应式 
// 数据绑定
// 函数封装特性 组件的html，css，js 封装成一个组件
import { 
  useState,  // react 函数式思想 hooks，以use 开头
  useEffect  // 生命周期钩子函数  组件挂载时执行
} from 'react'
import Progress from './components/Progress'
import './App.css'

// 进度条每一项的数据结构（下载中的模型文件）
type ProgressItem = {
  file: string        // 文件名
  progress: number    // 下载百分比
  total: number       // 文件总大小（字节）
}

function App() {
  // use 用， status状态  在react中叫 hooks函数
  // 数据状态驱动界面状态，可以设计状态
  // 变量/常量 -> 数据（数据绑定 data binding & data driving，
  // 不需要dom编程了） -> 数据状态（响应式，修改状态，界面会跟着变）
  // 数据有不同的状态，界面不同的状态 
  // null 初始值，loading 加载中 ready llm准备好了
  const [input,setInput] = useState("");
  const [status,setStatus] = useState<string | null>('ready'); // 响应式数据状态（想先看输入框效果就用 'ready'）
  // 错误对象数据状态（暂时只读，接真实加载逻辑时再恢复 setError）
  const [error] = useState<string | null>(null); 
  // 加载信息
  // const [loadingMessage,setLoadingMessage] = useState('');
  const [loadingMessage] = useState('开始加载');
  const [progressItems] = useState<ProgressItem[]>([]);
//   const [progressItems,setProgressItems] = useState([{
//     text: 'model.onnx',
//     percentage:0,
//     total:12345678
//   },
// {
//     text: 'model2.onnx',
//     percentage:10,
//     total:123456798
//   }]);
  
  // 浏览器 导航栏 是否支持 WebGPU
  // 现代浏览器的重要特性
  // 一个！ 取反   navigator.gpu 不支持的时候 undefined  undefined 再取反结果又变成原来的true|false
  // !! 再取反，一定可以转成 true | false
  // 双重否定等于肯定
   // ts 标准库还没内置 gpu 字段，这里手动断言一下类型，运行时行为不变
   const IS_WEBGPU_AVALABLE = !!(navigator as Navigator & { gpu?: unknown }).gpu;


    // llm 处理
    const onEnter = ()=>{
      console.log(input);
    }

   // 组件生命周期， 副作用
  // 组件挂载后，附带做什么 就叫副作用
  useEffect(() => {
    console.log('组件已经挂载完成');
    // setTimeout(() => {
    //    setStatus('ready');
    // }, 2000);
  }, [])

  console.log('组件函数执行');
  // js 脚本 数据逻辑交互
  // count 数据状态
  // 修改count  setCount
  // const [count,setCount] = useState(0);  // useState 响应式  相当于vue 里的ref 
  return (
  //  返回html jsx  react的UI表现格式
  // <div className="flex justify-center">
  //   Hello World! {status}
  //   <h1 className="text-3xl font-bold underline">你好，世界</h1>
  // </div>
  // file-direction 主轴 100vh margin x 水平居中对齐
  // 原子类，组合一下 flex-start flex-end
  IS_WEBGPU_AVALABLE?(<div className="flex flex-col h-screen mx-auto items-center justify-end text-gray-800 bg-white">
    <div className="h-full overflow-auto flex justify-center items-center flex-col relative">
      {/* 
      1rem = 4 个单位  1 单位 = 4px
      [] 代表指定样式大小
      */}
      <div className="flex flex-col items-center mb-1 max-w-[400px] text-center">
        {/* 蒸馏的是Qwen */}
        <h1 className="text-4xl font-bold mb-1">DeepSeek-R1 WebGPU</h1>
        <h2 className="font-semibold">
          A next generation reasoning model that runs locally in your brower with WebGPU acceleration.
        </h2>
      </div>
      <div className="flex flex-col items-center px-4">
        <p className="max-w-[510px] mb-4">
          You are about to load 
            <a
              href="https://huggingface.co/onnx-community/DeepSeek-R1-Distill-Qwen-1.5B-ONNX"
              target="_blank"
              rel="noreferrer"
              className="font-medium underline"
            >
              {/* DeepSeek-R1 的 15 亿参数量蒸馏版，用 Qwen 架构，适合本地轻量推理。
                蒸馏Qwen  Reasoning 推理模型
                HuggingFace 抱抱脸 全球最大开源模型社区
              */}
              DeepSeek-R1-Distill-Qwen-1.5B
            </a>
            , a 1.5B parameter reasoning LLM optimized for in-browser
              inference. Everything runs entirely in your browser with
            {
              // transformers 是 huggingface 推出的js 库，用于加载和推理模型。
            }
            <a
              href="https://huggingface.co/docs/transformers.js"
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              🤗&nbsp;Transformers.js
            </a>{" "}
            {/* Open Neural Network Exchange */}
            and ONNX Runtime Web, meaning no data is sent to a server. Once
            loaded, it can even be used offline. The source code for the demo
            is available on{" "}
        </p> 
        {
          // 报错界面状态，响应式
          error && (
            <div className="text-red-500 text-center mb-2">
            <p className="mb-1">
              Unable to load model due to the following error:
            </p>
            <p className="text-sm">{error}</p>
            </div>
          )
        }
        {/* 
        vue 添加事件 @click 简单
        react 添加事件 onClick 不要去另外发明 入门门槛比较高
        HuggingFace 社区下载开源模型 model-id */}
        <button 
        className="border px-4 py-2 rounded-lg bg-blue-400
        text-white hover:bg-blue-500 disabled:cursor-not-allowed
        select-none"
        disabled={status !== null || error !== null}
        onClick={() => {
          setStatus("loading");
        }}>Load Model</button>
      </div>
    </div>
    {
      // loading 状态  llm 加载中 文件数组 驱动下载进度条
     status === "loading" && (
      // tailwindcss 适配方便的
      <div className="w-full max-w-[500px] text-left
      mx-auto p-4 bottom-0 mt-auto">
        <p className="text-center mb-1">{loadingMessage}</p>
       {/* { 
        循环输出 vue v-for  react 绝对不去发明
        map ? 一个数组返回一个新数组
        原来json数组 => 渲染的进度条jsx 
       }  */}
         {
          // 循环输出，react 用了原生js
          progressItems.map(({file,progress,total},i) => (
            // 组件函数可以以自定义标签的方式，类html插入
            // 开关标签的 xml
            // 自闭和标签
            // App 的子组件
            <Progress 
            key={i}
            text={file} 
            percentage={progress} 
            total={total}
            />
          ))
         }
      </div>
    )}
    {/* 聊天输入框 */}
    <div className="mt-2 border border-gray-300 rounded-lg 
    w-[600px] max-w-[80%] max-h-[200px] mx-auto relative mb-3 
    flex">
        <textarea className="w-[550px] dark-gray-700
        px-3 py-4 rounded-lg bg-transparent border-none
        outline-hidden disabled:text-gray-400 
        disabled:placeholder-gray-200"
        placeholder="Type your message..."
        rows={1}
        disabled={status !== 'ready'}
        // react 不支持双向绑定，性能不太好
        value={input}
        onInput={(e) => {
          // e.target  事件对象上target 属性一定有
          // 不一定有value 属性
          // e 通用的事件对象
          // e.target 通用的事件目标对象 不一定有value
          // e.target.value
          // ts
          // 断言 敢于断定  as  ts的关键字
          const target = e.target as HTMLTextAreaElement;
          setInput(target.value);
        }}
        onKeyDown={(e) => {
          if(input.length > 0 && e.key === 'Enter' &&
            !e.shiftKey) {
              e.preventDefault();
              onEnter();
              
            }
          }}
        title={
          status==='ready'
          ?'Model is ready'
          :"Model not loaded yet"
        }
        ></textarea>
    </div>
  </div>):(
    <div>您的浏览器还不支持WebGPU</div>
  )
  )
}

export default App
