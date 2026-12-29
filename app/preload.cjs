'use strict';
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('projectFiles', Object.freeze({
  open: () => ipcRenderer.invoke('project:open'),
  save: data => ipcRenderer.invoke('project:save', data),
  saveAs: data => ipcRenderer.invoke('project:save-as', data),
  setAppearance: theme => ipcRenderer.send('appearance:set', theme),
  markDirty: () => ipcRenderer.send('project:dirty'),
  onMenuAction: callback => {
    const listener = (_event, action) => callback(action);
    ipcRenderer.on('file:action', listener);
    return () => ipcRenderer.removeListener('file:action', listener);
  }
}));
