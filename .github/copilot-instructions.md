<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Vue3 + Electron + TypeScript + TailwindCSS 项目

### 项目信息
- **名称**: Zan Elec
- **描述**: 剪切板管理工具
- **技术栈**: Vue3, Electron, TypeScript, TailwindCSS
- **平台**: macOS & Windows

### 核心特性
1. ✅ 获取剪切板文本内容
2. ✅ 获取剪切板图片
3. ✅ 设置剪切板内容
4. ✅ 现代化UI界面（TailwindCSS）
5. ✅ 安全的IPC通信

### 文件关键说明
- `src/main/main.ts` - Electron 主进程，处理窗口创建和IPC事件
- `src/main/preload.ts` - 预加载脚本，暴露安全的API给渲染进程
- `src/renderer/App.vue` - 主界面组件，实现剪切板功能
- `vite.config.ts` - Vite 打包配置
- `tailwind.config.js` - TailwindCSS 样式配置

### 开发命令
- `npm run dev` - 启动开发环境
- `npm run build` - 构建应用
- `npm run type-check` - TypeScript 类型检查

### IPC 通信架构
- 主进程通过 `ipcMain.handle()` 注册事件处理器
- 渲染进程通过 `window.clipboardAPI` 调用主进程方法
- 预加载脚本在两者之间建立安全的通信桥接
