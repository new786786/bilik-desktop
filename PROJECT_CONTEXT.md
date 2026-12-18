# BilikFM 桌面客户端 — 项目上下文 / 交接文档

> 维吾尔语「有声书 / 影视 / 课程」多端桌面应用。本文件记录到目前为止的完整技术上下文，供后续继续开发或换会话交接使用。
> 最近更新：PChat「4.8」会话二次 `npm run build` 复验——仍 **通过**（exit 0，~8s；typecheck node+web OK，284 模块 client 1.17s）；与首次结果一致，无 TS 错误。未改源码。
> 上一条：PChat 会话「4.8」连通性验证——在 `F:\bilik_new_system\electron` 执行 `npm run build`（含 `typecheck:node` + `typecheck:web` + electron-vite 三进程打包）**通过**（exit 0，~23s）；284 模块 client 打包 OK，无 TS 错误；仅 npm 镜像相关 warn，不影响构建。本次未改源码。
> 上一条：搭建**小程序 HTTPS 抓包工具链（mitmproxy）**。系统自带 mitmproxy 8 与 cryptography 47 冲突跑不起来，故改用独立 **Python 3.11 venv**（`C:\Users\Administrator\.mitm\venv`）装 **mitmproxy 11.0.2**（未动系统 Python/cryptography）。CA 已在 Windows 用户根存储受信任，系统代理 `127.0.0.1:8080` + Web UI `http://127.0.0.1:8081/`（mitmweb）；写了 `capture_addon.py`（请求/响应落 `flows.jsonl`）；做了一键脚本 `桌面\小程序抓包-启动.bat / -停止.bat`（备份 `.mitm\start_capture.bat / stop_capture.bat`）。自测 HTTPS 经代理返回 200、解密链路通；已实抓 103 条，确认 `mini.bilik.net.cn` 即 **BilikFM 小程序后端 API**。详见新增「§11 小程序抓包工具链」。另应用户要求在 `H:\zhuabao` 建好**自包含可运行副本**（独立 venv + 启动/停止脚本 + README + flows.jsonl，见 §11.7）。本次为独立抓包工具，**未改 electron 源码、未跑 build**。
> 上一条：整个 monorepo（`F:\bilik_new_system`）初始化为 Git 仓库并完成首次提交、推送到 Gitee。origin = `https://gitee.com/xjsdn/bilik_new626.git`，分支 `master`，commit `2349e49`「Initial commit: bilik_new_system monorepo」，共 852 个文件已跟踪。新增根级 `.gitignore`，排除：node_modules / vendor / runtime / 构建产物（out·dist·Android build）/ `.env` 机密（保留 `.example.env`）/ 超大 DB 导出（`old_dadabase_fenxi/*.sql`·`*.zip`，约 2.4GB）/ 已独立成仓的 uniapp（`uniapp/Bilik_uniapp` → Gitee `bilik2026_06_01`，避免 gitlink）。本次仅 Git 基建、未改 electron 源码，故未跑 build。`electron/build/` 图标资源（icon.png/icon.ico）按预期保留入库。另在仓库根目录新增 `auto-commit.bat`（双击运行：`git add -A` → commit〔可输入说明，回车默认用时间戳〕→ `git push origin master`，内置 git 环境/仓库检测、空改动处理、推送失败提示；ASCII + CRLF 编码确保 cmd 兼容，`chcp 65001` 支持中文提交说明）。
> 上一条：个人资料/设置页 Settings.vue（node 1:30232 / UI - 15）移动端 390px 单独页面 1:1 还原完成（RTL、资料卡+外观三态+安全绑定+通用设置 Toggle+帮助列表+退出登录），路由 `/settings` 与 `/profile` 同组件，资源 `figma/profile/`（15 张）。**注：用户指定 node 141:1513 在 Figma 无效，改按 UI-15 实现。**
> 上一条：收藏页 SavedItems.vue（node 1:37084 / UI - 130）移动端 390px 单独页面 1:1 还原完成（RTL、三 Tab 切换、3×2 书格+进度条+勾选态、底部全选/删除栏），加 `/saved-items` 路由，资源 `figma/saved-items/`（10 张）。
> 上一条：代理中心页 AgentCenter.vue（node 1:36447 / UI - 133）移动端 390px 单独页面 1:1 还原完成（RTL 维语、虚拟卡/APPID 列表/推广区/底部 CTA），加 `/agent-center` 路由，资源独立目录 `figma/agent-center/`（25 张）。
> 上一条：全局无网络守卫——`App.vue` 检测在线状态（`navigator.onLine` + window online/offline 事件），离线时全屏覆盖 `OfflineNotice.vue`（RTL 维语「无网络」提示 + 「重试」按钮，内联 wifi-off/refresh SVG），重试做主动连通性探测，恢复在线后正常进入页面。
> 上一条：课程页 Lessons.vue（node 154:1983）1:1 还原完成（7 分区：新课程/分类胶囊/推荐精选/设计课程/贡献者+语言课程/周榜/小说 + 结束标记），加 `/lessons` 路由，顶栏 دەرىسلىكلەر 从占位 span 改回可点 RouterLink（修复“单击无反应”）。
> 再上一条：全局自适应——设计稿固定 1920 宽，按窗口可用宽度等比缩放（CSS `zoom`，fit-to-width），适配各种屏幕/窗口尺寸；`App.vue` 用 `.app-viewport(滚动)`+`.app-canvas(width:1920; zoom:var(--app-zoom))` 包裹 `<RouterView/>`，`ResizeObserver` 按窗口宽度算 `--app-zoom`。
> 再上一条：应用图标已接入（Figma node 1:29094 BILIK FM 徽标 → `resources/icon.png`+`build/icon.ico`，主进程 BrowserWindow 设 `icon`）。
> 再上一条：有声读物播放页（node 154:1584）1:1 还原 + 完整播放器功能（原生 audio）。

---

## 1. 项目概况

