import React from "react";
import type { ShippingAddressInsertDTO } from "../types/shippingAddress.types";
import { Link } from "react-router-dom";

interface Props {
  form: ShippingAddressInsertDTO;
  setForm: React.Dispatch<React.SetStateAction<ShippingAddressInsertDTO>>;
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
  colonias: string[];
  setColonias: React.Dispatch<React.SetStateAction<string[]>>;
  title: string;
  submitText: string;
  handleZipBlur: () => void;
}

const ShippingAddressForm: React.FC<Props> = ({
  form,
  setForm,
  onSubmit,
  loading,
  colonias,
  title,
  submitText,
  handleZipBlur
}) => {

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement;
    const { name, type, checked, value } = target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <form onSubmit={onSubmit} noValidate className="bg-white p-6 rounded-md shadow-md w-full max-w-2xl">
      <h2 className="my-4 text-2xl text-blue-600 font-bold">{title}</h2>
      <hr className="my-4" />
      <label className="block my-2 text-sm">Dirección de envío 1:</label>
      <input type="text" name="addressLine1" value={form.addressLine1} onChange={handleChange} className="w-full border p-2 rounded mt-1" />
      <label className="block my-2 text-sm">Dirección de envío 2: (opcional)</label>
      <input type="text" name="addressLine2" value={form.addressLine2} onChange={handleChange} className="w-full border p-2 rounded mt-1" />

      <div className="flex gap-4">
        <div className="w-1/2">
          <div className="flex gap-5">
            <label className="block my-2 text-sm">Código postal:</label>
            {loading && (
              <svg aria-hidden="true" className="w-4 h-4 my-2 text-gray-200 animate-spin text-blue-600 fill-blue-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                    <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
                </svg>
            )}
          </div>
          <input type="text" name="ZipCode" value={form.ZipCode} onChange={handleChange} onBlur={handleZipBlur} className="w-full border p-2 rounded mt-1" />
        </div>
        <div className="w-1/2">
          <label className="block my-2 text-sm">Colonia:</label>
          <select name="neighborhood" value={form.neighborhood} onChange={handleChange} className="w-full border p-2 rounded mt-1">
            <option value="">Selecciona una colonia</option>
            {colonias.map((col, idx) => (
              <option key={idx} value={col}>{col}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex gap-4">
        <div className="w-1/2">
          <label className="block my-2 text-sm">Ciudad:</label>
          <input type="text" name="city" value={form.city} onChange={handleChange} className="border p-2 w-full rounded mt-1" />
        </div>
        <div className="w-1/2">
          <label className="block my-2 text-sm">Estado:</label>
          <input type="text" name="country" value={form.country} onChange={handleChange} className="border p-2 w-full rounded mt-1" />
        </div>
      </div>

      <div className="flex gap-5 mt-5">
        <label className="block my-2 text-sm">Marcar como dirección principal:</label>
        <input type="checkbox" name="mainAddress" checked={form.mainAddress} onChange={handleChange} className="ml-10 border p-2 rounded mt-1" />
      </div>

      <div className="flex items-center justify-center mt-5 gap-6">
        <Link to="/directions" className="bg-red-100 px-10 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-600 hover:text-white">
          Cancelar
        </Link>
        
        <button type="submit" className="w-1/2 bg-blue-100 px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white">
          {submitText}
        </button>
      </div>
    </form>
  );
};

export default ShippingAddressForm;
