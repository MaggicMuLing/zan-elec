import { contextBridge, ipcRenderer } from 'electron'

interface ClipboardAPI {
  getClipboardText: () => Promise<{ success: boolean; data?: string; error?: string }>
  setClipboardText: (text: string) => Promise<{ success: boolean; error?: string }>
  getClipboardImage: () => Promise<{ success: boolean; data?: string; error?: string }>
}

const clipboardAPI: ClipboardAPI = {
  getClipboardText: () => ipcRenderer.invoke('get-clipboard-text'),
  setClipboardText: (text: string) => ipcRenderer.invoke('set-clipboard-text', text),
  getClipboardImage: () => ipcRenderer.invoke('get-clipboard-image'),
}

contextBridge.exposeInMainWorld('clipboardAPI', clipboardAPI)

declare global {
  interface Window {
    clipboardAPI: ClipboardAPI
  }
}
