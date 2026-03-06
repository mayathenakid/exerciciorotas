import { Route, Routes } from "react-router-dom"
import Empresa from "../src/pages/Empresa"
import Home from "../src/pages/Home"
import Produtos from "../src/pages/Produtos"
import Contato from "../src/pages/Contato"

function App() {

  return (
    <>
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/produtos" element={<Produtos/>}/>
      <Route path="/empresa" element={<Empresa/>}/>
      <Route path="/contato" element={<Contato/>}/>
     </Routes>
    </>
  )
}

export default App
