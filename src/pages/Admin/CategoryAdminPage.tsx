import { useEffect, useState } from "react";
import { getPaginatedCategories, addCategory, updateCategory, deleteCategory } from "../../services/categoryService";
import type { CategoryDTO, CategoryInsertDTO } from "../../types/category.types";
import CategoryTable from "../../components/CategoryTable";
import CategoryFormModal from "../../components/CategoryModal";
import { useAuth } from "../../hooks/AuthContext";

export default function CategoryAdminPage() {
  const { token } = useAuth();
  const [categories, setCategories] = useState<CategoryDTO[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [categoryToEdit, setCategoryToEdit] = useState<CategoryDTO | null>(null);

  const loadCategories = async () => {
    const result = await getPaginatedCategories();
    setCategories(result.data); 
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleAddOrUpdate = async (data: CategoryInsertDTO | CategoryDTO) => {
    if (!token) return;

    if ("id" in data) {
      await updateCategory(data, token);
    } else {
      await addCategory(data, token);
    }

    loadCategories();
  };

  const handleDelete = async (category: CategoryDTO) => {
    if (!token) return;
    await deleteCategory({ Id: category.id, IsActive: false }, token);
    loadCategories();
  };

  const handleEdit = (category: CategoryDTO) => {
    setCategoryToEdit(category);
    setIsModalOpen(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Administrar Categorías</h2>
        <button
          onClick={() => {
            setCategoryToEdit(null);
            setIsModalOpen(true);
          }}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          + Nueva Categoría
        </button>
      </div>

      <CategoryTable categories={categories} onDelete={handleDelete} onEdit={handleEdit} />

      <CategoryFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddOrUpdate}
        categoryToEdit={categoryToEdit}
      />
    </div>
  );
}
