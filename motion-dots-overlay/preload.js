const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("overlayApi", {
  appName: "motion-dots-overlay",
});
