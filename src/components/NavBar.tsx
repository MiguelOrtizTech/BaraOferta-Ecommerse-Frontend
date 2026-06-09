import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Search,
  UserIcon,
  HomeIcon,
  List,
  Settings,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/AuthContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { isAuthenticated, role } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);


  const handleSearch = () => {
    if (searchTerm.trim()) {
      navigate(`/search?generalFilter=${encodeURIComponent(searchTerm.trim())}`);
      setIsOpen(false);
    }
  };

  return (
    <nav className="bg-white shadow-md px-6 py-4 relative z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-600">
          BaraOferta
        </Link>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Abrir menú"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Desktop menu */}
        <ul className="hidden md:flex items-center gap-6">
          {/* Search */}
          <li className="flex items-center space-x-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Buscar productos..."
              className="px-3 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-300 w-64"
            />
            <button
              onClick={handleSearch}
              className="p-2 text-gray-600 hover:text-blue-600 transition"
              aria-label="Buscar"
            >
              <Search size={20} />
            </button>
          </li>

          {/* Links */}
          <li><Link to="/" className="text-gray-700 hover:text-blue-600 flex items-center justify-content gap-1"><HomeIcon className='w-4 h-4'/> Inicio</Link></li>
          <li><Link to="/categorias" className="text-gray-700 hover:text-blue-600 flex items-center justify-content gap-1"><List className='w-4 h-4'/> Categorías</Link></li>
          {isAuthenticated && role === 'Admin' && (
            <li><Link to="/configuration" className="text-gray-700 hover:text-blue-600 flex items-center justify-content gap-1"><Settings className='w-4 h-4'/> Configuración</Link></li>
          )}

          {/* Auth buttons */}
          {!isAuthenticated ? (
            <>
              <li>
                <Link
                  to="/register"
                  className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition"
                >
                  Registrarse
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                  Iniciar sesión
                </Link>
              </li>
            </>
          ) : (
            <>

              <li>
                <Link
                  to="/profile"
                  className="text-gray-700 hover:text-blue-600 flex items-center justify-content gap-1"
                >
                  <UserIcon className="w-4 h-4" />
                  Perfil
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile menu */}
      <div
        className={`md:hidden bg-white absolute top-full left-0 w-full z-50 overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col space-y-4 px-6 py-4">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Buscar productos..."
              className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-300"
            />
            <button
              onClick={handleSearch}
              className="p-2 text-gray-600 hover:text-blue-600"
              aria-label="Buscar"
            >
              <Search size={20} />
            </button>
          </div>
          <li><Link to="/" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-blue-600 flex items-center justify-content gap-1"><HomeIcon className='w-4 h-4'/> Inicio</Link></li>
          <li><Link to="/categorias" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-blue-600 flex items-center justify-content gap-1"><List className='w-4 h-4'/> Categorías</Link></li>
          {isAuthenticated && role === 'Admin' && (
            <li><Link to="/configuration" onClick={() => setIsOpen(false)} className="text-gray-700 hover:text-blue-600 flex items-center justify-content gap-1"><Settings className='w-4 h-4'/> Configuración</Link></li>
          )}
          {!isAuthenticated ? (
            <>
              <li><Link to="/register" onClick={() => setIsOpen(false)} className="text-blue-600 border border-blue-600 px-4 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition">Registrarse</Link></li>
              <li><Link to="/login" onClick={() => setIsOpen(false)} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">Iniciar sesión</Link></li>
            </>
          ) : (
            <>
             
              <li>
                <Link to="/profile" onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
                  <UserIcon className="w-5 h-5" />
                  Perfil
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
