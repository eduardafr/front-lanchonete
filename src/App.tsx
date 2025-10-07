import Home from './pages/Home'
import { Routes, Route} from "react-router-dom"
import './App.css'
import Register from './pages/Register'
import Login from './pages/Login'
import { useAuth } from './hooks/useAuth'
import Perfil from './pages/Perfil'
import Produtos from './pages/Produtos'
import CadastroProduto from './pages/CadastroProduto'

function App() {
  const {user, login} = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/cadastro" element={<Register/>} />
      <Route path="/login" element={<Login loginFn={login}/>} />
      <Route path='/perfil' element={<Perfil />} />
      <Route path='/produtos' element={<Produtos user={user}/>} />
      <Route path='/produtos/cadastro' element={<CadastroProduto user={user}/>} />
    </Routes>
  )
}

export default App
