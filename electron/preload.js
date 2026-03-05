
const { contextBridge, ipcRenderer } = require("electron")

contextBridge.exposeInMainWorld("api", {

 generateDocument: (template, data) =>
  ipcRenderer.invoke("generate-doc", {
   template,
   data
  })

})
