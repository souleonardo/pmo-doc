
import { useState } from "react"

export default function Abertura(){

 const [form,setForm] = useState({})

 const generate = async ()=>{

  await window.api.generateDocument(
   "termo_abertura",
   form
  )

  alert("Documento gerado!")
 }

 return(

  <div>

   <h2>Termo de Abertura</h2>

   <input
    placeholder="Projeto"
    onChange={e=>setForm({...form,projeto:e.target.value})}
   />

   <input
    placeholder="Sponsor"
    onChange={e=>setForm({...form,sponsor:e.target.value})}
   />

   <input
    placeholder="Gerente"
    onChange={e=>setForm({...form,gerente:e.target.value})}
   />

   <textarea
    placeholder="Objetivo"
    onChange={e=>setForm({...form,objetivo:e.target.value})}
   />

   <button onClick={generate}>
    Gerar Documento
   </button>

  </div>

 )
}
