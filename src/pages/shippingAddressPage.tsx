import React, { useEffect, useState } from "react";
import { PlusCircleIcon } from "lucide-react";
import ShippingAddressItem from "../components/ShippingAddressItem";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/AuthContext";
import { getPaginatedShippingAddress } from "../services/shippingAddressService";
import { toast } from "react-toastify";
import type { ShippingAddressDTO } from "../types/shippingAddress.types";
import type { PaginatedResponse } from "../services/paginated-response.types";

const ShippingAddress: React.FC = () => {
  const navigate = useNavigate();
  const { token } = useAuth();

  const [shippingAddresses, setShippingAddresses] = useState<PaginatedResponse<ShippingAddressDTO> | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 3;

  const fetchAddresses = async (page: number) => {
    try {
      if (!token) return;
      const response = await getPaginatedShippingAddress(page, pageSize, token);
      setShippingAddresses(response);
    } catch (err) {
      toast.error("Ocurrió un error al obtener las direcciones");
    }
  };

  useEffect(() => {
    fetchAddresses(currentPage);
  }, [currentPage]);

  const handleNavigate = () => {
    navigate("/add-shipping-address");
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (shippingAddresses && currentPage < shippingAddresses.totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 py-10 px-4">
      <div className="w-full max-w-3xl">
        {/* Encabezado */}
        <div className="bg-white px-6 py-8 rounded-lg shadow-sm mb-4">
          <h2 className="text-blue-600 text-xl font-bold mb-2">Mis direcciones</h2>
          <p className="text-gray-700 text-sm mb-4">
            Agrega una o varias direcciones de entrega. Puedes seleccionar la que prefieras como predeterminada.
          </p>
          <div className="flex justify-end">
            <button
              className="bg-green-100 flex items-center gap-2 px-4 py-2 border border-green-600 text-green-600 rounded-lg text-sm hover:bg-green-600 hover:text-white transition"
              onClick={handleNavigate}
            >
              <PlusCircleIcon className="w-4 h-4" />
              Agregar dirección
            </button>
          </div>
        </div>

        {/* Lista de direcciones */}
        {shippingAddresses?.data.map((addr) => (
          <ShippingAddressItem
            key={addr.id}
            id={addr.id}
            address={addr.addressLine1}
            zipCode={addr.zipCode}
            neighborhood={addr.neighborhood}
            city={addr.city}
            country={addr.country}
            mainAddress={addr.mainAddress}
          />
        ))}

        {/* Paginación */}
        {shippingAddresses && shippingAddresses.totalPages > 1 && (
          <div className="mt-6 flex justify-center items-center gap-4">
            <button
              onClick={handlePrevious}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-lg border ${
                currentPage === 1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white text-blue-600 hover:bg-blue-50"
              }`}
            >
              Anterior
            </button>
            <span className="text-sm text-gray-700">
              Página <strong>{currentPage}</strong> de{" "}
              <strong>{shippingAddresses.totalPages}</strong>
            </span>
            <button
              onClick={handleNext}
              disabled={currentPage === shippingAddresses.totalPages}
              className={`px-4 py-2 rounded-lg border ${
                currentPage === shippingAddresses.totalPages
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-white text-blue-600 hover:bg-blue-50"
              }`}
            >
              Siguiente
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShippingAddress;
