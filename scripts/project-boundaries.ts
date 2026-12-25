type Flow = [input: string, process: string, output: string]

export interface ProjectBoundary {
  en: Flow
  zh: Flow
}

export const projectBoundaries: Record<string, ProjectBoundary> = {
  "triggerix": {
    en: ["Event, conditions and actions", "Schema validation and runtime dispatch", "Registered action calls"],
    zh: ["事件、条件与动作", "校验规则并分发事件", "调用注册的动作"],
  },
  "synra": {
    en: ["User opens a feature", "Vue frontend and plugin host", "Web, Electron or mobile view"],
    zh: ["用户打开功能", "Vue 前端与插件宿主", "Web、Electron 或移动端界面"],
  },
  "cross-craft": {
    en: ["Shared frontend", "Vite+ workspace and platform adapters", "Web, desktop and mobile builds"],
    zh: ["共享前端", "Vite+ 工作区与平台适配层", "网页、桌面和移动端产物"],
  },
  "offer-hunter": {
    en: ["Job description and résumé", "Site adapter and model provider", "Match analysis and outreach draft"],
    zh: ["岗位描述与简历", "站点适配器与模型服务", "匹配分析与打招呼草稿"],
  },
  "spotlight": {
    en: ["Capture ID and rectangle", "Native overlay and step controller", "Highlight with a clickable target"],
    zh: ["截图 ID 和矩形坐标", "原生遮罩与步骤控制", "带可点击目标的高亮提示"],
  },
  "h2l-ranking": {
    en: ["Tier data and images", "Vue component layout", "Responsive rows and image preview"],
    zh: ["等级数据与图片", "Vue 组件布局", "响应式行与图片预览"],
  },
  "h2l-ranking-web": {
    en: ["Image files or URLs", "Drag-and-drop board with h2l-ranking", "Tiers stored in the browser"],
    zh: ["本地图片或网址", "基于 h2l-ranking 的拖拽面板", "在浏览器中保存分级结果"],
  },
  "btools-vue": {
    en: ["Bilibili page actions", "Vue interface and extension listeners", "Shortcuts, cover access and link conversion"],
    zh: ["哔哩哔哩页面操作", "Vue 界面与扩展监听器", "快捷菜单、封面查看与链接转换"],
  },
  "btools-vitesse": {
    en: ["Bilibili page", "Content script and background process", "In-page extension controls"],
    zh: ["哔哩哔哩页面", "内容脚本与后台进程", "页面内扩展控件"],
  },
  "harbor": {
    en: ["Workspace manifests", "Dependency graph and release checks", "Ordered list of publishable crates"],
    zh: ["工作区清单", "依赖图与发布预检", "按顺序排列的待发布包"],
  },
  "ontograph-cli": {
    en: ["Entities and named relations", "Graph storage and traversal", "Search results and connected entities"],
    zh: ["实体与命名关系", "图谱存储与遍历", "搜索结果与关联实体"],
  },
  "unplugin-build-stamp": {
    en: ["Git revision, package version and build time", "Bundler plugin", "Build metadata embedded in the app"],
    zh: ["Git 版本、包版本与构建时间", "构建插件", "嵌入应用的构建信息"],
  },
  "stagetty": {
    en: ["Command output", "TTY stage renderer", "Progress title and rolling log lines"],
    zh: ["命令输出", "终端阶段渲染器", "进度标题与滚动日志"],
  },
  "picgo-plugin-ftp-uploader": {
    en: ["PicGo image and server profile", "FTP upload and path expansion", "Public image URL"],
    zh: ["PicGo 图片与服务器配置", "FTP 上传与路径展开", "图片访问地址"],
  },
  "picgo-plugin-sftp-uploader": {
    en: ["Image and SSH account", "SFTP transfer with path templates", "Link returned to PicGo"],
    zh: ["图片与 SSH 账号", "按路径模板通过 SFTP 传输", "返回给 PicGo 的图片链接"],
  },
  "simple-sftp-uploader": {
    en: ["Built assets and deployment settings", "Bundler hook and SFTP client", "Files on the remote server"],
    zh: ["构建产物与部署配置", "构建钩子与 SFTP 客户端", "远端服务器文件"],
  },
  "charbi-font": {
    en: ["Source files and font faces", "Character collection and subsetting", "Smaller font assets per weight"],
    zh: ["源文件与字体", "字符收集与子集化", "各字重的精简字体文件"],
  },
  "yyds-lang": {
    en: ["YYDS source", "Lexer, parser and semantic analysis", "Diagnostics and editor information"],
    zh: ["YYDS 源码", "词法分析、语法解析与语义分析", "诊断与编辑器信息"],
  },
  "bigseek": {
    en: ["Markdown or JSON documents", "Native tokenizer and index builder", "Portable search.idx file"],
    zh: ["Markdown 或 JSON 文档", "原生分词与索引构建", "可分发的 search.idx 文件"],
  },
  "bigseek-js": {
    en: ["Keywords and filters", "Search client and worker", "Ranked matches and engine status"],
    zh: ["关键词与筛选条件", "搜索客户端与 Worker", "排序后的匹配项与引擎状态"],
  },
  "crate-plugin-kit": {
    en: ["Crate and target platform", "Plugin installation and dynamic loading", "Native functions in the host"],
    zh: ["包与目标平台", "安装插件并动态加载", "宿主中的原生函数"],
  },
  "npm-plugin-kit": {
    en: ["Plugin package name", "npm installation and module loading", "Plugin exports for the host"],
    zh: ["插件包名", "npm 安装与模块加载", "供宿主调用的插件导出"],
  },
  "fs-ctx": {
    en: ["Process writes a value", "File persistence and change observation", "Reactive state in another process"],
    zh: ["进程写入数据", "文件持久化与变更监听", "另一进程的响应式状态"],
  },
  "ext-kit": {
    en: ["Extension pages and background worker", "Namespaced messaging and storage adapters", "Replies and synchronized values"],
    zh: ["扩展页面与后台工作线程", "按命名空间通信与存储适配", "应答与同步后的值"],
  },
  "markdown-it-extra-link": {
    en: ["Typed inline reference", "magic-mark parsing and type-specific formatting", "Rendered anchor"],
    zh: ["类型化行内引用", "magic-mark 解析与按类型格式化", "渲染后的链接"],
  },
  "uno-colors": {
    en: ["Named base colors", "Shade generation", "UnoCSS theme colors"],
    zh: ["带名称的基础色", "生成色阶", "UnoCSS 主题颜色"],
  },
  "hexo-unocss": {
    en: ["Hexo article markup", "UnoCSS integration during site generation", "CSS for article utilities"],
    zh: ["Hexo 文章标记", "建站时集成 UnoCSS", "文章中使用的原子样式"],
  },
  "lodash-imports": {
    en: ["Lodash API names", "Auto-import configuration and source transform", "Imports in the compiled module"],
    zh: ["Lodash API 名称", "自动导入配置与源码转换", "编译模块中的导入语句"],
  },
  "matchinitx": {
    en: ["Input text and extra arguments", "String and regular expression rules", "Structured results"],
    zh: ["输入文本与附加参数", "字符串与正则规则", "结构化结果"],
  },
  "nano-pastel": {
    en: ["Group keys and palette", "Alternating or hash-based color selection", "Color values keyed by group"],
    zh: ["分组键与色板", "交替选色或哈希选色", "按分组键索引的颜色"],
  },
  "uni-routefinity": {
    en: ["Navigation requests", "Logical history and native stack policy", "Page transition or fallback"],
    zh: ["导航请求", "逻辑历史与原生栈策略", "页面跳转或回退"],
  },
}
