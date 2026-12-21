const { app, BrowserWindow } = require("electron");
app.whenReady().then(async () => {
  await import("./servidor.js");
  new BrowserWindow().loadURL("http://localhost:3000");
});
