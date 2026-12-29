'use strict';

const { app, BrowserWindow, Menu, dialog, ipcMain, session, nativeTheme } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');

app.setName('Artistic Gymnastics Coach');
let win;
let activePath = null;
let dirty = false;

function trust(event) {
  if (!(event.senderFrame?.url || '').startsWith('file://')) throw new Error('Untrusted app origin.');
}
function validate(data) {
  if (!data || typeof data !== 'object' || !Array.isArray(data.gymnasts)) throw new Error('Invalid gymnastics project file.');
  if (JSON.stringify(data).length > 25000000) throw new Error('Project file is too large.');
  return data;
}
async function writeProject(filePath, data) {
  validate(data);
  const project = { format: 'artistic-gymnastics-project', version: 1, savedAt: new Date().toISOString(), data };
  const temp = `${filePath}.${process.pid}.tmp`;
  await fs.writeFile(temp, `${JSON.stringify(project, null, 2)}\n`, { encoding: 'utf8', mode: 0o600 });
  await fs.rename(temp, filePath);
  activePath = filePath;
  dirty = false;
  return { filePath };
}
async function saveAs(data) {
  validate(data);
  const result = await dialog.showSaveDialog(win, {
    title: 'Save Gymnastics Project',
    defaultPath: path.join(app.getPath('documents'), 'New Gymnastics Project.gymproj'),
    filters: [{ name: 'Gymnastics Project', extensions: ['gymproj'] }]
  });
  if (result.canceled || !result.filePath) return null;
  const filePath = result.filePath.toLowerCase().endsWith('.gymproj') ? result.filePath : `${result.filePath}.gymproj`;
  return writeProject(filePath, data);
}
ipcMain.on('appearance:set', (event, theme) => {
  trust(event);
  if (theme === 'graphite' || theme === 'ceramic') nativeTheme.themeSource = theme === 'ceramic' ? 'light' : 'dark';
});
ipcMain.on('project:dirty', event => { trust(event); dirty = true; });
function discardChanges() {
  return !dirty || dialog.showMessageBoxSync(win, { type: 'warning', buttons: ['Cancel', 'Discard changes'], defaultId: 0, cancelId: 0, message: 'Discard unsaved changes?' }) === 1;
}
ipcMain.handle('project:open', async event => {
  trust(event);
  if (!discardChanges()) return null;
  const result = await dialog.showOpenDialog(win, { title: 'Open Gymnastics Project', properties: ['openFile'], filters: [{ name: 'Gymnastics Project', extensions: ['gymproj', 'json'] }] });
  if (result.canceled || !result.filePaths[0]) return null;
  const filePath = result.filePaths[0];
  const project = JSON.parse(await fs.readFile(filePath, 'utf8'));
  const data = project.format === 'artistic-gymnastics-project' ? project.data : project;
  validate(data);
  activePath = filePath;
  dirty = false;
  return { filePath, data };
});
ipcMain.handle('project:save', async (event, data) => { trust(event); return activePath ? writeProject(activePath, data) : saveAs(data); });
ipcMain.handle('project:save-as', async (event, data) => { trust(event); return saveAs(data); });

app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_contents, _permission, callback) => callback(false));
  const send = action => win?.webContents.send('file:action', action);
  const fileMenu = [{ label: 'Open Project…', accelerator: 'CmdOrCtrl+O', click: () => send('open') }, { label: 'Save Project', accelerator: 'CmdOrCtrl+S', click: () => send('save') }, { label: 'Save Project As…', accelerator: 'CmdOrCtrl+Shift+S', click: () => send('save-as') }, { type: 'separator' }, { role: process.platform === 'darwin' ? 'close' : 'quit' }];
  const menu = process.platform === 'darwin' ? [{ label: app.name, submenu: [{ role: 'about' }, { type: 'separator' }, { role: 'quit' }] }, { label: 'File', submenu: fileMenu }] : [{ label: 'File', submenu: fileMenu }];
  Menu.setApplicationMenu(Menu.buildFromTemplate(menu));
  createWindow();
  app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) createWindow(); });
});
function createWindow() {
  win = new BrowserWindow({ width: 1440, height: 950, minWidth: 360, minHeight: 600, show: false, backgroundColor: '#242629', webPreferences: { preload: path.join(__dirname, 'preload.cjs'), nodeIntegration: false, contextIsolation: true, sandbox: true, webSecurity: true } });
  const page = path.join(__dirname, 'index.html');
  win.once('ready-to-show', () => win.show());
  win.loadFile(page);
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (event, url) => { if (url !== `file://${page}`) event.preventDefault(); });
  win.on('close', event => { if (!discardChanges()) event.preventDefault(); });
  win.on('closed', () => { win = null; activePath = null; dirty = false; });
}
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
