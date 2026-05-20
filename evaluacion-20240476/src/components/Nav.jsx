// Nav.jsx define la barra de navegación visible en las páginas autenticadas.
import { Link } from 'react-router' // Link permite navegación interna sin recargar la página.

const Nav = () => {
  return (
    <nav className="bg-indigo-600 text-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="text-lg font-bold">La tiendita de Astrid Alvarenga</div>

        {/* Se usa una lista horizontal para los enlaces de navegación. */}
        <ul className="flex space-x-4">
          <li>
            <Link to="/home" className="hover:text-gray-200">
              Inicio
            </Link>
          </li>
          <li>
            <Link to="/products" className="hover:text-gray-200">
              Productos
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Nav;