- **定位**：跨平台（Win / Mac / Linux）桌面客户端，强调“易维护”。
- **根目录**：`F:\bilik_new_system\electron`
- **设计来源（Figma）**：文件 `HNTkpTrtxmHyAuU03xfAko`（BilikFM_complete）
  - 首页（UI - 01）：node `154:9` —— 已完成
  - 搜索页（UI - 11）：node `154:523` —— 已完成（顶栏放大镜进入）
  - 分类页（UI - 10）：node `154:1115` —— 已完成（首页/搜索页分类胶囊进入）
  - 作者页（UI - 13）：node `154:1348` —— 已完成（首页 مەشھۇرلار 区块 ھەممىسى 进入）
  - 作者详情页（UI - 14）：node `154:1520` —— 已完成（作者页某作者卡片进入 `/author/:id`）
  - 播放页（UI - 18）：node `154:1584` —— 已完成（有声读物播放器，作者详情/相关推荐卡片进入 `/player/:id`）
  - 课程页（UI - 7）：node `154:1983` —— 已完成（顶栏 دەرىسلىكلەر 进入 `/lessons`）
  - 电影页（UI - 8）：node `154:2542` —— 已完成
  - 代理中心页（UI - 133）：node `1:36447` —— 已完成（移动端 390px 单独页面，非 1920 桌面稿）
  - 收藏页（UI - 130）：node `1:37084` —— 已完成（移动端 390px 单独页面，选择模式 UI）
  - 个人资料/设置页（UI - 15）：node `1:30232` —— 已完成（移动端 390px 单独页面；用户曾指定 `141:1513` 无效）
- **统一要求**：严格对标设计稿色值 / 间距；维吾尔语 **RTL 右对齐**；按节点 1:1 还原。

---

## 2. 技术栈

| 方向 | 选型 |
| --- | --- |
| 桌面框架 | Electron + `electron-vite` |
| 前端框架 | Vue 3（`<script setup>` Composition API） |
| 路由 | Vue Router 4，**hash 模式**（`createWebHashHistory`，Electron `file://` 下必须） |
| 状态 | Pinia |
| 语言/构建 | TypeScript + Vite 7（`vue-tsc` 类型检查） |
| 打包 | electron-builder |
| 媒体播放 | 播放页用**原生 `<audio>`**自封装（播/停/进度/倍速/音量/上下章，最简可靠、零依赖）。`video.js`/`howler` 仍在依赖里但播放页已不再用（保留以备视频/更复杂场景） |

---

## 3. 目录结构（renderer 关键部分）

```
resources/
  icon.png                 运行期窗口/任务栏图标（512，被主进程 ?asset 引用）
build/                     electron-builder 打包图标目录（electron-builder.yml: buildResources: build）
  icon.ico                 Windows exe/安装器图标（多尺寸 16/24/32/48/64/128/256）
  icon.png                 Linux/通用打包图标（1024）；mac 打包时由它生成 icns
src/
  main/index.ts            主进程（BrowserWindow 设 icon ← '../../resources/icon.png?asset'）
  preload/index.ts         预加载
  renderer/
    index.html
    src/
      main.ts              入口：createApp + Pinia + router + 导入 main.css（挂载前预设 --app-zoom 防首帧闪）
      App.vue              全局自适应壳：.app-viewport(滚动) + .app-canvas(width:1920; zoom:var(--app-zoom)) 包裹 <RouterView/>；ResizeObserver 按窗口宽度算缩放。另：全局网络守卫——isOnline(navigator.onLine)+online/offline 事件，离线时渲染 <OfflineNotice>(作为 .app-viewport 兄弟、不受 zoom 影响)；retry() 走 checkOnline() 主动探测
      router/index.ts      路由表（hash 模式）
      assets/
        main.css           @font-face UKIJ Tor + 全局浅色 body 背景 + 自适应缩放样式(.app-viewport/.app-canvas + 自定义滚动条)
        fm.css             共享页面外壳/布局工具类（.ui01/.fm-*）—— 目前未被导入，留给首页/课程页重构
        fonts/UKIJTor.ttf
        figma/             首页资源（根目录） + imgStar.svg + imgPlayCircle.svg
        figma/lessons/     课程页资源（封面/分类图标等）；另含 ic_computer.png、ic_all.png（两枚多矢量合成分类图标，从 Figma node 154:2123/154:2198 导出为扁平 PNG，避免 SVG 蒙版缺层）
        figma/movies/      电影页 37 张图
        figma/agent-center/ 代理中心页 25 张图/图标（avatar、虚拟卡、快捷操作、推广区、结束标记等；与首页/课程页资源隔离）
        figma/saved-items/  收藏页 10 张（cover.jpg、ic_check、progress_1..5、ic_close/ic_filter/ic_chevron_back）
        figma/profile/      个人资料/设置页 15 张（avatar.jpg、ic_moon/ic_sun/ic_zap、divider、logo_wechat/logo_apple、ic_unbind、ic_chevron/ic_chevron_back、ic_smartphone、stat_divider、ic_copy、ic_logout、ic_search）
        figma/category/    分类页占位 SVG：ph_icon（占位人像）、ph_logo（灰 BILIK FM 标）
        figma/author/      作者页 4 张封面 author1..4.png（与首页 img64011~14 同名异图，单独隔离）；author3.png 复用作播放页/详情页大封面
        audio/             sample.mp3（示例音频，播放页各章节统一用它演示完整播放功能）
      utils/figma.ts       makeFig()：把 import.meta.glob 结果按“文件名(去扩展名)”解析出 url
      components/
        TopBar.vue
        OfflineNotice.vue     全局无网络提示（position:fixed 全屏覆盖，z-index:9999；RTL 维语标题/说明 + 重试按钮；wifi-off/refresh 内联 SVG；props: checking，emit: retry）
        DiscoverContent.vue   首页 + 搜索页共用的内容主体（6 分区 + 结束标记，含自带数据/样式）
        SectionHeader.vue
        BookCard.vue          (为课程页抽取，尚未被首页/搜索页改用)
        CategoryChips.vue     (同上)
        RecommendedRow.vue    (同上)
        ContribPanel.vue      (同上)
        MovieCard.vue         (电影页用)
      views/
        Bookshelf.vue      首页（node 154:9）已完成 = TopBar + DiscoverContent
        Search.vue         搜索页（node 154:523）已完成 = 灰底头部 + TopBar + Hero(Logo/搜索框/热门词) + DiscoverContent
        Category.vue       分类页（node 154:1115）已完成 = 自带顶栏(会员/باشبەت/搜索) + 左 5×3 书格(第三行占位卡) + 右分类侧栏
        Author.vue         作者页（node 154:1348）已完成 = 自带顶栏(会员/باشبەت/搜索) + 5×2 卡片网格(1 占位+4 封面 / 5 占位) + 结束标记
        AuthorDetail.vue   作者详情页（node 154:1520）已完成 = 白色头部(顶栏 ئاپتور ھەققىدە + 右画像 250×315 + 左姓名/简介) + 灰底 5 列作品网格(卡片→/player/:id) + 结束标记
        Movies.vue         电影页（node 154:2542）已完成
        Lessons.vue        课程页（node 154:1983）已完成 = .ui07 壳(同 .ui01) + TopBar(active='lessons') + 7 分区(新课程 book-row / 分类胶囊 2×6 / 推荐精选 rec-row / 设计课程 design-row 宽卡 / 贡献者(5 项)+语言课程网格 people / 周榜 week-row / 小说 book-row) + 结束标记；复用 DiscoverContent 样式体系，新增 design-card / lang-card 两类卡
        Player.vue         播放页（node 154:1584）已完成 = 顶栏 + 大封面 + 标题/简介 + 大进度条(可拖) + 左侧播放控制 + 章节列表 + 作者/进度卡 + 相关推荐；原生 audio 完整功能
        AgentCenter.vue    代理中心页（node 1:36447）已完成 = 390px 移动端单独页面（`.ui133-wrap` 居中），RTL；状态栏+顶栏返回+余额卡+虚拟卡+三快捷操作+5 条 APPID+联系入口+600px 推广区+结束标记+固定底部 CTA
        SavedItems.vue     收藏页（node 1:37084）已完成 = 390px 移动端单独页面（`.ui130-wrap` 居中），RTL；状态栏+顶栏(返回/筛选)+三 Tab(فىلىم/سىنچە/كىتاب)+3×2 书格(131h 封面+勾选+进度条)+底部 X/全选/删除栏
        Settings.vue       个人资料/设置页（node 1:30232）已完成 = 390px 移动端单独页面（`.ui15-wrap` 居中），RTL；状态栏+顶栏(返回/搜索/تەڭشەكلەر)+资料卡(头像/Artizim studio/手机/UID)+四分区(كۆرۈنۈش三态/بىخەتەرلىك/ئادەتتىكى تەڭشەك/ياردەم ۋە ئۇچۇر)+固定退出按钮+Design BY 脚注
        BookDetail.vue     脚手架占位
```

