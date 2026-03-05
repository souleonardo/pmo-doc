
import { useState } from "react"

import Home from "./pages/Home"
import Abertura from "./pages/Abertura"
import Encerramento from "./pages/Encerramento"
import PreImplantacao from "./pages/PreImplantacao"

export default function App(){

 const [page,setPage] = useState("home")

 if(page==="abertura") return <Abertura/>
 if(page==="encerramento") return <Encerramento/>
 if(page==="pre") return <PreImplantacao/>

 return <Home setPage={setPage}/>
}
