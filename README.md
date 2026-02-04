# Zan Elec

Vue3 + Electron + TypeScript + TailwindCSS 项目，支持 macOS 和 Windows 平台。

## 功能特性

- 📋 **获取剪切板文本** - 读取系统剪切板中的文本内容
- 🖼️ **获取剪切板图片** - 读取系统剪切板中的图片内容
- 💾 **设置剪切板内容** - 将文本写入到系统剪切板
- 🎨 **现代UI设计** - 使用 TailwindCSS 和 Vite 构建的现代化界面
- 🔒 **安全的IPC通信** - 使用 Electron 的上下文隔离和预加载脚本

## 项目结构

```
zan-elec/
├── src/
│   ├── main/              # Electron 主进程
│   │   ├── main.ts        # 主进程入口
│   │   └── preload.ts     # 预加载脚本（IPC桥接）
│   └── renderer/          # Vue3 渲染进程
│       ├── components/    # Vue 组件
│       ├── assets/        # 样式和资源
│       ├── App.vue        # 根组件
│       └── main.ts        # 渲染进程入口
├── index.html             # HTML 模板
├── vite.config.ts         # Vite 配置
├── tsconfig.json          # TypeScript 配置
├── tailwind.config.js     # TailwindCSS 配置
└── package.json           # 项目依赖
```

## 开发环境准备

### 系统要求

- Node.js >= 16.0
- npm >= 7.0 或 yarn >= 1.22

### 安装依赖

```bash
npm install
```

## 开发

启动开发模式（同时启动 Vite 开发服务器和 Electron）：

```bash
npm run dev
```

这会同时运行：
- Vite 开发服务器（http://localhost:5173）
- Electron 应用程序

## 构建

### 仅构建 Web 部分

```bash
npm run build:vite
```

### 构建完整应用

```bash
npm run build
```

这会在 `out` 目录生成平台特定的安装包：
- **macOS**: `.dmg` 和 `.zip` 文件
- **Windows**: `.exe` 和绿色版本

## IPC 通信 API

在渲染进程中使用以下 API 与主进程通信：

### 获取剪切板文本

```typescript
const result = await window.clipboardAPI.getClipboardText()
// result: { success: boolean; data?: string; error?: string }
```

### 设置剪切板文本

```typescript
const result = await window.clipboardAPI.setClipboardText('Hello')
// result: { success: boolean; error?: string }
```

### 获取剪切板图片

```typescript
const result = await window.clipboardAPI.getClipboardImage()
// result: { success: boolean; data?: string; error?: string }
// data 是 Base64 编码的 PNG 图片
```

## 技术栈

- **Vue 3** - 进阶的 JavaScript 框架
- **TypeScript** - JavaScript 的超集，提供类型安全
- **Electron** - 使用 JavaScript 构建桌面应用
- **Vite** - 下一代前端工具
- **TailwindCSS** - 原子化 CSS 框架

## 跨平台支持

项目配置了自动适配 macOS 和 Windows 的 Electron Builder 设置：

- **macOS**: 自动识别 macOS 版本
- **Windows**: 支持 NSIS 安装程序和绿色版本

构建完成后会在 `out` 目录生成相应的安装包。

## 许可证

MIT
