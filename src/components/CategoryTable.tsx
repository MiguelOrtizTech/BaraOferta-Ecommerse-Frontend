import type { CategoryDTO } from "../types/category.types";

interface Props {
  categories: CategoryDTO[] | null;
  onDelete: (category: CategoryDTO) => void;
  onEdit: (category: CategoryDTO) => void;
}

export default function CategoryTable({ categories, onDelete, onEdit }: Props) {
  console.log(categories);

  return (
    <div className="overflow-x-auto rounded-lg shadow">
      <table className="min-w-full bg-white">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-3">Nombre</th>
            <th className="p-3 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {(!categories || categories.length === 0) ? (
            <tr>
              <td colSpan={2} className="p-3 text-center text-gray-500">
                No hay categorías disponibles.
              </td>
            </tr>
          ) : (
            categories.map((category) => (
              <tr key={category.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{category.name}</td>
                <td className="p-3 text-center">
                  <button
                    className="text-blue-600 hover:underline mr-2"
                    onClick={() => onEdit(category)}
                  >
                    Editar
                  </button>
                  <button
                    className="text-red-600 hover:underline"
                    onClick={() => onDelete(category)}
                  >
                    Borrar
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
