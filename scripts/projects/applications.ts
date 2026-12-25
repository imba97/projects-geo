import type { GeneratedProjectCandidate } from './types.ts'

export const applications: GeneratedProjectCandidate[] = [
  {
    id: "triggerix",
    name: "Triggerix",
    category: "Trigger engine",
    runtime: "TypeScript",
    description: "Triggerix defines, validates, edits and runs event-condition-action rules as data.",
    descriptionZh: "Triggerix 将事件、条件和动作组合成可校验、编辑和执行的规则。",
    repo: "https://github.com/triggerix-collective/triggerix",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm stub", "pnpm build"],
    example: {
      en: "Run `npm install triggerix` in a consumer project. Define a button event with `defineTrigger`, register a log action on `createRuntime()` and emit the matching event.",
      zh: "在应用中执行 `npm install triggerix`。用 `defineTrigger` 描述按钮事件，在 `createRuntime()` 创建的运行时上注册日志动作，再触发对应事件。",
    },
    architecture: {
      en: "`@triggerix/schema` builds definitions. The validator checks them before the runtime matches an event and evaluates conditions. The registry gives action names their implementations.",
      zh: "`@triggerix/schema` 构建规则，校验器检查规则结构。运行时匹配事件、判断条件，再通过注册表找到动作实现。",
    },
    question: {
      en: "Can I build a rule editor without executing actions?",
      zh: "可以只编辑规则而不执行动作吗？",
    },
    answer: {
      en: "Use the headless `@triggerix/editor` and validator. Attach `@triggerix/runtime` where events should actually trigger actions.",
      zh: "在编辑端使用无界面核心 `@triggerix/editor` 和校验器。需要响应事件时再接入 `@triggerix/runtime`。",
    },
  },
  {
    id: "synra",
    name: "Synra",
    category: "Cross-platform application",
    runtime: "TypeScript",
    description: "Synra shares a Vue frontend and plugin host across web, Electron and mobile applications.",
    descriptionZh: "Synra 的 Web、Electron 和移动应用共用 Vue 前端与插件宿主。",
    repo: "https://github.com/synra-app/synra",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm dev"],
    example: {
      en: "Open the URL printed by the frontend dev server. For a desktop session, run `pnpm dev:electron` from the workspace root.",
      zh: "打开前端开发服务器输出的地址。需要桌面环境时，在工作区根目录运行 `pnpm dev:electron`。",
    },
    architecture: {
      en: "`apps/frontend` renders the shared interface. `apps/electron` and `apps/mobile` integrate it with each platform. The host manages plugin registration and lifecycle.",
      zh: "`apps/frontend` 渲染共享界面，`apps/electron` 和 `apps/mobile` 负责各平台集成。宿主管理插件注册和生命周期。",
    },
    question: {
      en: "How do I start a mobile target?",
      zh: "如何启动移动端？",
    },
    answer: {
      en: "Use `pnpm dev:android` or `pnpm dev:ios` with the corresponding native toolchain. Start with the web target to check shared UI changes.",
      zh: "安装相应的原生工具链后使用 `pnpm dev:android` 或 `pnpm dev:ios`。共享界面改动可先在 Web 端验证。",
    },
    inDevelopment: {
      en: "The plugin SDK prototype adds `ctx.page.register` on entry and `useSynraNavigate()` for switching pages by path or key. Both depend on a matching host.",
      zh: "插件 SDK 原型支持在进入插件时调用 `ctx.page.register` 注册页面，并通过 `useSynraNavigate()` 按路径或键名切换页面。两者均需配套宿主。",
    },
  },
  {
    id: "cross-craft",
    name: "cross-craft",
    category: "Cross-platform starter",
    runtime: "TypeScript + Vite+",
    description: "A Vite+ monorepo starter for Web, Capacitor, and Electron applications.",
    descriptionZh: "基于 Vite+ 的跨端项目脚手架，在同一仓库开发 Web、Capacitor 和 Electron 应用。",
    repo: "https://github.com/imba97/cross-craft",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm dev"],
    example: {
      en: "Start with the browser build. Use `pnpm dev:electron` to check desktop integration or `pnpm dev:android` for an Android target.",
      zh: "先在浏览器中启动应用，再用 `pnpm dev:electron` 检查桌面集成，或用 `pnpm dev:android` 调试安卓端。",
    },
    architecture: {
      en: "The frontend holds common UI. Electron supplies the desktop shell and Capacitor connects the mobile app with native capabilities.",
      zh: "公共界面由前端实现，Electron 提供桌面外壳，Capacitor 让移动端访问原生能力。",
    },
    question: {
      en: "Where should I change a screen used on every platform?",
      zh: "多个平台共用的界面改在哪里？",
    },
    answer: {
      en: "Edit the shared frontend first. Keep native calls behind the target integration and check them in that target’s development session.",
      zh: "先修改共享前端。原生调用放在平台集成层，并在对应平台的开发环境中检查。",
    },
  },
  {
    id: "offer-hunter",
    name: "Offer Hunter",
    category: "AI browser extension",
    runtime: "TypeScript + Manifest V3",
    description: "An AI browser extension that matches resumes to job descriptions and generates tailored outreach when the fit is high.",
    descriptionZh: "AI 浏览器扩展，用于分析简历与岗位 JD 的匹配度，并在匹配度高时生成定制打招呼语。",
    repo: "https://github.com/imba97/offer-hunter",
    docsUrl: "https://github.com/imba97/offer-hunter/tree/main/docs",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm build"],
    example: {
      en: "Load `extension/` as an unpacked extension in Chromium. Check the selected provider and the résumé you intend to use before scoring a posting.",
      zh: "在 Chromium 中加载已解压的 `extension/` 目录。评分前核对所选模型服务和准备使用的简历。",
    },
    architecture: {
      en: "Site adapters extract the posting. The extension uses IndexedDB for local state and passes the relevant text to the configured provider for analysis.",
      zh: "站点适配器提取职位信息。扩展用 IndexedDB 保存本地状态，并将相关文本交给配置的模型服务分析。",
    },
    question: {
      en: "Does local storage mean the model runs locally?",
      zh: "本地存储意味着模型也在本地运行吗？",
    },
    answer: {
      en: "No. Review the selected provider before submitting a résumé. A remote model receives the text used for scoring and drafting.",
      zh: "不一定。提交简历前请确认模型服务的地址。远程模型会收到用于评分和撰写草稿的文本。",
    },
  },
  {
    id: "spotlight",
    name: "Spotlight",
    category: "AI interaction tooling",
    runtime: "Rust",
    description: "Spotlight lets an AI assistant highlight a clickable region on a Windows desktop and guide users through a sequence of steps.",
    descriptionZh: "Spotlight 让 AI 助手在 Windows 桌面上高亮可点击区域，逐步引导用户操作。",
    repo: "https://github.com/imba97/spotlight",
    lastVerified: "2026-12-25",
    commands: ["cargo build --release", "./target/release/spotlight.exe doctor"],
    example: {
      en: "On Windows with Rust 1.88 or newer, run `spotlight capture --json` with the built executable. Use the returned capture ID and its coordinate mapping for `spotlight show`.",
      zh: "在 Windows 上使用 Rust 1.88 或更高版本构建。用生成的程序执行 `spotlight capture --json`，将返回的截图 ID 和坐标映射交给 `spotlight show`。",
    },
    architecture: {
      en: "The overlay dims the surrounding screen. The highlighted area passes clicks to the application underneath. A scene file can describe several steps.",
      zh: "遮罩压暗目标周围的屏幕，高亮区域允许点击穿透到下方应用。场景文件可以描述多个引导步骤。",
    },
    question: {
      en: "How do I stop a walkthrough?",
      zh: "如何结束引导？",
    },
    answer: {
      en: "Use the stop control on the card or run `spotlight clear`. Check `spotlight status` before starting another scene.",
      zh: "使用卡片上的停止按钮或执行 `spotlight clear`。开始新场景前可用 `spotlight status` 查看状态。",
    },
    inDevelopment: {
      en: "Custom `buttons` can carry a label, value and action. The prototype exposes the most recent choice through `status.last_action`.",
      zh: "自定义 `buttons` 可指定标签、返回值和动作。原型通过 `status.last_action` 提供最近一次操作结果。",
    },
  },
  {
    id: "h2l-ranking",
    name: "h2l-ranking",
    category: "Vue component",
    runtime: "Vue",
    description: "A reusable Vue 3 tier list component with image previews, tooltips and responsive layout.",
    descriptionZh: "可嵌入 Vue 3 项目的“从夯到拉”分级排行组件，支持图片预览、提示和响应式布局。",
    repo: "https://github.com/imba97/h2l-ranking",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm dev"],
    example: {
      en: "In a Vue 3 app, run `pnpm add h2l-ranking`. Import the default `H2lRanking` component and `h2l-ranking/style.css`, then pass your tier data to the component.",
      zh: "在 Vue 3 应用中运行 `pnpm add h2l-ranking`。导入默认组件 `H2lRanking` 和 `h2l-ranking/style.css`，再传入分级数据。",
    },
    architecture: {
      en: "The host supplies items and tier definitions. The component renders the rows, tooltips and image viewer. The application decides how to persist edits.",
      zh: "宿主传入项目和等级定义。组件渲染分级行、提示和图片预览，应用决定如何保存编辑结果。",
    },
    question: {
      en: "Where can I drag images into tiers directly?",
      zh: "在哪里可以直接拖动图片排行？",
    },
    answer: {
      en: "Use [h2l-ranking-web](/projects/h2l-ranking-web/) for a complete board with browser storage. Install the component to embed a board in your own application.",
      zh: "使用 [h2l-ranking-web](/zh/projects/h2l-ranking-web/) 可直接操作并在浏览器保存。需要嵌入自己的应用时再安装组件。",
    },
  },
  {
    id: "h2l-ranking-web",
    name: "h2l-ranking-web",
    category: "Ranking web app",
    runtime: "Vue",
    description: "A browser app for dragging local images or images from URLs into ranked tiers and saving the board locally.",
    descriptionZh: "将本地图片或网络图片拖到不同等级、在浏览器中保存结果的排行应用。",
    repo: "https://github.com/imba97/h2l-ranking-web",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm dev"],
    example: {
      en: "Open the development URL, add an image from disk or a URL and drag it into a tier. Reload the same browser profile to check persistence.",
      zh: "打开开发服务器地址，从本地或网址添加图片，拖到一个等级中。用同一浏览器配置刷新页面，检查结果是否保留。",
    },
    architecture: {
      en: "The app manages image input and drag events around the [Vue component](/projects/h2l-ranking/). IndexedDB and localStorage keep the board in the current browser.",
      zh: "应用围绕 [Vue 组件](/zh/projects/h2l-ranking/) 处理图片输入和拖动事件。IndexedDB 与 localStorage 保存当前浏览器中的数据。",
    },
    question: {
      en: "Why is a board missing in another browser?",
      zh: "为什么换浏览器后找不到排行？",
    },
    answer: {
      en: "The board belongs to the original site and browser profile. Check that profile before clearing site data or changing the development port.",
      zh: "数据保存在原站点与浏览器配置下。清除站点数据或更改开发端口前，请先检查原来的浏览器配置。",
    },
  },
  {
    id: "btools-vue",
    name: "Btools-vue",
    category: "Browser extension",
    runtime: "TypeScript + Vue",
    description: "A Vue-based rewrite of the Btools browser extension.",
    descriptionZh: "Btools 浏览器扩展的 Vue 重构版本。",
    repo: "https://github.com/imba97/Btools-vue",
    lastVerified: "2026-12-25",
    commands: ["npm install", "npm run build:chrome"],
    example: {
      en: "For a Firefox package use `npm run build:firefox`. During development, `npm run c` and `npm run f` watch Chrome and Firefox sources respectively.",
      zh: "Firefox 构建使用 `npm run build:firefox`。开发时，`npm run c` 和 `npm run f` 分别监听 Chrome 与 Firefox 的改动。",
    },
    architecture: {
      en: "The webpack scripts choose a browser target before packaging. Browser listeners connect site actions with the Vue interface.",
      zh: "webpack 脚本在打包前选择目标浏览器，扩展监听器把站点操作连接到 Vue 界面。",
    },
    question: {
      en: "Which repository uses Vitesse?",
      zh: "哪一个仓库使用 Vitesse？",
    },
    answer: {
      en: "[Btools Vitesse](/projects/btools-vitesse/) has its own build scripts. This checkout uses npm and webpack.",
      zh: "[Btools Vitesse](/zh/projects/btools-vitesse/) 有单独的构建脚本。当前仓库使用 npm 和 webpack。",
    },
  },
  {
    id: "btools-vitesse",
    name: "btools-vitesse",
    category: "Browser extension",
    runtime: "TypeScript + Vue",
    description: "A Bilibili-focused browser enhancement extension built around the Vitesse web extension stack.",
    descriptionZh: "基于 Vitesse WebExtension 技术栈、面向哔哩哔哩的浏览器增强扩展。",
    repo: "https://github.com/imba97/btools-vitesse",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm build"],
    example: {
      en: "Load the generated `extension/` directory in the browser. Rebuild after changing a content script and reload the extension before refreshing the target page.",
      zh: "在浏览器加载生成的 `extension/` 目录。修改内容脚本并构建后，先重新加载扩展，再刷新目标页面。",
    },
    architecture: {
      en: "The build produces the web interface, background logic and content scripts separately. The manifest ties these parts together in the extension directory.",
      zh: "构建过程分别生成界面、后台逻辑与内容脚本，再由扩展目录下的清单文件把它们关联起来。",
    },
    question: {
      en: "How do I build a ZIP archive?",
      zh: "如何生成 ZIP 压缩包？",
    },
    answer: {
      en: "After `pnpm build` finishes, run `pnpm pack:zip` to package the extension directory as `extension.zip`.",
      zh: "执行 `pnpm build` 后运行 `pnpm pack:zip`，将扩展目录打包为 `extension.zip`。",
    },
  },
]
