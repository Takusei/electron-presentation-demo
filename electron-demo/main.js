const { app, BrowserWindow, Notification } = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
  });

  win.loadURL("https://google.com");

  // アプリ起動後に通知を出す
  setTimeout(() => {
    new Notification({
      title: "Electron Demo",
      body: "これはデスクトップ通知です",
    }).show();
  }, 2000);
}

app.whenReady().then(createWindow);
