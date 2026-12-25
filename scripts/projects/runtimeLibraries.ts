import type { GeneratedProjectCandidate } from './types.ts'

export const runtimeLibraries: GeneratedProjectCandidate[] = [
  {
    id: "bigseek",
    name: "bigseek",
    category: "Full-text search",
    runtime: "Rust + WebAssembly",
    description: "A CJK-aware bigram full-text index with a native builder and WebAssembly query runtime.",
    descriptionZh: "面向中日韩文本的二元组全文索引，包含原生构建器和 WebAssembly 查询运行时。",
    repo: "https://github.com/imba97/bigseek",
    lastVerified: "2026-12-25",
    commands: ["cargo test --workspace"],
    example: {
      en: "With Markdown posts in `posts/`, run `cargo run --release --bin build-index -- --posts-dir ./posts --output ./search.idx --verify` to build and check the binary index.",
      zh: "将 Markdown 文章放在 `posts/`，执行 `cargo run --release --bin build-index -- --posts-dir ./posts --output ./search.idx --verify` 生成并校验二进制索引。",
    },
    architecture: {
      en: "The Rust builder records bigram postings in a binary index. A compatible WebAssembly runtime can query that file in a browser without sending each query to a server.",
      zh: "Rust 构建器把二元组倒排数据写入二进制索引。浏览器中的 WebAssembly 运行时可以直接查询该文件，避免逐次请求服务器。",
    },
    question: {
      en: "Which package belongs in a frontend?",
      zh: "网页前端应该安装哪个包？",
    },
    answer: {
      en: "Use the [bigseek-js client](/projects/bigseek-js/) with `pnpm add bigseek`. Deploy the built index alongside the runtime files.",
      zh: "使用 [bigseek-js 客户端](/zh/projects/bigseek-js/)，执行 `pnpm add bigseek`，将建好的索引随运行时文件一起部署。",
    },
  },
  {
    id: "bigseek-js",
    name: "bigseek-js",
    category: "Browser search client",
    runtime: "TypeScript + WebAssembly",
    description: "The bigseek npm package queries Bigseek indexes in the browser using WebAssembly, with an optional MiniSearch fallback.",
    descriptionZh: "浏览器端的 bigseek npm 包通过 WebAssembly 查询 Bigseek 索引，可选用 MiniSearch 回退。",
    repo: "https://github.com/imba97/bigseek-js",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm test"],
    example: {
      en: "Run `pnpm add bigseek` in the web app. Configure `serveSearch` in a worker with the JavaScript glue, Wasm and index URLs. Query it from the page with `createSearchClient`.",
      zh: "在应用中执行 `pnpm add bigseek`。在 Worker 里为 `serveSearch` 配置加载脚本、Wasm 和索引地址，在页面中用 `createSearchClient` 查询。",
    },
    architecture: {
      en: "The client loads a binary index built by [Bigseek](/projects/bigseek/). Subscriptions expose readiness, the active engine and errors so the search UI can respond to loading failures.",
      zh: "客户端加载 [Bigseek](/zh/projects/bigseek/) 生成的二进制索引。界面可订阅就绪状态、当前引擎和错误，并在加载失败时提示用户。",
    },
    question: {
      en: "What if the Wasm files are missing?",
      zh: "Wasm 文件缺失时怎么办？",
    },
    answer: {
      en: "Check all three asset URLs. For a fallback, configure `createMiniSearchFallback` with a separate JSON document source.",
      zh: "先检查三个资源地址。如需回退，使用 `createMiniSearchFallback` 并另外提供 JSON 文档源。",
    },
  },
  {
    id: "crate-plugin-kit",
    name: "crate-plugin-kit",
    category: "Rust plugin system",
    runtime: "Rust",
    description: "A Cargo-based plugin system that installs cdylib plugins from crates.io and loads them at runtime.",
    descriptionZh: "基于 Cargo 的插件系统，可从 crates.io 安装 cdylib 插件并在运行时加载。",
    repo: "https://github.com/imba97/crate-plugin-kit",
    lastVerified: "2026-12-25",
    commands: ["cargo test --workspace"],
    example: {
      en: "Run `cargo add crate-plugin-kit` in a Rust host. Configure `CratePluginKit` with `KitConfig` and test with a trusted plugin built for the same target.",
      zh: "在 Rust 宿主中执行 `cargo add crate-plugin-kit`。通过 `KitConfig` 配置 `CratePluginKit`，用面向相同目标平台构建且可信的插件测试。",
    },
    architecture: {
      en: "A plugin provides a `cdylib` artifact. The kit handles installation and lookup while the host and plugin agree on the exported native interface.",
      zh: "插件提供 `cdylib` 产物。工具包负责安装与查找，宿主与插件需约定导出的原生接口。",
    },
    question: {
      en: "How can a maintainer package prebuilt assets?",
      zh: "如何打包预编译产物？",
    },
    answer: {
      en: "Install the separate helper with `cargo install crate-plugin-kit --bin plugin-asset` and inspect `plugin-asset --help` for packaging options.",
      zh: "运行 `cargo install crate-plugin-kit --bin plugin-asset` 安装辅助程序，通过 `plugin-asset --help` 查看打包选项。",
    },
  },
  {
    id: "npm-plugin-kit",
    name: "npm-plugin-kit",
    category: "npm plugin system",
    runtime: "TypeScript",
    description: "A simple npm-based plugin system for installing and loading JavaScript or TypeScript capabilities.",
    descriptionZh: "简单的 npm 插件系统，用于安装和加载 JavaScript 或 TypeScript 能力。",
    repo: "https://github.com/imba97/npm-plugin-kit",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm test"],
    example: {
      en: "Install `npm-plugin-kit`. Create a host with `createNpmPlugin('my-app')`, install a trusted package with `install` and load it by the same name with `load`.",
      zh: "安装 `npm-plugin-kit`。通过 `createNpmPlugin('my-app')` 创建宿主，用 `install` 安装可信包，再用 `load` 按同一包名加载。",
    },
    architecture: {
      en: "The host ID scopes the installation directory. `list()` separates package metadata from the kit’s installation records so the host can display both.",
      zh: "宿主 ID 决定安装目录。`list()` 区分包元数据与工具包的安装记录，方便宿主分别展示。",
    },
    question: {
      en: "How do I use a specific npm executable in Electron?",
      zh: "Electron 中如何指定 npm 可执行文件？",
    },
    answer: {
      en: "Pass an explicit `npmPath` when calling `createNpmPlugin` if the packaged app cannot find npm on its process path.",
      zh: "如果打包后的应用无法从进程路径找到 npm，调用 `createNpmPlugin` 时显式传入 `npmPath`。",
    },
  },
  {
    id: "fs-ctx",
    name: "fs-ctx",
    category: "Cross-process state",
    runtime: "TypeScript",
    description: "A Node.js library for sharing reactive state across processes through files.",
    descriptionZh: "用于跨进程共享数据的响应式文件系统上下文库。",
    repo: "https://github.com/imba97/fs-ctx",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm test"],
    example: {
      en: "Install `fs-ctx` in two Node.js programs. In one, set `ctx.value.count` on a file context. In the other, call `createFileContext` with the same name and await `ctx.ready()`.",
      zh: "在两个 Node.js 程序中安装 `fs-ctx`。在一端修改文件上下文的 `ctx.value.count`，另一端用相同名称调用 `createFileContext` 并等待 `ctx.ready()`。",
    },
    architecture: {
      en: "Both processes resolve a context name to shared file-backed state. Changes flow in either direction when both sides observe the same context.",
      zh: "两个进程通过上下文名称定位同一份文件状态。双方观察同一上下文时，任意一端的更改都可以同步给另一端。",
    },
    question: {
      en: "Why is the first read empty?",
      zh: "为什么第一次读取为空？",
    },
    answer: {
      en: "Wait for `ctx.ready()` before reading the initial value. Check the context name and whether both processes can reach the same file.",
      zh: "首次读值前等待 `ctx.ready()`，并检查上下文名称是否一致、两个进程能否访问同一文件。",
    },
  },
  {
    id: "ext-kit",
    name: "ext-kit",
    category: "Browser extension toolkit",
    runtime: "TypeScript + Manifest V3",
    description: "Shared building blocks for Manifest V3 browser extension projects.",
    descriptionZh: "面向 Manifest V3 浏览器扩展项目的共享基础组件。",
    repo: "https://github.com/imba97/ext-kit",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm build"],
    example: {
      en: "Install `@ext-kit/messaging` for request and reply handling or `@ext-kit/storage` for reactive state. Start with `defineMessaging({ namespace: 'my-ext' })` on both sides.",
      zh: "用 `@ext-kit/messaging` 处理请求和应答，用 `@ext-kit/storage` 管理响应式状态。通信两端可先调用 `defineMessaging({ namespace: 'my-ext' })`。",
    },
    architecture: {
      en: "Messaging connects the extension pages and background worker. Storage exposes a Vue ref over a local browser storage backend and propagates changes across contexts.",
      zh: "消息模块连接扩展页面与后台工作线程。存储模块通过 Vue ref 暴露浏览器本地数据并在多个上下文中同步变化。",
    },
    question: {
      en: "Can I choose IndexedDB for storage?",
      zh: "存储可以选择 IndexedDB 吗？",
    },
    answer: {
      en: "Yes. `defineStorage` supports both `indexed-db` and `chrome-storage` backends. Pick the backend when defining the shared value.",
      zh: "可以。`defineStorage` 支持 `indexed-db` 和 `chrome-storage`，定义共享值时选择后端。",
    },
  },
]
