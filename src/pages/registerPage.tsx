import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../services/authService";
import type { RegisterDTO } from "../services/authService";
import { EyeIcon, EyeClosedIcon } from "lucide-react";
import { toast } from "react-toastify";

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<RegisterDTO>({
    fullName: "",
    email: "",
    password: "",
    passwordConfirm: "",
    phoneNumber: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [backendErrors, setBackendErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validateForm = (): boolean => {
    if (!form.fullName.trim()) {
      setError("El nombre completo es obligatorio");
      return false;
    }
    if (!form.email.trim()) {
      setError("El correo electrónico es obligatorio");
      return false;
    }
    if (!form.password) {
      setError("La contraseña es obligatoria");
      return false;
    }
    if (form.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return false;
    }
    if (form.password !== form.passwordConfirm) {
      setError("Las contraseñas no coinciden");
      return false;
    }
    if (!form.phoneNumber.trim()) {
      setError("El número de teléfono es obligatorio");
      return false;
    }
    setError(null);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setBackendErrors([]);
    try {
      await register(form);
      toast.success(
        "Registro exitoso, por favor confirma tu cuenta entrando al enlace enviado a tu correo electronico."
      );
      navigate("/login");
    } catch (err: any) {
      if (err.response?.status === 400 && Array.isArray(err.response.data)) {
        setBackendErrors(err.response.data.map((e: any) => e.description));
      } else {
        toast.error(err?.response.data || "Error al registrar el usuario");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Crear una cuenta
        </h2>

        {error && <p className="mb-4 text-red-600">{error}</p>}
        {backendErrors.length > 0 && (
          <ul className="mb-4 text-red-600 list-disc list-inside">
            {backendErrors.map((err, idx) => (
              <li key={idx}>{err}</li>
            ))}
          </ul>
        )}
        <label className="block mb-2 font-semibold">
          Nombre completo
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            className="w-full border p-2 rounded mt-1"
            required
          />
        </label>

        <label className="block mb-2 font-semibold">
          Correo electrónico
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border p-2 rounded mt-1"
            required
          />
        </label>

        <label className="block mb-2 font-semibold">
          Contraseña
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full border p-2 rounded mt-1 pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-1/2 right-2 transform -translate-y-1/2 text-gray-500"
            >
              {showPassword ? <EyeClosedIcon /> : <EyeIcon />}
            </button>
          </div>
        </label>

        <label className="block mb-2 font-semibold">
          Confirmar contraseña
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="passwordConfirm"
              value={form.passwordConfirm}
              onChange={handleChange}
              className="w-full border p-2 rounded mt-1 pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute top-1/2 right-2 transform -translate-y-1/2 text-gray-500"
            >
              {showConfirmPassword ? <EyeClosedIcon /> : <EyeIcon />}
            </button>
          </div>
        </label>

        <label className="block mb-4 font-semibold">
          Número de teléfono
          <input
            type="tel"
            name="phoneNumber"
            value={form.phoneNumber}
            onChange={handleChange}
            className="w-full border p-2 rounded mt-1"
            required
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {loading ? "Registrando..." : "Registrarse"}
        </button>
      </form>
    </div>
  );
};

export default Register;