---

## 4. 路由表（`router/index.ts`，hash 模式）

| path | name | 组件 | 状态 |
| --- | --- | --- | --- |
| `/` | bookshelf | Bookshelf.vue | 完成（顶栏 active='books'） |
| `/movies` | movies | Movies.vue | 完成（顶栏 active='movies'） |
| `/search` | search | Search.vue | 完成（顶栏放大镜 pill → `/search`） |
| `/category` | category | Category.vue | 完成（DiscoverContent 分类胶囊 → `/category`；页内 باشبەت→`/`、搜索框→`/search`） |
| `/author` | author | Author.vue | 完成（DiscoverContent مەشھۇرلار 区块 ھەممىسى → `/author`；页内 باشبەت→`/`、搜索框→`/search`） |
| `/author/:id` | author-detail | AuthorDetail.vue | 完成（作者页真实作者卡片 → `/author/:id`；页内 باشبەت→`/`） |
| `/lessons` | lessons | Lessons.vue | 完成（顶栏 دەرىسلىكلەر → `/lessons`，active='lessons'） |
| `/book/:id` | book-detail | BookDetail.vue | 脚手架 |
| `/player/:id` | player | Player.vue | 完成（有声读物播放器；作者详情作品卡 + 播放页相关推荐 → `/player/:id`；页内 باشبەت→`/`、作者卡→`/author/3`） |
| `/settings` | settings | Settings.vue | 完成（移动端 390px 个人资料/设置；返回→`/`；外观/绑定/退出等为静态占位） |
| `/profile` | profile | Settings.vue | 完成（与 `/settings` 同组件，别名路由） |
| `/agent-center` | agent-center | AgentCenter.vue | 完成（移动端 390px 代理中心；返回按钮→`/`；快捷操作/APPID/联系/CTA 为静态展示） |
| `/saved-items` | saved-items | SavedItems.vue | 完成（移动端 390px 收藏/选择模式；返回→`/`；Tab 可切换高亮；第 2 行 2 格 visibility:hidden 占位；底部操作静态） |

---

## 5. 共享组件 props 速查

- **TopBar.vue**：`active: 'movies' | 'lessons' | 'books'`、`theme?: 'light' | 'dark'`（默认 light）。
  导航：كىنولار → RouterLink `/movies`；دەرىسلىكلەر → RouterLink `/lessons`；كىتابلار → RouterLink `/`。
  左侧放大镜 pill（`imgGroup1000003464.svg`）→ RouterLink `/search`；另两枚 pill 仍为按钮占位。
  暗色主题仅把导航文字改白；logo / 各 pill 静态导入自 `assets/figma/` 根目录。
