import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/AuthContext';
import { EyeIcon, EyeClosedIcon } from 'lucide-react';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const {login} = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('https://localhost:7284/api/Auth/login', {
        email,
        password
      });

      const token = response.data.token;
      login(token);
      toast.success('Inicio de sesión exitoso');
      navigate("/")

    } catch (error: any) {
      toast.error('Inicio de sesión fallido');
      console.error(error.response?.data || error.message);
    }
    finally{
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Iniciar Sesión</h2>

        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Correo electrónico"
          className="w-full p-2 pr-10 border border-gray-300 rounded mb-4"
          required
        />
        <div className='relative mb-4' >
          <input
            type= {showPassword ? 'text' : 'password'}
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Contraseña"
            className="w-full p-2 pr-10 border border-gray-300 rounded"
            required
          />
          <button
            type="button"
            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
            onClick={() => setShowPassword(!showPassword)}
            className="absolute top-1/2 right-2 transform -translate-y-1/2 text-gray-500"
          >
            {showPassword ? <EyeClosedIcon size={20}/> : <EyeIcon size={20}/>}
          </button>
        </div>
        

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {loading ? 'Iniciando Sesion...' : 'Iniciar Sesion'}
        </button>
      </form>
    </div>
  );
};

export default Login;
