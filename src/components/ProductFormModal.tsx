import { Dialog } from "@headlessui/react";
import { useEffect, useState } from "react";
import type { ProductDTO, ProductInsertDTO } from "../types/product.types";
import { getPaginatedCategories } from "../services/categoryService";
import { useAuth } from "../hooks/AuthContext";
import type { CategoryDTO } from "../types/category.types";
import { toast } from "react-toastify";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: ProductInsertDTO | ProductDTO) => Promise<void>;
  productToEdit?: ProductDTO | null;
}

export default function ProductFormModal({ isOpen, onClose, onSave, productToEdit }: Props) {
  const { token } = useAuth();

  const [formData, setFormData] = useState<ProductInsertDTO>({
    name: "",
    price: 0,
    description: "",
    categoryId: "",
    imageUrl: "",
    stock: 0,
  });

  const [categories, setCategories] = useState<CategoryDTO[]>([]);

  useEffect(()=> {
    if(productToEdit){
      setFormData({
        name: productToEdit.name,
        description: productToEdit.description,
        price: productToEdit.price,
        stock: productToEdit.stock,
        imageUrl: productToEdit.imageUrl,
        categoryId: productToEdit.categoryId
      })
    }
    else{
      setFormData({
        name: "",
        description: "",
        price: 0,
        stock: 0,
        imageUrl: "",
        categoryId: ""
      })
    }
  }, [productToEdit]);

  useEffect(() => {
    const fetchCategories = async () => {
      const result = await getPaginatedCategories();
      setCategories(result.data);
    };
    fetchCategories();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" || name === "stock" ? parseFloat(value) : value,

    }));
  };

  const handleSubmit = async () => {
    if (!token) return;

    // Validaciones básicas
    if (!formData.name.trim() || !formData.description.trim() || !formData.categoryId) {
      toast.error('Todos los campos obligatorios deben ser completados.')
      return;
    }
    if (formData.price <= 0 || formData.stock < 0) {
      toast.error('Precio y stock deben ser válidos.')

      return;
    }

    try {
      if(productToEdit){
        await onSave({ 
          ...productToEdit, 
          name: formData.name, 
          description: formData.description,
          stock: formData.stock,
          price: formData.price,
          imageUrl: formData.imageUrl,
          categoryId: formData.categoryId,
        })
      }else{
         await onSave(formData);
      }

      onClose();
    } catch (error) {
      console.error("Error al guardar producto:", error);
    }
  };

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black bg-opacity-30" aria-hidden="true" />

      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 z-50">
        <Dialog.Title className="text-xl font-bold mb-4">Agregar Producto</Dialog.Title>

        <div className="space-y-3">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Nombre del producto"
            className="w-full border p-2 rounded"
          />
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Descripción"
            className="w-full border p-2 rounded"
          />
          <input
            type="text"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            placeholder="URL de imagen del producto"
            className="w-full border p-2 rounded"
          />
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Precio"
            className="w-full border p-2 rounded"
          />
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            placeholder="Stock"
            className="w-full border p-2 rounded"
          />
          <select
            name="categoryId"
            value={formData.categoryId}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          >
            <option value="">Selecciona una categoría</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-end gap-2 mt-4">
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
      </div>
    </Dialog>
  );
}
