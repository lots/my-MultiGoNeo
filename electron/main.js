'use strict';

const { app, BrowserWindow, Menu, dialog, ipcMain, session, shell } = require('electron');
const fsSync = require('node:fs');
const fs = require('node:fs/promises');
const path = require('node:path');

const { EngineManager } = require('./engine-manager');
const { EngineConfig, chooseConfigPath } = require('./engine-config');
const { sgfByteLimit, megabytes } = require('./sgf-limit');

const isMac = process.platform === 'darwin';
const APP_ID = 'com.illegear.multigoneo';
const ALLOWED_PERMISSIONS = new Set(['clipboard-read', 'clipboard-sanitized-write']);
const engines = new EngineManager();
let engineConfig = null;

function getEngineConfig() {
  if (engineConfig) return engineConfig;
  const appPath = app.getAppPath();
  const resourcesPath = process.resourcesPath;
  const filePath = chooseConfigPath({
    isPackaged: app.isPackaged,
    appPath,
    exeDir: path.dirname(process.execPath),
    userData: app.getPath('userData'),
    resourcesPath,
    env: process.env,
  });
  const bundledDir = path.join(resourcesPath, 'engines');
  const repoDir = path.join(appPath, 'engines');
  engineConfig = new EngineConfig({
    filePath,
    seedPaths: [
      path.join(bundledDir, 'engines.json'),
      path.join(repoDir, 'engines.json'),
    ],
    fallbackDirs: [bundledDir, repoDir],
  });
  return engineConfig;
}

app.setName('MultiGo Neo');
if (process.platform === 'win32') app.setAppUserModelId(APP_ID);

let mainWindow = null;
// The top-right X is routed through the renderer so it can run the same
// unsaved-game confirmation as File > Quit (Ctrl+Shift+Q).
let allowWindowClose = false;
// my-Sabaki's dialog-folder memory: Open/Save start where you last were.
let lastDialogDirectory = null;

function rememberDialogDirectory(filePath) {
  if (!filePath) return;
  lastDialogDirectory = path.dirname(filePath);
}

function dialogDefaultPath(filename = null) {
  const directory = lastDialogDirectory || app.getPath('documents');
  return filename ? path.join(directory, filename) : directory;
}

async function pictureDefaultDirectory(sourcePath) {
  const candidates = [];
  if (sourcePath && path.isAbsolute(sourcePath)) candidates.push(path.dirname(sourcePath));
  try { candidates.push(app.getPath('pictures')); } catch {}
  try { candidates.push(path.join(app.getPath('home'), 'Pictures')); } catch {}
  try { candidates.push(path.join(app.getPath('home'), 'Images')); } catch {}
  for (const candidate of candidates) {
    try {
      const stats = await fs.stat(candidate);
      if (stats.isDirectory()) return candidate;
    } catch {}
  }
  return lastDialogDirectory || app.getPath('documents');
}

function sgfPathFromArgs(argv) {
  const args = Array.isArray(argv) ? argv : [];
  for (let index = 1; index < args.length; index += 1) {
    const argument = args[index];
    if (!argument || argument.startsWith('--') || argument.startsWith('-')) continue;
    if (!/\.sgf$/i.test(argument)) continue;
    return path.resolve(argument);
  }
  return null;
}

let pendingOpenFile = sgfPathFromArgs(process.argv);

const DOCUMENTATION_FILES = new Set(['README.pdf', 'Features.pdf', 'Tutorial.pdf', 'Reference.pdf']);
const DOWNLOADS_URL = 'https://github.com/lots/my-MultiGoNeo/releases';

// PDF manuals are an optional download (MultiGo-Neo-<version>-docs.zip) so the
// app, installer and web build stay small. Help menu items open them from
// wherever the user extracted them: beside the installed exe, beside the
// portable exe (electron-builder exposes that folder as PORTABLE_EXECUTABLE_DIR)
// or, during development, from the repository root.
function documentationDirs() {
  const dirs = [];
  if (process.env.PORTABLE_EXECUTABLE_DIR) dirs.push(process.env.PORTABLE_EXECUTABLE_DIR);
  if (app.isPackaged) dirs.push(path.dirname(process.execPath));
  else dirs.push(path.join(__dirname, '..'));
  return [...new Set(dirs)];
}

function findDocumentation(name) {
  if (!DOCUMENTATION_FILES.has(name)) return null;
  for (const dir of documentationDirs()) {
    const candidate = path.join(dir, name);
    try {
      if (fsSync.statSync(candidate).isFile()) return candidate;
    } catch {}
  }
  return null;
}

