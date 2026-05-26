const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

// ---- 数据目录 (便携版：放在 exe 同级目录) ----
const DATA_DIR = app.isPackaged
  ? path.join(path.dirname(app.getPath('exe')), 'data')
  : path.join(__dirname, '..', 'data');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

// ---- 文件存储操作 ----

function getIndexFilePath() {
  return path.join(DATA_DIR, 'index.json');
}

function getStudentFilePath(studentId) {
  return path.join(DATA_DIR, `${studentId}.json`);
}

function readIndex() {
  ensureDataDir();
  const p = getIndexFilePath();
  if (!fs.existsSync(p)) return [];
  try { return JSON.parse(fs.readFileSync(p, 'utf-8')); } catch { return []; }
}

function writeIndex(ids) {
  ensureDataDir();
  fs.writeFileSync(getIndexFilePath(), JSON.stringify(ids, null, 2), 'utf-8');
}

// ---- IPC 处理器 ----

ipcMain.handle('storage:getStudent', (_event, studentId) => {
  const p = getStudentFilePath(studentId);
  if (!fs.existsSync(p)) return null;
  try { return JSON.parse(fs.readFileSync(p, 'utf-8')); } catch { return null; }
});

ipcMain.handle('storage:saveStudent', (_event, data) => {
  ensureDataDir();
  fs.writeFileSync(getStudentFilePath(data.studentId), JSON.stringify(data, null, 2), 'utf-8');
  const index = readIndex();
  if (!index.includes(data.studentId)) {
    index.push(data.studentId);
    writeIndex(index);
  }
  return true;
});

ipcMain.handle('storage:getAllStudents', () => {
  const index = readIndex();
  const results = [];
  for (const id of index) {
    const p = getStudentFilePath(id);
    if (fs.existsSync(p)) {
      try { results.push(JSON.parse(fs.readFileSync(p, 'utf-8'))); } catch { /* skip corrupt */ }
    }
  }
  return results;
});

ipcMain.handle('storage:deleteStudent', (_event, studentId) => {
  const p = getStudentFilePath(studentId);
  if (fs.existsSync(p)) fs.unlinkSync(p);
  const index = readIndex().filter(id => id !== studentId);
  writeIndex(index);
  return true;
});

// ---- 窗口创建 ----

const isDev = process.env.WAIT_FOR || process.argv.includes('--dev');

let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 480,
    height: 820,
    minWidth: 400,
    minHeight: 600,
    title: '代码宠物 - Code Pet',
    icon: path.join(__dirname, '..', 'public', 'icon-512.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    autoHideMenuBar: true,
  });

  if (isDev) {
    // 开发模式：连接 Vite dev server（等待端口就绪）
    const devUrl = `http://localhost:${process.env.WAIT_FOR || '5173'}`;
    mainWindow.loadURL(devUrl);
    mainWindow.webContents.openDevTools({ mode: 'detach' });
  } else {
    // 生产模式：加载构建产物
    const distIndex = path.join(__dirname, '..', 'dist', 'index.html');
    mainWindow.loadFile(distIndex);
  }

  // 防止标题被页面覆盖
  mainWindow.on('page-title-updated', (e) => e.preventDefault());
}

app.whenReady().then(() => {
  if (isDev) {
    // 开发模式：等待 Vite dev server 就绪后再创建窗口
    const devPort = parseInt(process.env.WAIT_FOR || '5173', 10);
    const http = require('http');
    const poll = () => {
      http.get(`http://localhost:${devPort}`, (res) => {
        createWindow();
      }).on('error', () => {
        setTimeout(poll, 500);
      });
    };
    poll();
  } else {
    createWindow();
  }
});

app.on('window-all-closed', () => {
  app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
