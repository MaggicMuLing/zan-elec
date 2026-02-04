import { app, BrowserWindow, ipcMain, clipboard } from 'electron'
import path from 'path'

// 始终在开发模式下运行，因为我们使用 Vite 开发服务器
const isDev = true

let mainWindow: BrowserWindow | null = null

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
  })

  const startUrl = 'http://localhost:5173'
  console.log('Loading URL:', startUrl)

  mainWindow.loadURL(startUrl).catch((err) => {
    console.error('Failed to load URL:', err)
  })

  mainWindow.webContents.openDevTools()

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

// 注册IPC处理器 - 获取剪切板内容
ipcMain.handle('get-clipboard-text', async () => {
  try {
    const text = clipboard.readText()
    return { success: true, data: text }
  } catch (error) {
    console.error('Failed to read clipboard:', error)
    return { success: false, error: String(error) }
  }
})

// 注册IPC处理器 - 设置剪切板内容
ipcMain.handle('set-clipboard-text', async (_, text: string) => {
  try {
    clipboard.writeText(text)
    return { success: true }
  } catch (error) {
    console.error('Failed to write clipboard:', error)
    return { success: false, error: String(error) }
  }
})

// 注册IPC处理器 - 获取剪切板图片
ipcMain.handle('get-clipboard-image', async () => {
  try {
    const image = clipboard.readImage()
    const png = image.toPNG()
    return { success: true, data: png.toString('base64') }
  } catch (error) {
    console.error('Failed to read clipboard image:', error)
    return { success: false, error: String(error) }
  }
})

app.on('ready', createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow()
  }
})
