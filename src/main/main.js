import { app, BrowserWindow, ipcMain, clipboard } from 'electron';
import { fileURLToPath } from 'url';
import path from 'path';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isDev = process.env.NODE_ENV === 'development';
let mainWindow = null;
function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            nodeIntegration: false,
            contextIsolation: true,
        },
    });
    const startUrl = isDev
        ? 'http://localhost:5173'
        : `file://${path.join(__dirname, '../renderer/index.html')}`;
    mainWindow.loadURL(startUrl);
    if (isDev) {
        mainWindow.webContents.openDevTools();
    }
    mainWindow.on('closed', () => {
        mainWindow = null;
    });
}
// 注册IPC处理器 - 获取剪切板内容
ipcMain.handle('get-clipboard-text', async () => {
    try {
        const text = clipboard.readText();
        return { success: true, data: text };
    }
    catch (error) {
        console.error('Failed to read clipboard:', error);
        return { success: false, error: String(error) };
    }
});
// 注册IPC处理器 - 设置剪切板内容
ipcMain.handle('set-clipboard-text', async (_, text) => {
    try {
        clipboard.writeText(text);
        return { success: true };
    }
    catch (error) {
        console.error('Failed to write clipboard:', error);
        return { success: false, error: String(error) };
    }
});
// 注册IPC处理器 - 获取剪切板图片
ipcMain.handle('get-clipboard-image', async () => {
    try {
        const image = clipboard.readImage();
        const png = image.toPNG();
        return { success: true, data: png.toString('base64') };
    }
    catch (error) {
        console.error('Failed to read clipboard image:', error);
        return { success: false, error: String(error) };
    }
});
app.on('ready', createWindow);
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
app.on('activate', () => {
    if (mainWindow === null) {
        createWindow();
    }
});