function createWindow(initialFile = null) {
  const win = new BrowserWindow({
    width: 1440,
    height: 1024,
    useContentSize: true,
    // Portrait/mobile widths are supported by the responsive layout, so do not
    // block the OS window from reaching a phone-sized width.
    minWidth: 360,
    minHeight: 480,
    show: false,
    backgroundColor: '#ffffff',
    title: 'MultiGo Neo',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
    },
  });

  const pathArgument = process.argv.find((argument) => argument.startsWith('--path='));
  const query = {};
  if (pathArgument) query.path = pathArgument.slice('--path='.length);
  if (initialFile) query.file = initialFile;
  const loadOptions = Object.keys(query).length ? { query } : undefined;
  win.loadFile(path.join(__dirname, '..', 'src', 'index.html'), loadOptions).catch((error) => {
    dialog.showErrorBox('MultiGo Neo failed to start', error.message);
    app.quit();
  });

  win.once('ready-to-show', () => win.show());

  win.on('close', (event) => {
    if (allowWindowClose) return;
    if (win.webContents.isDestroyed() || win.webContents.isLoadingMainFrame()) return;
    event.preventDefault();
    win.webContents.send('app:close-request');
  });

  const webContentsId = win.webContents.id;

  win.webContents.on('did-start-navigation', (_event, _url, isInPlace, isMainFrame) => {
    if (isMainFrame && !isInPlace) engines.stopFor(webContentsId);
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  win.webContents.on('will-navigate', (event, url) => {
    if (url !== win.webContents.getURL()) {
      event.preventDefault();
      if (/^https?:/i.test(url)) shell.openExternal(url);
    }
  });

  win.on('closed', () => {
    engines.stopFor(webContentsId);
    if (mainWindow === win) mainWindow = null;
  });

  mainWindow = win;
  return win;
}

function installApplicationMenu() {
  if (!isMac) {
    // The page renders its own File / Edit / Help menu bar.
    Menu.setApplicationMenu(null);
    return;
  }
  // macOS always needs an application menu for Cmd+Q, Services, and window roles.
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    { role: 'appMenu' },
    { role: 'editMenu' },
    { role: 'windowMenu' },
  ]));
}

function windowFrom(event) {
  return BrowserWindow.fromWebContents(event.sender);
}