- **DiscoverContent.vue**：无 props。首页与搜索页共用的内容主体（يېڭى ۋە ئالقىشلىق / 分类胶囊 / تەۋسىيەلىك تاللانمىلار / مەشھۇرلار+تۆھپىكارلار / ھەپتىلىك ئاۋاتلار / رومانلار + 结束标记）。自带 `fig()`（glob `../assets/figma/*`）与全部数据/样式，外层套 `.ui01` 即可。分类胶囊为 RouterLink → `/category`；مەشھۇرلار 区块的 ھەممىسى 为 RouterLink → `/author`。
- **Category.vue**：无 props。右侧分类侧栏点击切换高亮（本地 `activeCat`，默认 بارلىق تۈرلەر），第三行为占位卡（无真实数据）。
- **Author.vue**：无 props。顶栏与 Category 同款（会员/باشبەت→`/`/搜索框→`/search`）；用 `makeFig` 双 glob（根 `figma/*` 取头像/箭头/搜索/结束图标 + `figma/author/*` 取 author1..4 封面），占位卡复用 `figma/category/ph_icon|ph_logo.svg`。第一行 1 占位卡(دوستلىشىش)+4 真实封面，第二行 5 占位卡，标题统一 ئاپتور پالانى / 副标 تۈرلىرى。真实作者卡为 RouterLink → `/author/:id`（id 1..4），占位卡不可点。
- **AuthorDetail.vue**：`props: id`（占位，详情页只有一套设计稿，统一展示该内容）。画像静态导入 `figma/author/author3.png`（The Prince=ماكىياۋېللى），作品封面 + 头像/箭头/结束图标用 `makeFig` 取根 `figma/*`（img64011~64015 复用首页财经书封面）。头部白底 h550，简介 `max-height:183px` 截断 + `text-align:justify` + 段首缩进 30px。作品卡为 RouterLink → `/player/:id`。
- **Player.vue**：`props: id`（占位）。**整页绝对定位 1:1**（容器 1920×2780，渐变 white→#f5f7fa@40%）。播放器为原生 `<audio>` 自封装，状态：isPlaying/currentTime/duration/rate/volume/saved/current(章节下标)；功能：togglePlay、playChapter(i)、prev/nextChapter、cycleRate(0.75/1/1.25/1.5/2)、可拖动进度条(pointer 事件)、skip(±10s)、setVolume、onEnded 自动续播、收藏；键盘：空格播放/暂停、←→快进退 10s、↑↓音量。大封面/相关封面复用已有资源；播放/暂停/上一首/下一首/对勾/星等图标用**内联 SVG**（需播放态切换，且为通用图标）。相关推荐卡 → `/player/:id`，作者卡 → `/author/3`。
- **SectionHeader.vue**：`title`、`size?`（默认 50）、`dark?`（暗色时标题白 + chevron 用 CSS filter 提亮）。
- **OfflineNotice.vue**：`props: checking?`（探测中禁用按钮 + 图标旋转），`emit: retry`。全屏 `position:fixed; inset:0; z-index:9999`，渐变底同全站；维语 RTL：标题 ئىنتېرنېت ئۇلىنىشى يوق / 说明 تور ئۇلىنىشىڭىزنى تەكشۈرۈپ، قايتا سىناڭ / 按钮 قايتا سىناش（探测中 تەكشۈرۈۋاتىدۇ…）；图标用内联 SVG（wifi-off + refresh-cw，Feather 风格）。由 `App.vue` 在 `!isOnline` 时挂载，作为 `.app-viewport` 的兄弟节点，**不在 `.app-canvas` 内**，故不受全局 `zoom` 缩放、按真实像素铺满窗口。
- **Lessons.vue**：无 props。双 `makeFig`：`figL`(glob `figma/lessons/*`，取封面/分类图标/贡献者头像) + `figR`(glob `figma/*` 根目录，取 chevron/播放收听/箭头/结束等通用图标)——两套分开避免 makeFig 按“去扩展名基础名”解析时 lessons 与首页同名图(如 img64011.png vs .jpg、imgGroup.svg)互相覆盖。分类胶囊为纯展示 div（设计稿未指明分类目的地，按默认不导航处理）；ھەممىسى 看全部均为纯展示（无目的地）。设计课程宽卡 `aspect 441.25/220 圆角28`；语言课程卡 `aspect 285/330 圆角30 标题25px`；区块标题字号：新课程/语言/周榜/小说=50，推荐精选/设计课程=40；贡献者面板复用首页橙色渐变样式(5 项，第 5 项头像复用 655)。
- **MovieCard.vue**：`cover`、`title`、`sub?`、`score?`（传 null 隐藏评分徽章）、`coverAspect?`（默认 `348 / 495`）、`rank?`、`progress?`(0–100)、`episodes?`+`time?`（剧集行）、`gap?`。
- **BookCard.vue**：`cover`、`title`、`sub?`、`gap?`、`rank?`、`titleSize?`、`coverAspect?`、`coverHeight?`、`coverRadius?`。
- **AgentCenter.vue**：无 props。移动端 390px 单独页面（`.ui133-wrap{width:390;margin:auto}` 在 1920 画布内居中显示为手机框）。双 `makeFig`：`fig`(glob `figma/agent-center/*`) + `figR`(glob `figma/*` 根目录取 chevron)。结构：状态栏(54px CSS 模拟) → 顶栏(返回 RouterLink `/` + 标题 ۋاكالەتچىلىك مەركىزى) → 主体 gap 15：白卡 rounded 48(资料+¥25.00+虚拟卡 180h 橙红 blur) → 三快捷操作(نەقلەشتۈرگىنىم/تەشۋىقات/خېرىدارلىرىم) → APPID 白卡 rounded 26(5 条) → 联系白卡(2 行+chevron) → 推广白卡 h600 rounded 41 → 结束标记 → 固定底部 CTA(پۇل نەقلەشتۈرىمەن) + Home Indicator。色值：底 `#f5f7fa`、强调 `#f47e1f`、虚拟卡 blur `#ff3039`/`#fd7f00`、CTA `rgba(0,0,0,0.9)`。快捷操作/APPID 点击/CTA 均为 button 占位无业务逻辑。
- **SavedItems.vue**：无 props。移动端 390px 单独页面（`.ui130-wrap` 同 agent-center 居中策略）。`makeFig`(glob `figma/saved-items/*`)。结构：状态栏 → 顶栏(返回 `/` + 标题 ساقلىۋالغانلىرىم + 筛选按钮) → Tab 条 h51 rounded 20(`rgba(255,255,255,0.1)` 底，激活 `#f47e1f`+inset shadow+白字 15px) → 3 列网格 gap 10：封面 131h rounded 15 + 可选勾选 ic_check 16px + 标题 14/副标 12 `#bdbdbd` + 进度条 2h SVG；第 2 行前两格 `visibility:hidden` 占位（对齐 Figma opacity-0）；底部 fixed bar：X 关闭 51px + pill(ھەممىنى تاللايمەن `#1d1d1d` / ئۆچۈرىمەن `#ff2d55`)。Tab 切换仅本地高亮，筛选/全选/删除为静态 button。

---

## 6. 资源 / 图片策略（重要）

