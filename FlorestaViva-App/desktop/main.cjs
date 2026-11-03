const { app, BrowserWindow, shell } = require('electron');
const path = require('node:path');
const { fileURLToPath } = require('node:url');

const WEB_ROOT = path.resolve(__dirname, '..', 'www');

function isLocalAppFile(targetUrl) {
  try {
    const parsed = new URL(targetUrl);
    if (parsed.protocol !== 'file:') return false;

    const targetPath = path.resolve(fileURLToPath(parsed));
    const relative = path.relative(WEB_ROOT, targetPath);
    return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative));
  } catch {
    return false;
  }
}

function openExternalSafely(targetUrl) {
  try {
    const parsed = new URL(targetUrl);
    if (['https:', 'http:', 'mailto:', 'tel:'].includes(parsed.protocol)) {
      void shell.openExternal(targetUrl);
    }
  } catch {
    // Links with invalid or unsupported schemes are ignored.
  }
}

function createWindow() {
  const window = new BrowserWindow({
    width: 1280,
    height: 850,
    minWidth: 360,
    minHeight: 600,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: '#071b18',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  window.once('ready-to-show', () => window.show());

  window.webContents.setWindowOpenHandler(({ url }) => {
    if (isLocalAppFile(url)) return { action: 'allow' };
    openExternalSafely(url);
    return { action: 'deny' };
  });

  window.webContents.on('will-navigate', (event, url) => {
    if (!isLocalAppFile(url)) {
      event.preventDefault();
      openExternalSafely(url);
    }
  });

  void window.loadFile(path.join(WEB_ROOT, 'index.html'));
}

app.whenReady().then(() => {
  app.setAppUserModelId('br.com.florestaviva.app');
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
