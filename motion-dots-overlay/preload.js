const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("overlayApi", {
  appName: "motion-dots-overlay",
  setMotionEnabled: (enabled) =>
    ipcRenderer.invoke("set-motion-enabled", Boolean(enabled)),
  getMotionEnabled: () => ipcRenderer.invoke("get-motion-enabled"),
});
