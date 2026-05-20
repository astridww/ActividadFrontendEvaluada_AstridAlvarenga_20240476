// Aquí se asignan las rutas a los componentes o pages que creamos
import { BrowserRouter as Router, Routes, Route } from 'react-router' // Importamos el router y los componentes necesarios para definir rutas.

import Home from './pages/Home' //Página que carga luego de iniciar sesión
import Login from './pages/Login' //Página de login, inicio de sesión
import Products from './pages/Product' //Página donde cargan todos los productos

function App() {
  return (
    <>
      <Router>
        <Routes>
          {/* Ruta para la pagina del login */}
          <Route path='/' element={<Login />}/>
          {/* Ruta para la pagina principal, solo se puede ingresar o es accesible luego del inicio de sesión */}
          <Route path='/home' element={<Home />}/>
          {/* Ruta para la pagina de productos*/}
          <Route path='/products' element={<Products />}/>
        </Routes>
      </Router>
    </>
  )
}

export default App