- Figma `get_design_context` 导出的资源常量名（如 `img64011`）**跨节点会冲突**：同名在不同页指向不同图片。
- 对策：**每个页面把资源下载到独立子目录**（`figma/`、`figma/lessons/`、`figma/movies/`），数据里只写“基础名”，由 `makeFig()` 按基础名解析，**扩展名在下载时按 HTTP `Content-Type` 自动判定**（png/jpg/svg…）。
- 电影页 `figma/movies/` 37 张：`hero_bg`、`hero_1..5`、`cont_1..5`、`tv_1..5`、`actor_1..6`、`week_1..5`、`fan_1..5`、`doc_1..3`、`coll_a`、`coll_b`。
- 代理中心页 `figma/agent-center/` 25 张：`avatar.jpg`、`imgSparkles.png`、`card_wave.svg`、`card_logo.svg`、`card_head.svg`、`ic_smartphone.svg`、`ic_copy.svg`、`ic_chip.svg`、`ic_file.svg`、`ic_aperture.svg`、`ic_users.svg`、`divider.svg`、`stat_divider.svg`、`card_divider.svg`、`ic_chevron_back.svg`、`ic_arrow_left.svg`、`promo_book1.png`、`promo_qr.svg`、`promo_head.png`、`promo_book2.png`、`promo_tape.png`、`promo_logo.svg`、`promo_mascot.svg`、`promo_qr_photo.png`、`end_marker.svg`。
- 收藏页 `figma/saved-items/` 10 张：`cover.jpg`（سودا تەپەككۇرى封面）、`ic_check.svg`、`progress_1..5.svg`（5 档进度）、`ic_close.svg`、`ic_filter.svg`、`ic_chevron_back.svg`。
- 共享小图标放 `figma/` 根目录：`imgStar.svg`（评分星）、`imgPlayCircle.svg`（播放）；chevron / 结束图标复用首页的 `imgIconOutlinedDirectionsChevronLeft.svg` / `imgGroup10.svg`（暗色页用 CSS filter 提亮）。
- 字体：仅 `UKIJ Tor`（@font-face）。Montserrat / SF Pro / DIN / HarmonyOS 等**未安装，走系统回退**。

---

## 7. 电影页 1:1 关键数值（node 154:2542，暗色）

- 页面底色 `#0a0a0a`（设计稿无变量，自定，比卡片更暗）；卡片面 `#1a1a1a` / 边框 `#262626`；演员圆底 `#151515` / 边框 `3.525px #2c2c2c`；合集徽章底 `#5d5d5d` / 文字 `#a3a3a3`。
- 结构：Hero（1079 高大图 + 顶部渐变 + 顶栏 + 5 预览海报 + 详情标题/类型/播放按钮，底部渐变 transparent→#000 57.8%，padding 64/75/64/15）→ 7 分区 → 结束标记。
- 7 分区：داۋاملاشتۇرۇڭ(继续看·进度条) / تېلۋىزىيە تىياتىرلىرى(电视剧·集数+时长) / رولچىلار(演员·圆头像) / ھەپتىلىك ئاۋاتلار(周榜·大排名数字) / فانتازىيەلىك كىنولار(科幻) / ھۆججەتلىك فىلىملەر(纪录片·宽卡 597/302) / توپلام فىلىملەر(合集·双图+渐隐+توپلام徽章)。
- 评分徽章：星 + `#f47e1f`（Montserrat 600）。标准卡 24px/星 32；hero 预览 12px/星 16。
- 卡片：海报圆角 40，标题 30 白，副标题 23 `#bdbdbd`；进度条 h8，轨道 `rgba(255,255,255,0.18)`，填充 `#f47e1f`。
- 间距：标准/纪录片行 gap 25，合集行 gap 19，演员行 gap 29.6；分区内 gap 30；分区间 gap 40；主体左右 padding 40。
- 布局壳：`.ui08`（全宽 `#0a0a0a`）+ `.ui08__inner`（1920 居中）。

---

## 8. 自行决定的点（如需可调）

