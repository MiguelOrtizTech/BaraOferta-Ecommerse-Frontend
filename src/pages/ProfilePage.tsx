import React, { useEffect, useState } from "react";
import {
  Check,
  X,
  UserIcon,
  MailIcon,
  PhoneIcon,
  IdCardIcon,
  PencilIcon,
  LockIcon,
  ShoppingBag,
  MapIcon,
  LogOut,
} from "lucide-react";
import { getProfile, updateProfile, updateEmail } from "../services/applicationUserService";
import type { ApplicationUserDTO } from "../types/applicationUser.types";
import { useAuth } from "../hooks/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

// ProfileItem component handles display and inline editing of a single profile field
const ProfileItem = ({
  icon,
  title,
  value,
  buttonText,
  action,
  goTo,
  fieldKey,
  user,
  onRefresh,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  buttonText?: string;
  action?: () => void;
  goTo?: () => void;
  fieldKey?: "fullName" | "email" | "phoneNumber" | "password";
  user: ApplicationUserDTO;
  onRefresh: () => void;
}) => {
  const [editInputs, setEditInputs] = useState(false);
  const { token } = useAuth();
  const [inputValue, setInputValue] = useState(value);

  const handleEditInput = () => {
    setEditInputs(!editInputs);
    setInputValue(value);
  };

  const updateField = async () => {
    if (!token || !fieldKey) return;
    try {
      const payload: Partial<ApplicationUserDTO> = {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        phoneNumber: user.phoneNumber,
      };
      if (fieldKey === "email" || fieldKey === "password") {
        toast.info("Revisa tu correo para continuar la actualización.");
        if(fieldKey === "email"){
          try {
            await updateEmail(inputValue, user.id, token);
            toast.success("Se ha enviado un correo de confirmación al nuevo email");
          } catch (error: any) {
            toast.error("Ha ocurrido un error: "+ error);
          }
          
        
        }
        setEditInputs(false);
        return;
      }
      // override only edited field
      payload[fieldKey] = inputValue;

      await updateProfile(payload, token);
      toast.success("Campo actualizado correctamente");
      setEditInputs(false);
      onRefresh();
    } catch (error: any) {
      toast.error("Ocurrió un error: " + (error.message || error));
    }
  };

  return (
    <div className="flex gap-4 py-5">
      <div className="w-1/4 flex items-center justify-center">{icon}</div>
      <div className="w-1/2">
        <h2 className="text-sm font-medium text-gray-800">{title}</h2>
        {editInputs ? (
          fieldKey === "email" || fieldKey === "password" ? (
            <>
              <h3 className="text-sm text-gray-700 mt-2">
                Se enviará un correo a tu cuenta para continuar con la modificación de tu {fieldKey === "email" ? "correo electrónico" : "contraseña"}.
              </h3>
              {fieldKey === "email" ? (
                <>
                <input type="text" 
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ingresa el nuevo email"  
                className="py-1 px-3 mt-2 text-sm border border-blue-200 rounded-lg w-full"/>
                <button
                onClick={updateField}
                className="px-6 py-1 mt-2 text-sm bg-green-100 border border-green-600 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition"
              >
                Enviar
              </button>
              </>
              )
                :
                <button
                onClick={updateField}
                className="px-6 py-1 mt-2 text-sm bg-green-100 border border-green-600 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition"
              >
                Enviar
              </button>
              }
              
            </>
          ) : (
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="py-1 px-3 mt-2 text-sm border border-blue-200 rounded-lg w-full"
              />
              <button
                onClick={updateField}
                className="px-2 mt-2 text-sm bg-green-100 border border-green-600 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition"
              >
                <Check className="w-4 h-4" />
              </button>
            </div>
          )
        ) : (
          <h3 className="text-sm text-gray-600">{value}</h3>
        )}
      </div>
      <div className="w-1/4 flex items-center justify-center">
        {buttonText ? (
          goTo ? (
            <button
              className="px-3 py-1 rounded-lg border border-blue-600 bg-blue-100 text-blue-600 text-sm hover:bg-blue-600 hover:text-white transition"
              onClick={goTo}
            >
              {buttonText}
            </button>
          ) : (
            <button
              className="px-3 py-1 rounded-lg border border-blue-600 bg-blue-100 text-blue-600 text-sm hover:bg-blue-600 hover:text-white transition"
              onClick={action}
            >
              {buttonText}
            </button>
          )
        ) : (
          <button
            className="w-8 h-8 rounded-full border border-blue-600 bg-blue-100 flex items-center justify-center hover:bg-blue-300"
            onClick={handleEditInput}
          >
            {editInputs ? <X className="w-4 h-4 text-blue-600" /> : <PencilIcon className="w-4 h-4 text-blue-600" />}
          </button>
        )}
      </div>
    </div>
  );
};

