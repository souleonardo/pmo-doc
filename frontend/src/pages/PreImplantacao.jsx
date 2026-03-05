
import { useState } from "react"

export default function PreImplantacao(){

 const [form,setForm] = useState({})

 const generate = async ()=>{

  await window.api.generateDocument(
   "termo_pre_implantacao",
   form
  )

  alert("Documento gerado!")
 }

 return(

  <div>

   <h2>Pré-Implantação</h2>

   <input
    placeholder="Projeto"
    onChange={e=>setForm({...form,projeto:e.target.value})}
   />

   <textarea
    placeholder="Checklist Técnico"
    onChange={e=>setForm({...form,checklist:e.target.value})}
   />

   <button onClick={generate}>
    Gerar Documento
   </button>

  </div>

 )
}