1. 页面底色用 `#0a0a0a`（设计稿未给变量）——要纯黑可改 `#000`。
2. 播放按钮设计稿为透明底，已加 `rgba(0,0,0,0.4)` + `1px` 描边，使其在大图上可见。
3. 缺失字体走系统回退。
4. 海报/剧照为设计稿里的占位真实电影海报；已按分区下载真实图，重复网格按文档顺序映射（并非逐卡像素一致，但视觉一致）。
5. 分类页：所有分类胶囊统一跳 `/category`（不传具体分类），侧栏默认高亮 بارلىق تۈرلەر（与设计稿一致），点击侧栏仅切换高亮、暂无真实筛选/数据；第三行为设计稿里的占位卡。
6. 作者页：入口选首页「مەشھۇرلار（名人）」区块的 ھەممىسى（看全部）→ `/author`（设计未指明入口，按语义就近选名人区块）；搜索框 ئاپتورلارنى ئىزدەڭ... 复用通用 `/search`（暂无独立作者搜索）；占位卡为静态展示，与设计稿一致。
7. 作者详情页：作者页 4 张真实作者卡片均链到 `/author/:id`（id 1..4），但**详情页只有一套设计稿（ماكىياۋېللى）**，所以点任意作者都展示同一内容；画像与作品封面复用已有资源（The Prince=author3.png，作品=首页 img64011~64015）；简介按设计稿截断 183px。后续接真实数据时按 id 取作者即可。
8. 播放页：设计稿是静态稿，本页**做成真能播的播放器**——大进度条/时间/倍速/上下章/播放暂停全部接原生 audio；为可演示真实播放，下载了一段示例音频 `assets/audio/sample.mp3`（~15s），所有章节统一用它（无真实分章音频）。因此大进度条时间显示真实音频时长（非设计稿 24:10/1:08:52），章节列表里 12:34 等仍为设计稿静态标签；章节胶囊显示「当前章/共 8」（功能化，初始 3/8，与设计稿静态 6/8 略异）；进度卡 %35、3/6 等为静态。设计稿无音量控件，音量改用 ↑↓ 键，避免破坏 1:1 视觉。播放/暂停等图标用内联 SVG（需播放态切换）。旧的 `stores/player.ts`、`composables/usePlayer.ts`、`video.js` 现已不被播放页使用（保留未删，备视频场景）。
9. 应用图标：源自 Figma node `1:29094`（BILIK FM 3D 徽标，2048×2048 透明 PNG）。用 PowerShell + System.Drawing 高质量缩放生成 `resources/icon.png`(512，运行期)、`build/icon.png`(1024，打包) 和手写多尺寸 `build/icon.ico`(PNG 内嵌 16/24/32/48/64/128/256，含 256 满足 electron-builder 要求)。主进程改为始终设置 `icon`（模板默认仅 Linux 设，这里为让 Windows dev 也能看到自定义图标，去掉了平台判断）。`exe`/安装器图标走 `build/icon.ico`；运行期窗口图标 `?asset` 解析到 `resources/icon.png`（打包后 `resources/` 未被 electron-builder.yml 排除，故仍可用）。生成脚本为一次性临时脚本，已删除（如需重生成需重新从 Figma 拉母图）。
11. 全局无网络守卫：设计稿无此页，自行设计了一套与全站一致（UKIJ Tor / 橙色强调 / RTL）的无网络提示页 `OfflineNotice.vue`。检测策略：以 `navigator.onLine` 为基准信号（拔网线/断 WiFi 时 Chromium 立即置 false，正好覆盖“电脑没有网络”场景），叠加 window `online`/`offline` 事件实时切换；点「重试」走 `checkOnline()`——离线直接 false，在线时 `Promise.any` race 三个端点(百度 favicon + gstatic/cloudflare generate_204，5s 超时、`mode:'no-cors'`)确认真实联网，探测被墙/不确定时**回退信任 `navigator.onLine`** 避免误报离线。恢复在线后覆盖层 `v-if` 消失、底层页面（一直挂载着）即“正常进入”，未做整页 reload（更顺滑、hash 路由位置不丢）。覆盖层是 `.app-viewport` 兄弟、在 `.app-canvas`(zoom) 之外，故 `position:fixed` 相对窗口、不被缩放。文案为维语（与全站语言一致）。
12. 全局自适应（重要）：所有页面都是按 **1920 设计宽**做的 1:1 像素稿（固定 px / 绝对定位），窗口默认仅 1100 宽。为“适配各种屏幕”，采用 **fit-to-width 整体等比缩放**而非逐页重排（重排会破坏 1:1）。实现：`App.vue` 包一层 `.app-viewport`(100%×100%，`overflow-y:scroll` 始终预留滚动条避免宽度抖动) + `.app-canvas`(`width:1920; zoom:var(--app-zoom)`)，`ResizeObserver`/resize 把 `--app-zoom = 可用宽度/1920` 写到 `:root`；`main.ts` 挂载前预设一次防首帧闪。选 CSS `zoom`（Electron/Chromium 支持、会真正重排、不需逐页 JS 测高）而非 `transform:scale`（会留布局空位）。用 `.app-viewport.clientWidth`（已扣掉滚动条宽）算缩放，故无横向滚动、不裁切（对 RTL 右侧内容安全）。已确认全项目无 `position:fixed/sticky`，`zoom` 不会破坏定位；页面里的 `min-height:100vh` 在缩放后若短于窗口，露出的底部是与 body 同色的 `#f5f7fa`。窗口越大 UI 越大（不封顶，铺满宽度）；最小 900 宽时约 0.47 倍。**例外**：代理中心页（UI - 133）为 Figma 移动端 390px 稿，页面内 `.ui133-wrap{width:390;margin:auto}` 在 1920 画布内居中，仍受全局 zoom 缩放（呈现为居中手机框，非全宽桌面布局）。
13. 代理中心页（UI - 133）：设计稿为 iPhone 390px 移动端（含 Status Bar / Home Indicator），与桌面 1920 稿不同故单独路由 `/agent-center`。Status Bar / Home Indicator 用 CSS 模拟（非真实 iOS 组件）；虚拟卡橙红 blur 用 CSS `filter:blur(100px)` 还原 Figma 光晕；推广区 600px 高内元素按 Figma 绝对定位；快捷操作、APPID 行、底部 CTA 均为静态 button 占位（设计稿未指明跳转/业务）。返回按钮链到 `/`（首页）。DIN Alternate / HarmonyOS / SF Pro 未安装，走系统回退。
14. 收藏页（UI - 130）：同为 390px 移动端单独页 `/saved-items`，选择模式 UI（勾选徽章+底部全选/删除）。Tab 三选项 فىلىم/سىنچە/كىتاب 默认 كىتاب 激活；网格 3 列，第 2 行前两格 Figma 为 opacity-0，实现为 `visibility:hidden` 保留布局；5 种进度条 SVG 对应不同填充比例。删除按钮色 `#ff2d55`（Figma Colors/Pink）。筛选/关闭/全选/删除均为静态占位。
15. 个人资料/设置页（UI - 15）：390px 移动端单独页，路由 `/settings` 与 `/profile` 共用 `Settings.vue`（`.ui15-wrap` 居中）。用户指定 Figma node `141:1513` 经 MCP 校验无效，改按 `1:30232`（Mobile UI - 15）实现。结构：顶栏 تەڭشەكلەر + 搜索/返回；资料卡（65px 圆角头像、DIN Alternate 26px 昵称、HarmonyOS 14px 手机/UID+复制）；كۆرۈنۈش 三态 segmented（قاراڭغۇ/كۈندۈز/سېستىما，默认 سېستىما 橙色 `#f47e1f`）；بىخەتەرلىك 白卡（手机/微信 `#22d028`/Apple 黑/解绑 `#ff1d29`/密码/注销）；ئادەتتىكى تەڭشەك（屏幕/语言/通知 Toggle 51×31）；ياردەم ۋە ئۇچۇر 6 行（含 Verison 1.2.2.2 设计稿拼写）；底部固定退出 `#ff4d4f` + Design BY @Artizim 2026。外观切换/通知 Toggle 本地 ref 可点，其余为静态 button。DIN Alternate / HarmonyOS / SF Pro 未安装，走系统回退。

---

## 9. 构建 / 运行

```bash
# 安装（若 Electron 二进制下载失败，用国内镜像）
#   .npmrc 已配 electron_mirror；或手动：
#   $env:ELECTRON_MIRROR="https://npmmirror.com/mirrors/electron/"; npm install
npm install

npm run dev      # electron-vite dev —— 已验证可启动，窗口正常打开
npm run build    # vue-tsc 类型检查 + vite 打包 —— 已通过
```

