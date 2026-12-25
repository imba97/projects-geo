import type { GeneratedProjectCandidate } from './types.ts'

export const frontendLibraries: GeneratedProjectCandidate[] = [
  {
    id: "markdown-it-extra-link",
    name: "markdown-it-extra-link",
    category: "Markdown plugin",
    runtime: "TypeScript",
    description: "A markdown-it plugin that turns typed references to posts and GitHub repositories into links.",
    descriptionZh: "将文章编号、GitHub 仓库等类型化引用渲染为链接的 markdown-it 插件。",
    repo: "https://github.com/imba97/markdown-it-extra-link",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm test"],
    example: {
      en: "Register the plugin with markdown-it and render `{link:github:imba97/blog-vite,My Blog}`. Check that the output uses the repository URL and the supplied label.",
      zh: "在 markdown-it 注册插件，渲染 `{link:github:imba97/blog-vite,My Blog}`。检查输出是否使用正确的仓库网址和自定义标题。",
    },
    architecture: {
      en: "Version 0.3.1 uses magic-mark to parse references. Each link type resolves a destination and label. Post links use the configured file globs and route pattern.",
      zh: "0.3.1 使用 magic-mark 解析引用，各链接类型分别确定目标地址与标题。文章链接依据配置的文件匹配规则和路由模板生成。",
    },
    question: {
      en: "Which entry should I use to generate a feed?",
      zh: "生成订阅源时用哪个入口？",
    },
    answer: {
      en: "Import `markdown-it-extra-link/rss` for the feed renderer. Check a sample article link against the URL pattern used on your site.",
      zh: "在订阅源渲染器中导入 `markdown-it-extra-link/rss`，选一条文章链接核对站点路由规则。",
    },
  },
  {
    id: "uno-colors",
    name: "uno-colors",
    category: "CSS tooling",
    runtime: "TypeScript",
    description: "A generator for UnoCSS color gradients.",
    descriptionZh: "UnoCSS 颜色渐变生成器。",
    repo: "https://github.com/imba97/uno-colors",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm test"],
    example: {
      en: "Add `uno-colors` to dev dependencies. In `uno.config.ts` set `theme.colors` to `unoColors({ primary: '#64cc96' })` and inspect the resulting palette.",
      zh: "安装开发依赖 `uno-colors`。在 `uno.config.ts` 中将 `theme.colors` 设为 `unoColors({ primary: '#64cc96' })`，查看生成色阶。",
    },
    architecture: {
      en: "The helper expands a map of color names at configuration time. UnoCSS consumes the resulting values when it generates utility rules.",
      zh: "工具在配置阶段展开具名颜色表。UnoCSS 生成原子样式时读取这些值。",
    },
    question: {
      en: "Where should I change a brand color?",
      zh: "修改品牌色应该改哪里？",
    },
    answer: {
      en: "Update the corresponding base color passed to `unoColors` and rebuild the theme. Components can keep using the same color name.",
      zh: "修改传给 `unoColors` 的对应基础色并重新构建主题。组件可以继续使用原来的颜色名。",
    },
  },
  {
    id: "hexo-unocss",
    name: "hexo-unocss",
    category: "Hexo plugin",
    runtime: "TypeScript",
    description: "UnoCSS support for writing Hexo articles with utility classes.",
    descriptionZh: "让 Hexo 文章可以使用 UnoCSS 工具类。",
    repo: "https://github.com/imba97/hexo-unocss",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm build"],
    example: {
      en: "Run `pnpm add hexo-unocss unocss` in a Hexo site. Configure the `unocss` section, add a utility class to an article and inspect the generated page.",
      zh: "在 Hexo 站点运行 `pnpm add hexo-unocss unocss`，设置 `unocss` 配置项，在一篇文章中添加原子类并检查生成页面。",
    },
    architecture: {
      en: "The plugin connects Hexo’s rendering lifecycle to UnoCSS. Utility classes found in article markup determine which styles are needed.",
      zh: "插件把 Hexo 的渲染流程与 UnoCSS 连接起来，根据文章标记中使用的类名生成对应样式。",
    },
    question: {
      en: "Are icons included with the plugin?",
      zh: "插件自带图标数据吗？",
    },
    answer: {
      en: "Install the icon data separately if you use icon utilities. The repository shows `@iconify/json` as an optional collection.",
      zh: "使用图标类时另行安装图标数据。仓库提供的可选全集是 `@iconify/json`。",
    },
  },
  {
    id: "lodash-imports",
    name: "lodash-imports",
    category: "Vite tooling",
    runtime: "TypeScript",
    description: "Options for automatically importing Lodash APIs in an unplugin-auto-import setup.",
    descriptionZh: "为 unplugin-auto-import 提供 Lodash 自动导入配置。",
    repo: "https://github.com/imba97/lodash-imports",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm test"],
    example: {
      en: "In a Vite project with unplugin-auto-import, install `lodash-imports` as a dev dependency and add `LodashImports()` to the `imports` array of `AutoImport`.",
      zh: "在已有 unplugin-auto-import 的 Vite 项目中安装开发依赖 `lodash-imports`，将 `LodashImports()` 加入 `AutoImport` 的 `imports` 数组。",
    },
    architecture: {
      en: "The package supplies a mapping of identifiers to modules. The auto-import plugin uses it during the build to insert imports for referenced names.",
      zh: "该包提供标识符到模块的映射，自动导入插件在构建时据此为使用到的名称插入导入语句。",
    },
    question: {
      en: "Why are the helper names still undefined?",
      zh: "为什么函数名仍然未定义？",
    },
    answer: {
      en: "Check that the build loads `AutoImport`, the current file is covered by its transform and the target Lodash package is installed.",
      zh: "检查构建是否加载了 `AutoImport`、当前文件是否在转换范围内，以及目标 Lodash 包是否已安装。",
    },
  },
  {
    id: "matchinitx",
    name: "matchinitx",
    category: "Matching utility",
    runtime: "TypeScript",
    description: "A TypeScript matcher for turning input strings into structured results using custom rules.",
    descriptionZh: "通过自定义规则把输入字符串转换为结构化结果的 TypeScript 匹配工具。",
    repo: "https://github.com/imba97/matchinitx",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm test"],
    example: {
      en: "Install `matchinitx` and create a matcher with `useInitxMatcher(resultFn)`. Give a rule `matching: ['foo', /^bar/]` and compare the results for `foo` and `bar123`.",
      zh: "安装 `matchinitx`，用 `useInitxMatcher(resultFn)` 创建匹配器。在规则中指定 `matching: ['foo', /^bar/]`，对比 `foo` 和 `bar123` 的结果。",
    },
    architecture: {
      en: "Rules carry custom fields alongside matching criteria. When a rule matches, the supplied result function builds a value from the rule data and remaining arguments.",
      zh: "规则同时携带匹配条件和自定义字段。命中后，结果函数使用规则数据和剩余参数生成返回值。",
    },
    question: {
      en: "How can I keep a command’s arguments?",
      zh: "如何保留命令后面的参数？",
    },
    answer: {
      en: "Call `matcher.match(rules, 'foo', 'extra')`. The result function receives the additional argument after the rule fields.",
      zh: "调用 `matcher.match(rules, 'foo', 'extra')`，结果函数在规则字段之后接收附加参数。",
    },
  },
  {
    id: "nano-pastel",
    name: "nano-pastel",
    category: "Color utility",
    runtime: "TypeScript",
    description: "A color generator that can separate neighboring groups by hue or assign stable pastels by key.",
    descriptionZh: "为相邻分组分配对比色，或按键名生成稳定浅色的配色工具。",
    repo: "https://github.com/imba97/nano-pastel",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm test"],
    example: {
      en: "Install `nano-pastel`, import `pastelsFor` and compare `pastelsFor(['one', 'two'])` with the same call using `{ strategy: 'hash' }` as the second argument.",
      zh: "安装 `nano-pastel` 并导入 `pastelsFor`。运行 `pastelsFor(['one', 'two'])`，再传入第二个参数 `{ strategy: 'hash' }` 比较结果。",
    },
    architecture: {
      en: "Alternating groups use separated hue ranges to keep neighbors distinguishable. Hash selection derives the choice from the group key.",
      zh: "交替分组利用不同色相范围区分相邻项。哈希模式根据分组键决定颜色。",
    },
    question: {
      en: "How can I keep colors stable after sorting?",
      zh: "排序后如何保持原来的颜色？",
    },
    answer: {
      en: "Use the hash strategy with stable group keys and the same palette. Use the alternating strategy when neighboring contrast matters more.",
      zh: "保持分组键和色板不变，选择哈希策略。若更重视相邻分组的区分度，可选择交替策略。",
    },
  },
  {
    id: "uni-routefinity",
    name: "uni-routefinity",
    category: "uni-app routing",
    runtime: "TypeScript",
    description: "Infinite logical history with a bounded page stack for uni-app routing.",
    descriptionZh: "为 uni-app 提供无限逻辑历史与有界页面栈的路由工具。",
    repo: "https://github.com/imba97/uni-routefinity",
    lastVerified: "2026-12-25",
    commands: ["pnpm install", "pnpm test"],
    example: {
      en: "Install `uni-routefinity`, call `setupUniRouter` during startup and obtain `useRouter()`. Navigate to a registered page and call `navigateBack()` to check the return path.",
      zh: "安装 `uni-routefinity`，启动时调用 `setupUniRouter`，通过 `useRouter()` 获取路由实例。前往已注册的页面后调用 `navigateBack()` 检查返回路径。",
    },
    architecture: {
      en: "The router records a logical path alongside the bounded native page stack. It consults this history when the native stack can no longer represent the full journey.",
      zh: "路由器在有限的原生页面栈之外记录逻辑路径。当原生栈无法完整表示访问过程时，路由器可根据历史选择回退路径。",
    },
    question: {
      en: "Does this raise the platform page limit?",
      zh: "它会提高平台的页面栈上限吗？",
    },
    answer: {
      en: "The native limit stays in place. Test a long sequence of navigations followed by repeated back operations to verify your fallback policy.",
      zh: "平台原生限制仍然存在。可以连续跳转多次后反复返回，验证应用的回退策略。",
    },
  },
]
