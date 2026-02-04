import { contextBridge, ipcRenderer } from 'electron';
const clipboardAPI = {
    getClipboardText: () => ipcRenderer.invoke('get-clipboard-text'),
    setClipboardText: (text) => ipcRenderer.invoke('set-clipboard-text', text),
    getClipboardImage: () => ipcRenderer.invoke('get-clipboard-image'),
};
contextBridge.exposeInMainWorld('clipboardAPI', clipboardAPI);
