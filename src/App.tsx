import './App.css';
import NavBar from './components/NavBar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/ReactToastify.css';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/loginPage';
import Home from './pages/homePage';
import Register from './pages/registerPage';
import Configuracion from './pages/configurationPage';
import ProductAdminPage from './pages/Admin/ProductAdminPage';
import CategoryAdminPage from './pages/Admin/CategoryAdminPage';
import ConfirmedEmail from './pages/confirmedAccountpage';
import SearchPage from './pages/SearchPage';    
import { useAuth } from './hooks/AuthContext';
import AddShippingAddress from './pages/AddShippingAddressPage';
import Profile from './pages/ProfilePage';
import ShippingAddress from './pages/shippingAddressPage';
import EditShippingAddress from './pages/editShippingAddressPage';

function App() {
  const { isAuthenticated, role } = useAuth();

  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/confirm-email" element={<ConfirmedEmail />} />
        {isAuthenticated && (
          <Route path="/add-shipping-address" element={<AddShippingAddress />} />
        )}
        {isAuthenticated && (
          <Route path="/profile" element={<Profile />} />
        )}
        {isAuthenticated && (
          <Route path="/directions" element={<ShippingAddress />} />
        )}
        {isAuthenticated && (
          <Route path="/edit-address" element={<EditShippingAddress />} />
        )}
        <Route path="/search" element={<SearchPage />} />

        {isAuthenticated && role === "Admin" && (
          <Route path="/configuration" element={<Configuracion />} />
        )}
        {isAuthenticated && role === "Admin" && (
          <Route path="/admin/productos" element={<ProductAdminPage />} />
        )}
        {isAuthenticated && role === "Admin" && (
          <Route path="/admin/categorias" element={<CategoryAdminPage />} />
        )}
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  );
}

export default App;
