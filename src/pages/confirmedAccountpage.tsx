import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

const ConfirmedEmail: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

  useEffect(() => {
    const userId = searchParams.get("Id");
    const token = searchParams.get("token");

    const confirmEmail = async () => {
      if (!userId || !token) {
        setStatus("error");
        return;
      }

      try {
        const res = await fetch(`https://localhost:7284/api/Auth/confirm-email?Id=${userId}&token=${encodeURIComponent(token)}`, {
          method: "GET"
        });

        if (res.ok) {
          setStatus("success");
        } else {
          setStatus("error");
        }
      } catch (error) {
        setStatus("error");
      }
    };

    confirmEmail();
  }, [searchParams]);

  if (status === "loading") {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg">Confirmando tu correo...</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex justify-center items-center text-center h-screen bg-red-100">
        <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
          <h2 className="text-2xl font-bold mb-4 text-red-700">Error</h2>
          <p className="mb-4">Ocurrió un error al confirmar tu cuenta. El enlace puede ser inválido o ya fue usado.</p>
          <button
            onClick={() => navigate("/")}
            className="text-md mt-4 px-5 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center text-center h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center text-blue-700">Bara Oferta</h2>
        <p className="mb-4 text-center">¡Tu cuenta ha sido confirmada exitosamente!</p>
        <p className="mb-10 text-center">Da clic en el botón de abajo para iniciar sesión</p>
        <a
          href="/login"
          className="text-md mb-4 px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Iniciar sesión
        </a>
      </div>
    </div>
  );
};

export default ConfirmedEmail;
