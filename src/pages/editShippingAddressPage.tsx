import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

import { getShippingAddressId, updateShippingAddress } from "../services/shippingAddressService";
import { fetchGeoData } from "../services/geoNameAPIService";
import { useAuth } from "../hooks/AuthContext";

import ShippingAddressForm from "../components/ShipppingAddressForm";

import type { GeoNameAPI } from "../types/geoName.type";
import type { ShippingAddressDTO, ShippingAddressInsertDTO } from "../types/shippingAddress.types";

const EditShippingAddress: React.FC = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { token } = useAuth();
  const id = params.get("id");

  const [shippingAdd, setShippingAdd] = useState<ShippingAddressDTO | null>(null);
  const [form, setForm] = useState<ShippingAddressInsertDTO>({
    addressLine1: "",
    addressLine2: "",
    ZipCode: "",
    city: "",
    country: "",
    neighborhood: "",
    mainAddress: false,
  });
  const [colonias, setColonias] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Obtener dirección por ID
  useEffect(() => {
    const fetchData = async () => {
      if (!token || !id) return;

      try {
        const result = await getShippingAddressId(id, token);
        setShippingAdd(result);

        // Setear datos al formulario
        setForm({
          addressLine1: result.addressLine1,
          addressLine2: result.addressLine2,
          ZipCode: result.zipCode,
          city: result.city,
          country: result.country,
          neighborhood: result.neighborhood,
          mainAddress: result.mainAddress,
        });

        await loadGeoData(result.zipCode);
      } catch (error: any) {
        toast.error("Error al cargar dirección: " + (error.message || error));
      }
    };

    fetchData();
  }, [id, token]);

  const loadGeoData = async (zip: string) => {
    try {
      const data: GeoNameAPI[] = await fetchGeoData(zip);
      const coloniaNames = [...new Set(data.map((d) => d.placeName))];
      setColonias(coloniaNames);
    } catch (error) {
      toast.warning("No se pudo cargar la información geográfica.");
    }
  };

  const handleZipBlur = async () => {
    if (form.ZipCode.length !== 5) return;

    setLoading(true);
    try {
      const data: GeoNameAPI[] = await fetchGeoData(form.ZipCode);

      if (data.length > 0) {
        setForm((prev) => ({
          ...prev,
          city: data[0].adminName2 || data[0].adminName3 || "",
          country: data[0].adminName1 || "",
          neighborhood: data[0].placeName,
        }));

        const coloniaNames = [...new Set(data.map((d) => d.placeName))];
        setColonias(coloniaNames);
      } else {
        toast.warning("No se encontraron resultados para este código postal.");
      }
    } catch {
      toast.error("Error al obtener datos geográficos.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !id || !shippingAdd?.userId) return;

    const updatedAddress: ShippingAddressDTO = {
      id,
      userId: shippingAdd.userId,
      rowVersion: shippingAdd.rowVersion,
      addressLine1: form.addressLine1,
      addressLine2: form.addressLine2,
      zipCode: form.ZipCode,
      city: form.city,
      country: form.country,
      neighborhood: form.neighborhood,
      mainAddress: form.mainAddress,
    };

    try {
      await updateShippingAddress(updatedAddress, token);
      toast.success("Dirección actualizada con éxito.");
      navigate("/directions");
    } catch (err: any) {
      toast.error(err?.message || "Error al actualizar la dirección.");
    }
  };

  if (!shippingAdd) {
    return <p className="text-center pt-20 text-gray-500">Cargando dirección...</p>;
  }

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
          title="Editar la dirección"
          submitText="Editar Dirección"
          handleZipBlur={handleZipBlur}
        />
      </div>
    </div>
  );
};

export default EditShippingAddress;
