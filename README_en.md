<div align="center">

# CS2 Crosshair Manager

**A multi-crosshair management tool for CS2**

[![Tauri](https://img.shields.io/badge/Tauri-2.0-blue.svg)](https://tauri.app/)
[![Vue](https://img.shields.io/badge/Vue-3-42b883.svg)](https://vuejs.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[简体中文](README.md) | [English](README_en.md)

</div>

---

## 📖 Introduction

This is a lightweight CS2 crosshair management tool that allows you to configure multiple crosshairs and switch between them during matches.

## ✨ Features

### Current Features
- Configure multiple crosshairs
- Generate CFG scripts
- Auto-install to the game

### Planned Features
- Crosshair preview
- Configuration persistence

## 📂️ Project Structure
```
├── src/                        # Frontend source code
│   ├── App.vue                 # Main application component
│   ├── Main.ts                 # Vue entry point
│   ├── components/             # Vue components
│   ├── scripts/                # TypeScript scripts
│   └── styles/                 # Stylesheet files
├── src-tauri/                  # Tauri backend source code
│   ├── src/                    # Rust source code
│   │   ├── lib.rs              # Rust library file
│   │   └── main.rs             # Tauri entry point
│   ├── Cargo.toml              # Rust dependencies
│   └── tauri.conf.json         # Tauri configuration
├── public/                     # Static assets
├── index.html                  # Frontend entry point
├── package.json                # Node dependencies
├── tsconfig.app.json           # Frontend TypeScript configuration
├── tsconfig.node.json          # Tool script TypeScript configuration
└── tsconfig.json               # Configuration entry
└── vite.config.ts              # Vite configuration
```

## 🚀 Quick Start

### Prerequisites

Before you begin, make sure you have the following tools installed:
- [Node.js](https://nodejs.org/) 24.12.0 or higher
- [npm](https://www.npmjs.com/)
- [Rust](https://www.rust-lang.org/)
- [Tauri Prerequisites](https://tauri.app/v2/guides/prerequisites/)

### Installation Steps

1. Clone the repository:
```bash
git clone https://github.com/TonyLimps/cs2-crosshair-manager.git
cd cs2-crosshair-manager
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
# Frontend only
npm dev

# Full Tauri app
npm tauri dev
```

4. Build:

```bash
# Build frontend
npm build

# Build Tauri app (.exe)
npm tauri build
```
<div align="center">
Made with ❤️ by Tony Limps

[Report Issues · Feature Requests](https://github.com/TonyLimps/cs2-crosshair-manager/issues)

</div>