# Bilik 有声读物 (Electron + Vue 3)

跨平台（Windows / macOS / Linux）有声读物桌面客户端，支持视频与音频播放。

## 技术栈

- **Electron** + **electron-vite**（开发快、HMR、打包简单）
- **Vue 3** + **TypeScript** + **vue-router 4**（**hash 模式**，Electron 必须）
- **Pinia**（状态管理）
- **Video.js**（视频）+ **Howler.js**（音频）

## 目录结构

```
src/
  main/                 Electron 主进程
  preload/              预加载脚本
  renderer/
    index.html
    src/
      main.ts           Vue 入口
      App.vue           布局（侧边栏 + 路由出口）
      router/           vue-router 4（hash 模式）
      stores/           Pinia（播放状态）
      composables/      usePlayer（Howler 音频封装）
      views/            书架 / 详情 / 播放器 / 设置
```

## 常用命令

```bash
npm install        # 安装依赖
npm run dev        # 开发模式（热更新）
npm run build      # 类型检查 + 打包前端
npm run build:win  # 打包 Windows
npm run build:mac  # 打包 macOS
npm run build:linux# 打包 Linux
```

## 说明

- 路由统一使用 **hash 模式**（`createWebHashHistory`），避免 `file://` 下刷新白屏。
- 播放逻辑集中在 `stores/player` 与 `composables/usePlayer`，便于后续替换播放引擎（如需全格式支持可接入 libmpv）。
