import type { GeneratedProjectCandidate } from './types.ts'

export const tooling: GeneratedProjectCandidate[] = [
  {
    id: "harbor",
    name: "Harbor",
    category: "Cargo release orchestration",
    runtime: "Rust",
    description: "Harbor plans Cargo workspace releases, checks tags and publishes crates in dependency order.",
    descriptionZh: "Harbor 按依赖顺序编排 Cargo 工作区的发布，支持标签预检和中断后续发。",
    repo: "https://github.com/imba97/harbor",
    lastVerified: "2026-12-25",
    commands: ["cargo test --workspace"],
    example: {
      en: "Install with `cargo install harbor --locked`. Run `cargo harbor plan` at the root of your Cargo workspace to inspect release order without uploading any crates.",
      zh: "通过 `cargo install harbor --locked` 安装。在 Cargo 工作区根目录运行 `cargo harbor plan`，检查发布顺序，期间不会上传任何包。",
    },
    architecture: {
      en: "Harbor sorts dependencies before their consumers. A preflight catches cycles and conflicts with `publish = false` before the registry receives an upload.",
      zh: "Harbor 将依赖排在使用它的包之前。预检会在上传前发现依赖环以及与 `publish = false` 冲突的配置。",
    },
    question: {
      en: "What happens after a partial release?",
      zh: "部分发布成功后能继续吗？",
    },
    answer: {
      en: "A retry treats versions already on the registry as complete. Check the plan and tag again before resuming.",
      zh: "可以。重试时已存在于注册表中的版本会被视为已完成，继续前应再次检查计划和标签。",
    },
  },
  {
    id: "ontograph-cli",
    name: "ontograph-cli",
    category: "Knowledge graph CLI",
    runtime: "TypeScript",
    description: "An entity-relationship knowledge graph CLI for adding entities, relating them, and querying the graph.",
    descriptionZh: "实体关系知识图谱 CLI，用于添加实体、建立关系并查询图谱。",
    repo: "https://github.com/imba97/ontograph-cli",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm test"],
    example: {
      en: "With the CLI on your path, run `ontograph add person --name Ada`, then `ontograph search Ada`. Use the returned entity ID in a relationship command.",
      zh: "将 CLI 放入可执行路径后，运行 `ontograph add person --name Ada` 和 `ontograph search Ada`。创建关联时使用返回的实体 ID。",
    },
    architecture: {
      en: "The CLI stores entities by ID and connects them with typed edges. `ontograph related` reads a neighborhood and `ontograph inspect` opens the inspector.",
      zh: "CLI 按 ID 存储实体，通过带类型的边连接实体。`ontograph related` 查询相邻实体，`ontograph inspect` 启动查看器。",
    },
    question: {
      en: "How can an agent learn the commands?",
      zh: "如何让编程助手了解这些命令？",
    },
    answer: {
      en: "The repository includes `skills/ontograph/SKILL.md`. To install it, replace `your-agent` in `pnpx skills add imba97/ontograph-cli -g -a your-agent` with your agent name.",
      zh: "仓库提供 `skills/ontograph/SKILL.md`。将 `pnpx skills add imba97/ontograph-cli -g -a your-agent` 中的 `your-agent` 替换为助手名称即可安装技能。",
    },
  },
  {
    id: "unplugin-build-stamp",
    name: "unplugin-build-stamp",
    category: "Build tooling",
    runtime: "TypeScript + unplugin",
    description: "Inject Git hash, package version, and build time into an application as constants through unplugin.",
    descriptionZh: "通过 unplugin 将 Git hash、包版本和构建时间注入应用常量。",
    repo: "https://github.com/imba97/unplugin-build-stamp",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm test"],
    example: {
      en: "Add `unplugin-build-stamp` as a development dependency. For Vite, register the default export from `unplugin-build-stamp/vite` as a plugin and show the stamp on an About screen.",
      zh: "将 `unplugin-build-stamp` 添加为开发依赖。在 Vite 中注册 `unplugin-build-stamp/vite` 的默认导出插件，在关于页展示构建标记。",
    },
    architecture: {
      en: "The plugin reads metadata during the build. The app can consume a build stamp without executing Git on the client device.",
      zh: "插件在构建期间读取元数据。应用可直接读取构建标记，客户端无需执行 Git。",
    },
    question: {
      en: "Will a new commit change an already built page?",
      zh: "提交新代码后，旧页面的版本信息会变化吗？",
    },
    answer: {
      en: "The stamp records the build that produced the files. Rebuild and deploy the new bundle to display the new revision.",
      zh: "标记对应生成文件时的版本。需要重新构建和部署，页面才会显示新的提交信息。",
    },
  },
  {
    id: "stagetty",
    name: "stagetty",
    category: "CLI terminal UI",
    runtime: "TypeScript",
    description: "A TTY stage renderer with rolling log output for CLI tools.",
    descriptionZh: "在命令行中分阶段展示进度和滚动日志的终端渲染器。",
    repo: "https://github.com/imba97/stagetty",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm build"],
    example: {
      en: "Run `pnpm add stagetty` in a Node.js CLI project. Use `runStageCommand` to run a build with a stage title and a rolling view of its output.",
      zh: "在 Node.js 命令行项目运行 `pnpm add stagetty`。用 `runStageCommand` 执行构建，并显示阶段标题和滚动日志。",
    },
    architecture: {
      en: "A command produces lines while the renderer updates a bounded terminal region. The caller supplies the work and chooses how to present each stage.",
      zh: "命令持续输出日志，渲染器更新终端中的有限区域。调用方提供任务并决定每个阶段的展示方式。",
    },
    question: {
      en: "Can I supply my own log source?",
      zh: "能接入已有的日志来源吗？",
    },
    answer: {
      en: "Use `StageRenderer` directly to feed lines from an existing task. The command helper is convenient when the task is a subprocess.",
      zh: "可以直接使用 `StageRenderer` 接收已有任务的日志。任务是子进程时，可使用命令封装。",
    },
  },
  {
    id: "picgo-plugin-ftp-uploader",
    name: "PicGo FTP uploader",
    category: "PicGo plugin",
    runtime: "TypeScript",
    description: "A PicGo uploader plugin for sending images through FTP.",
    descriptionZh: "通过 FTP 上传图片的 PicGo 插件。",
    repo: "https://github.com/imba97/picgo-plugin-ftp-uploader",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm build"],
    example: {
      en: "In PicGo, install `picgo-plugin-ftp-uploader` and select a local JSON configuration. Test a small image against a staging FTP directory and open the returned URL.",
      zh: "在 PicGo 中安装 `picgo-plugin-ftp-uploader`，选择本地 JSON 配置。先将小图传入测试 FTP 目录，打开返回的网址检查。",
    },
    architecture: {
      en: "The selected profile supplies a server and path templates. The adapter writes the file to `uploadPath` and combines `url` with `path` for the link.",
      zh: "选中的配置提供服务器与路径模板。适配器把文件写入 `uploadPath`，再组合 `url` 与 `path` 生成链接。",
    },
    question: {
      en: "Why can an upload succeed while the link returns 404?",
      zh: "为什么上传成功后访问链接却返回 404？",
    },
    answer: {
      en: "Check how the web server maps the FTP directory to the public URL. Compare the expanded filename in both templates.",
      zh: "检查 Web 服务器中 FTP 目录与公开网址的映射，核对两份模板展开后的文件名。",
    },
  },
  {
    id: "picgo-plugin-sftp-uploader",
    name: "PicGo SFTP uploader",
    category: "PicGo plugin",
    runtime: "TypeScript",
    description: "A PicGo uploader plugin for sending images through SFTP.",
    descriptionZh: "通过 SFTP 上传图片的 PicGo 插件。",
    repo: "https://github.com/imba97/picgo-plugin-sftp-uploader",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm build"],
    example: {
      en: "Install `picgo-plugin-sftp-uploader` in PicGo. Point it at a local JSON profile and verify an upload to a test directory with the selected SSH account.",
      zh: "在 PicGo 中安装 `picgo-plugin-sftp-uploader`，指定本地 JSON 配置，用选中的 SSH 账号向测试目录上传一张图片。",
    },
    architecture: {
      en: "The profile separates the SSH connection and remote filesystem from the public site URL. A private key path points to a local file on the machine running PicGo.",
      zh: "配置将 SSH 连接、远端文件系统与网站地址分开。私钥路径指向运行 PicGo 的机器上的本地文件。",
    },
    question: {
      en: "Which field sets the destination directory?",
      zh: "哪个字段决定文件写入位置？",
    },
    answer: {
      en: "Set `uploadPath` to the remote filesystem path. Use `path` for the web-facing path and verify that the SSH user can write to the target.",
      zh: "用 `uploadPath` 设置远端文件系统路径，`path` 表示网页访问路径。还需确认 SSH 用户能写入目标目录。",
    },
  },
  {
    id: "simple-sftp-uploader",
    name: "simple-sftp-uploader",
    category: "Build upload plugin",
    runtime: "TypeScript + unplugin",
    description: "A bundler-agnostic plugin for uploading a project dist directory to a remote server over SFTP.",
    descriptionZh: "适配多种打包工具，通过 SFTP 将构建目录上传到远端服务器。",
    repo: "https://github.com/imba97/simple-sftp-uploader",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm test"],
    example: {
      en: "Add `simple-sftp-uploader` as a dev dependency. With Vite, import the plugin from `simple-sftp-uploader/vite` and point its first build at a test directory.",
      zh: "添加开发依赖 `simple-sftp-uploader`。在 Vite 中从 `simple-sftp-uploader/vite` 导入插件，首次构建请使用测试目录。",
    },
    architecture: {
      en: "The bundler writes the output directory before the adapter transfers files. Each bundler entry connects its lifecycle to the shared upload logic.",
      zh: "打包工具先写入输出目录，适配器再传输文件。各构建工具的入口将自身生命周期连接到共享上传逻辑。",
    },
    question: {
      en: "When should I use the PicGo plugin instead?",
      zh: "上传单张图片该选哪个工具？",
    },
    answer: {
      en: "Use [PicGo SFTP](/projects/picgo-plugin-sftp-uploader/) for an image URL from PicGo. Use this plugin to transfer build output such as `dist/`.",
      zh: "需要 PicGo 返回单张图片地址时选用 [PicGo SFTP](/zh/projects/picgo-plugin-sftp-uploader/)。本插件用于传输 `dist/` 等构建目录。",
    },
  },
  {
    id: "charbi-font",
    name: "charbi-font",
    category: "Font tooling",
    runtime: "TypeScript",
    description: "The @uiron/charbi package scans source text and builds smaller Chinese fonts from the characters in use.",
    descriptionZh: "@uiron/charbi 扫描源码中使用的字符，按需生成精简的中文字体。",
    repo: "https://github.com/imba97/charbi-font",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm test"],
    example: {
      en: "Run `pnpm add @uiron/charbi`. Import `defineConfig` from `@uiron/charbi/config` and choose source directories and extensions that include the visible text.",
      zh: "运行 `pnpm add @uiron/charbi`。从 `@uiron/charbi/config` 导入 `defineConfig`，指定包含页面文字的源码目录和扩展名。",
    },
    architecture: {
      en: "The scanner collects characters from matched files. The builder subsets the selected fonts and can publish versioned assets to a CDN.",
      zh: "扫描器从匹配的文件中收集字符，构建器按字符集裁剪字体，并可将分版本的产物上传到 CDN。",
    },
    question: {
      en: "Why does text from an API use a fallback font?",
      zh: "为什么接口返回的文字显示为后备字体？",
    },
    answer: {
      en: "Runtime text may contain characters absent from the scanned sources. Include representative text in a scanned file and rebuild the font.",
      zh: "运行时文本可能包含源码中没有的字。将代表性文本放入扫描范围，重新构建字体。",
    },
  },
  {
    id: "yyds-lang",
    name: "yyds-lang",
    category: "Programming language",
    runtime: "TypeScript",
    description: "TypeScript tools for YYDS grammar, parsing, semantic diagnostics, formatting and editor integration.",
    descriptionZh: "YYDS 的 TypeScript 语言工具链，提供语法解析、语义诊断、格式化和编辑器支持。",
    repo: "https://github.com/yyds-lang/yyds",
    docsUrl: "https://github.com/yyds-lang/yyds/tree/main/docs",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm test"],
    example: {
      en: "Use Node.js 22.12 or later and the workspace pnpm version. Compare `fixtures/valid` with `fixtures/invalid` before changing a grammar rule.",
      zh: "使用 Node.js 22.12 或更高版本和工作区指定的 pnpm。修改语法规则前，对照 `fixtures/valid` 与 `fixtures/invalid` 的输入样例。",
    },
    architecture: {
      en: "The parser produces the syntax tree specified in `docs/ast-contract.md`. The semantic and language-service packages use it for diagnostics and editing. The workspace also includes a formatter and TextMate grammar.",
      zh: "解析器按 `docs/ast-contract.md` 生成语法树。语义分析和语言服务包据此提供诊断与编辑支持。工作区还包含格式化工具和 TextMate 语法。",
    },
    question: {
      en: "Where is the website development task?",
      zh: "仓库里还有网站开发任务吗？",
    },
    answer: {
      en: "The website app was removed. Run `pnpm test` for package tests or `pnpm build` for the tools. Start with [the grammar specification](https://github.com/yyds-lang/yyds/blob/main/docs/grammar-spec.md) for language changes.",
      zh: "网站应用已移出仓库。运行 `pnpm test` 测试各包，运行 `pnpm build` 构建工具链。语言改动可先阅读[语法规范](https://github.com/yyds-lang/yyds/blob/main/docs/grammar-spec.md)。",
    },
  },
]
