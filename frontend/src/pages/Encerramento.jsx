
import { useState } from "react"

export default function Encerramento(){

 const [form,setForm] = useState({})

 const generate = async ()=>{

  await window.api.generateDocument(
   "termo_encerramento",
   form
  )

  alert("Documento gerado!")
 }

 return(

  <div>

   <h2>Encerramento do Projeto</h2>

   <input
    placeholder="Projeto"
    onChange={e=>setForm({...form,projeto:e.target.value})}
   />

   <textarea
    placeholder="Resultados"
    onChange={e=>setForm({...form,resultados:e.target.value})}
   />

   <button onClick={generate}>
    Gerar Documento
   </button>

  </div>

 )
}