- 已验证：`npm run build` + `npm run typecheck` 通过、`npm run dev` 正常启动；导航生效：首页 كىنولار→电影页、放大镜→搜索页、分类胶囊→分类页、مەشھۇرلار ھەممىسى→作者页、作者卡片→作者详情页、作品卡→播放页、各页 باشبەت→首页。播放页换原生 audio 后，播放包从 ~1.6MB(video.js) 降到 ~30KB。图标接入后 `npm run build`（typecheck node+web + 三进程打包）仍通过，主进程产物正确解析 `../../resources/icon.png`，`build/icon.ico` 头部校验为 7 个合法尺寸条目（16~256）。自适应缩放接入后 `npm run typecheck`（node+web）通过、dev 已 HMR 生效（App.vue/main.css 热更新、main.ts 整页刷新），窗口内 UI 随窗口宽度等比缩放、无横向滚动。课程页接入后 `npm run build`（typecheck node+web + 三进程打包）通过——`Lessons.vue` 编译为 `Lessons-*.js`(~55.8KB)/`Lessons-*.css`(~9.4KB)，两枚合成图标 `ic_computer.png`/`ic_all.png` 已打进产物；45 个引用资源全部解析到位、无 lint 错误；dev 已 HMR 生效（router/index.ts 整页刷新 + TopBar.vue 热更新），顶栏 دەرىسلىكلەر 现可点进入课程页。全局无网络守卫接入后 `npm run build`（typecheck node+web + 三进程打包）通过（`Promise.any`/`AbortController` 类型检查 OK，说明 lib 目标支持 ES2021）、无 lint 错误；dev 已 HMR 生效（App.vue 热更新、含新组件 OfflineNotice）。**无网络页已 e2e 实测**（puppeteer-core 驱动系统 Chrome 连 dev `localhost:5173`，`setOfflineMode(true)` 触发真实 offline 事件 + `navigator.onLine=false`）：①断网→无网络页正确弹出（标题 ئىنتېرنېت ئۇلىنىشى يوق / 按钮 قايتا سىناش 均从 DOM 取到）；②断网下点重试→保持无网络页（正确）；③恢复联网→自动回到正常首页（顶栏可见）；④在 `/lessons` 同样弹出→证明全局生效。（测试为 $env:TEMP 下一次性脚本，未污染项目依赖。）代理中心页接入后 `npm run build`（typecheck node+web + 三进程打包）通过——`AgentCenter.vue` 编译为 `AgentCenter-*.js`(~50.6KB)/`AgentCenter-*.css`(~13.1KB)，25 个 agent-center 资源 + 1 个根 chevron 全部解析到位、无 lint 错误；路由 `#/agent-center` 可访问。收藏页接入后 `npm run build` 通过——`SavedItems.vue` 编译为 `SavedItems-*.js`(~13.7KB)/`SavedItems-*.css`(~6.3KB)，10 个 saved-items 资源全部解析到位；路由 `#/saved-items` 可访问。**个人资料/设置页接入后 `npm run build`（typecheck node+web + 三进程打包）通过**——`Settings.vue` 编译为 `Settings-*.js`(~35.7KB)/`Settings-*.css`(~9.2KB)，15 个 profile 资源全部解析到位；路由 `#/settings` 与 `#/profile` 可访问。

---

## 10. 待办 / 下一步

1. **待确认**：用户指定 Figma node `141:1513` 无效——若实际为其他页（如 `1:48958` 资料编辑表单），请提供带 `node-id` 的 Figma 链接后补做。
2. 可选（个人资料/设置页）：从顶栏会员/头像入口链到 `/settings` 或 `/profile`；外观三态接入全局主题；微信/Apple 绑定、密码修改、注销、退出登录接入真实 API；UID 复制接 clipboard。
3. 可选（收藏页）：从桌面端某入口链到 `/saved-items`；Tab 切换加载不同类型数据；全选/删除/筛选接入真实收藏 API；卡片点击跳转播放/详情。
4. 可选（代理中心页）：从首页/顶栏会员入口链到 `/agent-center`（设计稿未指明入口，目前仅路由直达）；快捷操作/APPID 复制/提现 CTA 接入真实业务；推广区 QR 扫码跳转。
5. 可选（课程页）：分类胶囊 / ھەممىسى 目前为纯展示无导航（设计稿未指明目的地）；若产品需要可接入分类筛选或独立课程列表路由。语言课程网格、周榜、小说封面按设计稿顺序映射（部分复用财经书封面）；接真实数据时按课程 id 替换。
6. 可选：把 `DiscoverContent.vue` 内联卡片再拆进 BookCard/CategoryChips/RecommendedRow/ContribPanel（目前为内联样式，已无重复，但粒度更细可进一步复用）。
7. 可选：搜索页搜索框接入真实搜索逻辑（目前为 1:1 还原的静态输入框，仅 placeholder）。
8. 可选：电影页细节微调（底色纯黑 / 播放按钮样式 / 评分占位数字）。
9. 可选：作者/作者详情接入真实数据——按 `/author/:id` 取对应作者（目前详情页只有一套设计稿、统一展示）、独立作者搜索。
10. 可选：播放页接入真实音频与分章数据——按 `/player/:id` 取书籍、每章独立音频源、断点续播持久化、收藏入库、播放速度/音量记忆；如需可把状态提到 `stores/player.ts` 做全局迷你播放条。
11. 可选：接入真实数据 + 其余卡片点击跳转（详情页等）。
12. 可选（图标）：要打包 mac 时，确认 electron-builder 由 `build/icon.png` 生成 icns（或手动补 `build/icon.icns`）；如需把图标也用作 App 内 logo，可另存一份到 `renderer/src/assets/`。
13. 抓包：用完**务必双击「小程序抓包-停止.bat」关代理还原**（否则全机上网走代理）；下次抓包双击「小程序抓包-启动.bat」即可（UI `http://127.0.0.1:8081/`）。
14. 可选（数据对接）：用 `C:\Users\Administrator\.mitm\flows.jsonl` 解析 `mini.bilik.net.cn` 的接口（URL / 参数 / 返回 JSON），整理成桌面端对接用的接口清单 / TS 类型定义。

---

## 11. 小程序抓包工具链（mitmproxy / 抓 BilikFM 小程序接口）

