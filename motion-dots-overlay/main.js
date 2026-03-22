const path = require("path");
const { app, BrowserWindow, ipcMain } = require("electron");

const MOTION_UPDATE_INTERVAL_MS = 70;
const MOTION_SENSITIVITY = 14;

let mainWindow;
let motionLoopId;
let motionEnabled = true;

function updateMotion(x, y, z) {
  if (!mainWindow || mainWindow.isDestroyed()) {
    return;
  }

  const motionX = Number(x) || 0;
  const dotOffset = motionX * MOTION_SENSITIVITY;
  const script = `window.updateDotsPosition(${dotOffset.toFixed(3)});`;
  mainWindow.webContents.executeJavaScript(script, true).catch(() => {});
}

function startDummyMotionLoop() {
  if (motionLoopId) {
    return;
  }

  motionLoopId = setInterval(() => {
    if (!motionEnabled) {
      return;
    }

    const t = Date.now() / 1000;
    const fakeX = 0.5 * Math.sin(t);
    updateMotion(fakeX, 0, 0);
  }, MOTION_UPDATE_INTERVAL_MS);
}

function stopDummyMotionLoop() {
  if (!motionLoopId) {
    return;
  }

  clearInterval(motionLoopId);
  motionLoopId = undefined;
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    alwaysOnTop: true,
    frame: false,
    transparent: true,
    backgroundColor: "#00000000",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.loadFile(path.join(__dirname, "renderer", "index.html"));

  mainWindow.webContents.on("did-finish-load", () => {
    if (motionEnabled) {
      startDummyMotionLoop();
    }
  });
}

ipcMain.handle("set-motion-enabled", (_event, enabled) => {
  motionEnabled = Boolean(enabled);
  if (motionEnabled) {
    startDummyMotionLoop();
  } else {
    stopDummyMotionLoop();
  }

  return motionEnabled;
});

ipcMain.handle("get-motion-enabled", () => {
  return motionEnabled;
});

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  stopDummyMotionLoop();
  if (process.platform !== "darwin") {
    app.quit();
  }
});