const Profile: React.FC = () => {
  const [user, setUser] = useState<ApplicationUserDTO | null>(null);
  const [refresh, setRefresh] = useState(false);
  const { logout, token } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleNavigate = (navigation: string) => {
    navigate(`/${navigation}`);
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        if (!token) return;
        const response = await getProfile(token);
        setUser(response);
      } catch (err) {
        console.error("Error al obtener perfil:", err);
      }
    };

    fetchProfile();
  }, [token, refresh]);

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="text-gray-500">Cargando perfil...</span>
      </div>
    );
  }

  const initials = user.fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const triggerRefresh = () => setRefresh((prev) => !prev);

  return (
    <div className="flex justify-center items-start min-h-screen bg-gray-100 py-10">
      <div className="bg-white px-6 py-8 w-full max-w-3xl rounded-lg shadow-sm divide-y divide-gray-200">
        <div className="flex gap-6 items-center pb-6">
          <div className="w-28 h-28 rounded-full bg-gray-200 flex items-center justify-center text-4xl font-semibold">
            {initials}
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gray-800">
              <UserIcon className="w-5 h-5 text-indigo-600" />
              <h2 className="font-bold text-base">{user.fullName}</h2>
            </div>
            <div className="flex items-center gap-2">
              <MailIcon className="w-5 h-5 text-indigo-600" />
              <span className="text-sm text-gray-700">{user.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <PhoneIcon className="w-5 h-5 text-indigo-600" />
              <span className="text-sm text-gray-700">{user.phoneNumber ?? "No especificado"}</span>
            </div>
          </div>
        </div>

        {/* Editable fields */}
        <ProfileItem
          icon={<IdCardIcon className="w-8 h-8 text-indigo-600" />}
          title="Nombre completo"
          value={user.fullName}
          fieldKey="fullName"
          user={user}
          onRefresh={triggerRefresh}
        />
        <ProfileItem
          icon={<MailIcon className="w-8 h-8 text-indigo-600" />}
          title="Correo electrónico"
          value={user.email}
          fieldKey="email"
          user={user}
          onRefresh={triggerRefresh}
        />
        <ProfileItem
          icon={<PhoneIcon className="w-8 h-8 text-indigo-600" />}
          title="Teléfono"
          value={user.phoneNumber ?? "No especificado"}
          fieldKey="phoneNumber"
          user={user}
          onRefresh={triggerRefresh}
        />
        <ProfileItem
          icon={<LockIcon className="w-8 h-8 text-indigo-600" />}
          title="Contraseña"
          value="***********"
          fieldKey="password"
          user={user}
          onRefresh={triggerRefresh}
        />

        <ProfileItem
          icon={<ShoppingBag className="w-8 h-8 text-indigo-600" />}
          title="Compras"
          value="Ver mis compras"
          buttonText="Ir a mis compras"
          user={user}
          onRefresh={triggerRefresh}
        />
        <ProfileItem
          icon={<MapIcon className="w-8 h-8 text-indigo-600" />}
          title="Direcciones"
          value="Ver mis direcciones de entrega"
          buttonText="Ir a mis direcciones"
          goTo={() => handleNavigate("directions")}
          user={user}
          onRefresh={triggerRefresh}
        />
        <ProfileItem
          icon={<LogOut className="w-8 h-8 text-indigo-600" />}
          title="Salir"
          value="Cerrar sesión en mi cuenta"
          buttonText="Cerrar sesión"
          action={handleLogout}
          user={user}
          onRefresh={triggerRefresh}
        />
      </div>
    </div>
  );
};

export default Profile;
