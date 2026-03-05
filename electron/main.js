
const { app, BrowserWindow, ipcMain } = require("electron")
const path = require("path")
const generateDoc = require("../backend/generateDoc")

function createWindow() {

 const win = new BrowserWindow({
  width: 1200,
  height: 800,
  webPreferences: {
   preload: path.join(__dirname, "preload.js")
  }
 })

 win.loadURL("http://localhost:3000")
}

app.whenReady().then(createWindow)

ipcMain.handle("generate-doc", (event, payload) => {

 const template = path.join(
  __dirname,
  `../templates/${payload.template}.docx`
 )

 const output = path.join(
  app.getPath("documents"),
  `${payload.template}_${Date.now()}.docx`
 )

 generateDoc(template, payload.data, output)

 return output
})