> 用途：抓取微信小程序的 HTTPS 业务接口（已确认 `mini.bilik.net.cn` 即 **BilikFM 小程序后端 API**），供桌面端数据对接 / 接口分析参考。**本工具链独立于 electron 源码**，全部落在 `C:\Users\Administrator\.mitm\` 与桌面。

### 11.1 环境（关键：为何不用系统 Python）
- 系统 Python `C:\Program Files\python`（3.8.6）里装的是 `mitmproxy 8.0.0`，但 `cryptography` 已被升到 `47.0.0`，二者不兼容（`pyOpenSSL 22.0.0` 引用了被移除的 `X509_V_FLAG_NOTIFY_POLICY`），`mitmdump` 直接崩溃。**未降级系统 cryptography（怕影响其它工具）**。
- 改隔离方案：用 `py -3.11`（`...\Programs\Python\Python311`）建独立 venv `C:\Users\Administrator\.mitm\venv`，装最新 **mitmproxy 11.0.2**（cryptography 44.0.3 / pyOpenSSL 24.3.0 / OpenSSL 3.4.1）。`mitmdump --version` 正常。
- CA 证书：`~/.mitmproxy/`（旧证书，mitmproxy 11 复用）已在 **Windows 当前用户根存储（CurrentUser\Root）受信任**（`certutil -store -user Root` 可见 `O=mitmproxy, CN=mitmproxy`）；自测 `curl --proxy 127.0.0.1:8080 https://www.example.com`（Schannel 走系统证书链）返回 200，确认 MITM 解密链路通。

### 11.2 运行参数
- 代理监听 `127.0.0.1:8080`；系统代理走 HKCU 注册表：`ProxyEnable=1` / `ProxyServer=127.0.0.1:8080` / `ProxyOverride=127.0.0.1;localhost;<local>`（让回环不走代理，UI 才能直连）。
- Web UI：`mitmweb`，`http://127.0.0.1:8081/`（本版本无需 token）。Filter 语法：`~d bilik`（域名）、`~m POST`、`~t json`、`~u /api/`、组合 `~d bilik & ~m POST`；点单条看右侧 Request/Response，右键可 Replay / 导出 cURL。
- 启动命令（venv 内）：`mitmweb --listen-host 127.0.0.1 --listen-port 8080 --web-host 127.0.0.1 --web-port 8081 -s ...\capture_addon.py -w ...\flows_web.mitm --set block_global=false`。

### 11.3 文件清单（均在 `C:\Users\Administrator\.mitm\`）
- `venv\`：Python 3.11 + mitmproxy 11 隔离环境。
- `capture_addon.py`：mitmproxy 插件，`response` 钩子把每条请求/响应（method/host/path/url/请求体/状态码/响应体，自动 gzip/br/zstd 解码、UTF-8、单条上限 2 万字符）以 JSONL 追加写到 `flows.jsonl`。
- `flows.jsonl`：可读抓包结果（可直接解析整理成接口清单）。
- `flows.mitm` / `flows_web.mitm`：mitmproxy 原始流量格式（可回放 / 二次分析）。
- `mitmweb.log`：mitmweb 启动日志（监听地址、连接记录）。
- `start_capture.bat` / `stop_capture.bat`：纯英文名一键脚本备份（内容同桌面中文名脚本）。

### 11.4 一键脚本（桌面，双击即用；UTF-8 无 BOM + `chcp 65001`，免管理员/HKCU）
- `桌面\小程序抓包-启动.bat`：① kill 占用 8080/8081 旧进程 → ② 开系统代理 → ③ 刷新 WinINET（venv python ctypes 调 `InternetSetOption` 39/37）→ ④ `start` 新窗口跑 mitmweb → ⑤ 开浏览器到 UI。**重复双击不冲突**（每次先清端口）。
- `桌面\小程序抓包-停止.bat`：关代理（ProxyEnable=0）+ 刷新 + kill 8080/8081 进程，**还原正常上网**。
- ⚠️ 关 mitmweb 窗口只停抓包、**代理仍开**；务必跑「停止.bat」还原。

### 11.5 已抓到的域名（103 条样本）
- 业务接口：`mini.bilik.net.cn`（**BilikFM 小程序后端**）、`meirisucai.com`（每日素材小程序）、`mcp.sukeyun.com`。
- 噪声（可忽略）：`report-online.sh.wxgateway.com`、`wxa.wxs.qq.com` / `wxsmw.wxs.qq.com`、`*.qpic.cn`（微信框架/图片 CDN）、`api2.cursor.sh`、`msftconnecttest.com`、`cn.bing.com` 等。
- 注：微信主链路是 mmtls（非标准 HTTPS），无法被 MITM 解密、会自动重连；代理开启期间微信聊天可能偶发网络波动，属正常。

### 11.6 已验证
- `mitmdump 11.0.2 --version` OK；venv `python 3.11.9`、OpenSSL 3.4.1。
- 代理自测 HTTPS 200（Schannel/系统证书链解密成功）。
- 实抓 103 条，含 `mini.bilik.net.cn` 5 条、`meirisucai.com` 2 条；`flows.jsonl` 实时写入正常；mitmweb UI `http://127.0.0.1:8081/` 可访问（200）。
- 一键 bat：路径/exe 均校验存在；编码 UTF-8 无 BOM + `chcp 65001`。

### 11.7 独立副本（`H:\zhuabao`，自带 venv，便携项目）
- 应用户要求在 `H:\zhuabao`（外置 TOSHIBA 盘，1.8TB 空闲）建了**自包含可运行副本**，不依赖 `C:\...\.mitm`：
  - `venv\`（独立 Python 3.11 + mitmproxy 11.0.2，~82MB）、`capture_addon.py`、`flows.jsonl`（含已抓 103+ 条）、`README.md`。
  - `小程序抓包-启动.bat` / `小程序抓包-停止.bat`：路径指向 `H:\zhuabao`，抓包结果写到 `H:\zhuabao\flows.jsonl`。
- 依赖：venv 仍依赖本机基础 Python 3.11 解释器（标准 venv 行为）；换机器需 `py -3.11 -m venv H:\zhuabao\venv` + `pip install -U mitmproxy` 重建（README 有命令）。
- `C:\...\.mitm` 与桌面脚本为原件、未删（本次是**拷贝非移动**）。验证：H: 内 `mitmdump 11.0.2 --version` OK、`mitmweb.exe` 存在。
