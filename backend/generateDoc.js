
const fs = require("fs")
const PizZip = require("pizzip")
const Docxtemplater = require("docxtemplater")

function generateDoc(templatePath, data, output) {

 const content = fs.readFileSync(templatePath)

 const zip = new PizZip(content)

 const doc = new Docxtemplater(zip, {
  paragraphLoop: true,
  linebreaks: true
 })

 doc.setData(data)

 try {
  doc.render()
 } catch (error) {
  console.error(error)
 }

 const buffer = doc.getZip().generate({
  type: "nodebuffer"
 })

 fs.writeFileSync(output, buffer)
}

module.exports = generateDoc
