import { contextBridge, ipcRenderer } from 'electron'

contextBridge.exposeInMainWorld('api', {
    scan: (dirPath) => ipcRenderer.invoke('scan:start', dirPath),
    getHistory: () => ipcRenderer.invoke('scan:history'),
    getStats: (scanId) => ipcRenderer.invoke('scan:stats', scanId),
    deleteScan: (scanId) => ipcRenderer.invoke('scan:delete', scanId),
    getBookmarks: () => ipcRenderer.invoke('bookmark:get'),
    addBookmark: (data) => ipcRenderer.invoke('bookmark:add', data),
    deleteBookmark: (id) => ipcRenderer.invoke('bookmark:delete', id),
    selectFolder: () => ipcRenderer.invoke('dialog:selectFolder'),
})