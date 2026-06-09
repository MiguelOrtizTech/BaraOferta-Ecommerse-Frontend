import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { ShippingAddressInsertDTO } from "../types/shippingAddress.types";
import { addShippingAddress } from "../services/shippingAddressService";
import { useAuth } from "../hooks/AuthContext";
import { toast } from "react-toastify";
import { fetchGeoData } from "../services/geoNameAPIService";
import type { GeoNameAPI } from "../types/geoName.type";
import ShippingAddressForm from "../components/ShipppingAddressForm";

const AddShippingAddress: React.FC = () => {
  const navigate = useNavigate();
  const { token } = useAuth();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<ShippingAddressInsertDTO>({
    addressLine1: "",
    addressLine2: "",
    ZipCode: "",
    city: "",
    country: "",
    neighborhood: "",
    mainAddress: true,
  });

  const [colonias, setColonias] = useState<string[]>([]);

  const handleZipBlur = async () => {

    if (form.ZipCode.length === 5) {
        setLoading(true)
      try {
        const data: GeoNameAPI[] = await fetchGeoData(form.ZipCode);

        if (data.length > 0) {
          setForm((prev) => ({
            ...prev,
            city: data[0].adminName2 || data[0].adminName3 || "",
            country: data[0].adminName1 || "",
            Neighborhood: data[0].placeName,
          }));

          const coloniaNames = [...new Set(data.map((d) => d.placeName))];
          setColonias(coloniaNames);
        } else {
          toast.warning("No se encontraron resultados para este código postal.");
        }
      } catch (error) {
        toast.error("Error al obtener datos geográficos.");
      }
      finally{
        setLoading(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    try {
      await addShippingAddress(form, token);
      toast.success("Dirección registrada con éxito.");
      navigate("/directions");
    } catch (err: any) {
      toast.error(err?.response?.data || "Error al registrar la dirección");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="min-h-screen bg-gray-100 pt-16 px-4 w-full max-w-2xl">
        <ShippingAddressForm
            form={form}
            setForm={setForm}
            onSubmit={handleSubmit}
            loading={loading}
            colonias={colonias}
            setColonias={setColonias}
            title="Agregar una dirección"
            submitText="Agregar Dirección"
            handleZipBlur={handleZipBlur}
        />

      </div>
    </div>
  );
};

export default AddShippingAddress;
