import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { useState, useEffect } from "react";
import type { CategoryDTO, CategoryInsertDTO } from "../types/category.types";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: CategoryInsertDTO | CategoryDTO) => Promise<void>;
  categoryToEdit?: CategoryDTO | null;
}

export default function CategoryFormModal({
  isOpen,
  onClose,
  onSave,
  categoryToEdit,
}: Props) {
  const [formData, setFormData] = useState<CategoryInsertDTO>({ Name: "" });

  useEffect(() => {
    if (categoryToEdit) {
      setFormData({ Name: categoryToEdit.name });
    } else {
      setFormData({ Name: "" });
    }
  }, [categoryToEdit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ Name: e.target.value });
  };

  const handleSubmit = async () => {
    if (!formData.Name.trim()) {
      alert("El nombre es obligatorio.");
      return;
    }

    try {
      if (categoryToEdit) {
        await onSave({ ...categoryToEdit, Name: formData.Name });
      } else {
        await onSave(formData);
      }

      onClose(); // solo se cierra el modal si el guardado fue exitoso
    } catch (error) {
      console.error("Error al guardar la categoría:", error);
      alert(error);
    }
  };

  if (!isOpen) return null;

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center"
    >
      <div className="fixed inset-0 bg-black opacity-30" />
      <DialogPanel className="bg-white rounded-lg p-6 z-50 w-full max-w-sm">
        <DialogTitle className="text-xl font-bold mb-4">
          {categoryToEdit ? "Editar Categoría" : "Agregar Categoría"}
        </DialogTitle>
        <input
          type="text"
          value={formData.Name}
          onChange={handleChange}
          placeholder="Nombre"
          className="w-full border p-2 rounded mb-4"
        />
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded hover:bg-gray-100"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Guardar
          </button>
        </div>
      </DialogPanel>
    </Dialog>
  );
}
