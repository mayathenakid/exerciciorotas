import { BrowserRouter, Route, Routes } from "react-router-dom"
import Empresa from "../src/pages/Empresa"
import Home from "../src/pages/Home"
import Produtos from "../src/pages/Produtos"
import Contato from "../src/pages/Contato"
import Menu from "../src/components/Menu"
import Footer from "../src/components/Footer"

function App() {

  return (
    <>
    <BrowserRouter>
    <Menu/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/produtos" element={<Produtos/>}/>
      <Route path="/empresa" element={<Empresa/>}/>
      <Route path="/contato" element={<Contato/>}/>
     </Routes>
     <Footer/>
     </BrowserRouter>
     
    </>
  )
}

export default App