function registerIpc() {
  ipcMain.handle('app:quit', () => {
    allowWindowClose = true;
    app.quit();
  });

  ipcMain.handle('app:new-window', () => {
    createWindow();
  });

  ipcMain.handle('app:open-doc', async (event, name) => {
    if (!DOCUMENTATION_FILES.has(name)) return { ok: false, error: 'Unknown documentation file.' };
    const docPath = findDocumentation(name);
    if (!docPath) {
      // The PDF manuals are an optional download so the app stays small.
      // Explain where to get them instead of failing silently.
      const options = {
        type: 'info',
        title: 'MultiGo Neo',
        message: `${name} is not installed`,
        detail:
          'The PDF manuals are an optional download and are not part of the app, installer or web build. ' +
          `Download MultiGo-Neo-${app.getVersion()}-docs.zip from the Releases page and extract the PDFs beside the app ` +
          '(or beside the portable exe / index.html).\n\n' +
          `The Markdown manual ${name.replace(/\.pdf$/i, '.md')} is already included in the app folder.`,
        buttons: ['Open Releases Page', 'Close'],
        defaultId: 0,
        cancelId: 1,
        noLink: true,
      };
      const win = windowFrom(event);
      const { response } = win
        ? await dialog.showMessageBox(win, options)
        : await dialog.showMessageBox(options);
      if (response === 0) await shell.openExternal(DOWNLOADS_URL);
      return { ok: false, missing: true, error: 'PDF manual is not installed.' };
    }
    const error = await shell.openPath(docPath);
    return error ? { ok: false, error } : { ok: true, path: docPath };
  });

  ipcMain.handle('window:is-fullscreen', (event) => {
    const win = windowFrom(event);
    return Boolean(win && win.isFullScreen());
  });

  ipcMain.handle('window:set-fullscreen', (event, value) => {
    const win = windowFrom(event);
    if (!win) return false;
    win.setFullScreen(Boolean(value));
    return win.isFullScreen();
  });

  ipcMain.handle('game:save', async (event, payload) => {
    const content = payload && payload.content;
    const saveAs = Boolean(payload && payload.saveAs);
    let filePath = payload && typeof payload.filePath === 'string' ? payload.filePath : null;

    if (typeof content !== 'string' || content.length > sgfByteLimit(payload)) {
      throw new Error('Invalid SGF payload.');
    }

    if (!filePath || saveAs) {
      const suggested = payload && typeof payload.suggestedName === 'string' && payload.suggestedName.trim()
        ? path.basename(payload.suggestedName)
        : 'game.sgf';
      const filename = suggested.toLowerCase().endsWith('.sgf') ? suggested : `${suggested}.sgf`;
      const options = {
        title: 'Save SGF',
        defaultPath: filePath || dialogDefaultPath(filename),
        filters: [
          { name: 'SGF Files', extensions: ['sgf'] },
          { name: 'All Files', extensions: ['*'] },
        ],
      };
      const win = windowFrom(event);
      const result = win
        ? await dialog.showSaveDialog(win, options)
        : await dialog.showSaveDialog(options);
      if (result.canceled || !result.filePath) return { canceled: true };
      filePath = result.filePath;
    }

    await fs.writeFile(filePath, content, 'utf8');
    rememberDialogDirectory(filePath);
    return { canceled: false, filePath };
  });

  ipcMain.handle('game:open', async (event, payload) => {
    const limit = sgfByteLimit(payload);
    const options = {
      title: 'Open SGF',
      defaultPath: dialogDefaultPath(),
      properties: ['openFile'],
      filters: [
        { name: 'SGF Files', extensions: ['sgf'] },
        { name: 'All Files', extensions: ['*'] },
      ],
    };
    const win = windowFrom(event);
    const result = win
      ? await dialog.showOpenDialog(win, options)
      : await dialog.showOpenDialog(options);

    if (result.canceled || result.filePaths.length === 0) return { canceled: true };

    const filePath = result.filePaths[0];
    const stats = await fs.stat(filePath);
    if (stats.size > limit) {
      throw new Error(`That SGF file is too large to open (${megabytes(stats.size)} exceeds the ${megabytes(limit)} limit).`);
    }

    const content = await fs.readFile(filePath, 'utf8');
    rememberDialogDirectory(filePath);
    return { canceled: false, filePath, content };
  });

  ipcMain.handle('game:import', async (event, payload) => {
    const limit = sgfByteLimit(payload);
    const options = {
      title: 'Import SGF Files as Branches',
      defaultPath: dialogDefaultPath(),
      properties: ['openFile', 'multiSelections'],
      filters: [
        { name: 'SGF Files', extensions: ['sgf'] },
        { name: 'All Files', extensions: ['*'] },
      ],
    };
    const win = windowFrom(event);
    const result = win
      ? await dialog.showOpenDialog(win, options)
      : await dialog.showOpenDialog(options);
    if (result.canceled || result.filePaths.length === 0) return { canceled: true };
    const files = [];
    const skipped = [];
    for (const filePath of result.filePaths) {
      const stats = await fs.stat(filePath);
      if (!stats.isFile()) {
        skipped.push({ filePath, size: stats.size, reason: 'not a file' });
        continue;
      }
      if (stats.size > limit) {
        skipped.push({ filePath, size: stats.size, reason: 'too large' });
        continue;
      }
      files.push({ filePath, content: await fs.readFile(filePath, 'utf8') });
    }
    if (files.length) rememberDialogDirectory(files[files.length - 1].filePath);
    return { canceled: false, files, skipped };
  });

  ipcMain.handle('board:choose-picture', async (event, payload) => {
    const format = payload && payload.format === 'jpg' ? 'jpg' : 'png';
    const suggested = payload && typeof payload.suggestedName === 'string' && payload.suggestedName.trim()
      ? path.basename(payload.suggestedName)
      : `board.${format}`;
    const filename = suggested.toLowerCase().endsWith(`.${format}`) ? suggested : `${suggested}.${format}`;
    const directory = await pictureDefaultDirectory(payload && payload.sourcePath);
    const options = {
      title: 'Save Board as Picture',
      defaultPath: path.join(directory, filename),
      filters: format === 'jpg'
        ? [{ name: 'JPEG Images', extensions: ['jpg', 'jpeg'] }]
        : [{ name: 'PNG Images', extensions: ['png'] }],
    };
    const win = windowFrom(event);
    const result = win
      ? await dialog.showSaveDialog(win, options)
      : await dialog.showSaveDialog(options);
    if (result.canceled || !result.filePath) return { canceled: true };
    return { canceled: false, filePath: result.filePath };
  });

  ipcMain.handle('board:save-picture', async (event, payload) => {
    const base64 = payload && typeof payload.base64 === 'string' ? payload.base64 : '';
    if (!base64 || base64.length > 30_000_000) throw new Error('Invalid board picture payload.');
    const format = payload && payload.format === 'jpg' ? 'jpg' : 'png';
    const suggested = payload && typeof payload.suggestedName === 'string' && payload.suggestedName.trim()
      ? path.basename(payload.suggestedName)
      : `board.${format}`;
    let filename = suggested.toLowerCase().endsWith(`.${format}`) ? suggested : `${suggested}.${format}`;
    if (format === 'jpg' && !/\.(jpe?g)$/i.test(filename)) filename = `${filename}.jpg`;
    let filePath = payload && typeof payload.filePath === 'string' && payload.filePath.trim()
      ? payload.filePath
      : null;
    if (!filePath) {
      const directory = await pictureDefaultDirectory(payload && payload.sourcePath);
      const options = {
        title: 'Save Board as Picture',
        defaultPath: path.join(directory, filename),
        filters: format === 'jpg'
          ? [{ name: 'JPEG Images', extensions: ['jpg', 'jpeg'] }]
          : [{ name: 'PNG Images', extensions: ['png'] }],
      };
      const win = windowFrom(event);
      const result = win
        ? await dialog.showSaveDialog(win, options)
        : await dialog.showSaveDialog(options);
      if (result.canceled || !result.filePath) return { canceled: true };
      filePath = result.filePath;
    }
    await fs.writeFile(filePath, Buffer.from(base64, 'base64'));
    rememberDialogDirectory(filePath);
    return { canceled: false, filePath };
  });

  ipcMain.handle('game:open-path', async (_event, payload) => {
    const filePath = payload && typeof payload.filePath === 'string' ? payload.filePath : '';
    if (!filePath) throw new Error('No file path was provided.');
    const limit = sgfByteLimit(payload);
    const stats = await fs.stat(filePath);
    if (!stats.isFile()) throw new Error('That recent entry is not a file.');
    if (stats.size > limit) {
      throw new Error(`That SGF file is too large to open (${megabytes(stats.size)} exceeds the ${megabytes(limit)} limit).`);
    }
    const content = await fs.readFile(filePath, 'utf8');
    rememberDialogDirectory(filePath);
    return { canceled: false, filePath, content };
  });

  ipcMain.handle('engine:start', (event, payload) => engines.start(payload, event.sender));
  ipcMain.handle('engine:send', (_event, payload) => engines.send(payload));
  ipcMain.handle('engine:stop', (_event, payload) => engines.stop(payload));

  ipcMain.handle('engines:config-load', () => getEngineConfig().load());
  ipcMain.handle('engines:config-save', (_event, payload) => {
    const list = payload && Array.isArray(payload.engines) ? payload.engines : null;
    if (!list) throw new Error('No engine list was provided.');
    return getEngineConfig().save(list);
  });

  ipcMain.handle('engine:choose-path', async (event) => {
    const options = {
      title: 'Choose GTP Engine',
      defaultPath: dialogDefaultPath(),
      properties: ['openFile'],
      filters: process.platform === 'win32'
        ? [
          { name: 'Executables', extensions: ['exe', 'bat', 'cmd'] },
          { name: 'All Files', extensions: ['*'] },
        ]
        : [{ name: 'All Files', extensions: ['*'] }],
    };
    const win = windowFrom(event);
    const result = win
      ? await dialog.showOpenDialog(win, options)
      : await dialog.showOpenDialog(options);
    if (result.canceled || result.filePaths.length === 0) return { canceled: true };
    return { canceled: false, filePath: result.filePaths[0] };
  });
}

