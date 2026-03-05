
export default function Home({setPage}){

 return(

  <div>

   <h1>Gerador de Documentos PMO</h1>

   <button onClick={()=>setPage("abertura")}>
    Termo de Abertura
   </button>

   <button onClick={()=>setPage("pre")}>
    Pré-Implantação
   </button>

   <button onClick={()=>setPage("encerramento")}>
    Encerramento
   </button>

  </div>

 )
}
