<div align="center">

# CS2 Crosshair Manager

**CS2多准星管理工具**

[![Tauri](https://img.shields.io/badge/Tauri-2.0-blue.svg)](https://tauri.app/)
[![Vue](https://img.shields.io/badge/Vue-3-42b883.svg)](https://vuejs.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[简体中文](README.md) | [English](README_en.md)

</div>

---

## 📖 项目简介

本项目是一款轻量小巧的CS2准星管理工具，允许您配置多个准星并在游戏对局中随时切换

## ✨ 功能特性

### 当前功能
- 配置多准星
- 生成CFG脚本
- 自动安装到游戏

### 计划功能
- 预览准星
- 配置持久化
- 
## 📂️ 项目结构
```
├── src/                        # 前端源代码
│   ├── App.vue                 # 主应用组件
│   ├── Main.ts                 # Vue入口
│   ├── components/             # Vue组件
│   ├── scripts/                # TypeScript脚本
│   └── styles/                 # 样式表文件
├── src-tauri/                  # Tauri后端源代码
│   ├── src/                    # Rust源代码
│   │   ├── lib.rs              # Rust库文件
│   │   └── main.rs             # Tauri入口
│   ├── Cargo.toml              # Rust依赖
│   └── tauri.conf.json         # Tauri配置
├── public/                     # 静态资源
├── index.html                  # 前端入口
├── package.json                # Node依赖
├── tsconfig.app.json           # 前端TypeScript配置
├── tsconfig.node.json          # 工具脚本TypeScript配置
└── tsconfig.json               # 配置入口
└── vite.config.ts              # Vite配置
```

## 🚀 快速开始

### 前置要求

开始之前，请确保已安装以下工具：
- [Node.js](https://nodejs.org/) 24.12.0或更高版本
- [npm](https://www.npmjs.com/)
- [Rust](https://www.rust-lang.org/)
- [Tauri 前置要求](https://tauri.app/v2/guides/prerequisites/)

### 安装步骤

1. 克隆仓库：
```bash
git clone https://github.com/TonyLimps/cs2-crosshair-manager.git
cd cs2-crosshair-manager
```

2. 安装依赖：
```bash
npm install
```

3. 启动开发服务器：
```bash
# 仅前端
npm dev

# 完整 Tauri 应用
npm tauri dev
```

4. 构建：
```bash
# 构建前端
npm build

# 构建 Tauri 应用(.exe)
npm tauri build
```
<div align="center">

**Made with ❤️ by Tony Limps**

[报告问题 · 功能建议](https://github.com/TonyLimps/cs2-crosshair-manager/issues)

</div>