function configureSessions() {
  session.defaultSession.setPermissionRequestHandler((_webContents, permission, callback) => {
    callback(ALLOWED_PERMISSIONS.has(permission));
  });
  session.defaultSession.setPermissionCheckHandler((_webContents, permission) => {
    return ALLOWED_PERMISSIONS.has(permission);
  });
}

// Multiple instances are intentional: every launch gets its own process and
// window, so several games can be open at once and a second .sgf double-click
// opens a new window instead of replacing the current one.

app.on('open-file', (event, filePath) => {
  event.preventDefault();
  if (!/\.sgf$/i.test(filePath || '')) return;
  const win = BrowserWindow.getFocusedWindow() || mainWindow;
  if (win && !win.isDestroyed()) {
    if (win.isMinimized()) win.restore();
    win.focus();
    win.webContents.send('app:open-file', path.resolve(filePath));
  } else {
    pendingOpenFile = path.resolve(filePath);
  }
});

app.whenReady().then(() => {
  installApplicationMenu();
  configureSessions();
  registerIpc();
  createWindow(pendingOpenFile);
  pendingOpenFile = null;

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('before-quit', () => {
  allowWindowClose = true;
  engines.disposeAll();
});

app.on('window-all-closed', () => {
  if (!isMac) app.quit();
});

// Exported so the IPC handlers can be exercised without launching Electron;
// the entry point itself never reads this.
module.exports = { registerIpc };
