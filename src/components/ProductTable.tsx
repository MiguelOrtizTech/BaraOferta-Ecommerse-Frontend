import type { ProductDTO } from "../types/product.types";
import { TrashIcon, PencilIcon } from "lucide-react";

interface Props {
  products: ProductDTO[];
  onEdit: (product: ProductDTO) => void;
  onDelete: (product: ProductDTO) => void;
}

export default function ProductTable({ products, onEdit, onDelete }: Props) {
  return (
    <div className="overflow-x-auto rounded-lg shadow">
      <table className="min-w-full bg-white">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-3">Nombre</th>
            <th className="p-3">Precio</th>
            <th className="p-3">Stock</th>
            <th className="p-3">Categoría</th>
            <th className="p-3 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id} className="border-b hover:bg-gray-50">
              <td className="p-3">{product.name}</td>
              <td className="p-3">${product.price}</td>
              <td className="p-3">{product.stock} piezas</td>
              <td className="p-3">{product.categoryDTO?.name}</td>
              <td className="p-3 text-center space-x-2">
                <button
                  className="w-8 h-8 rounded-full bg-blue-100 border border-blue-600 text-blue-600 hover:bg-blue-300"
                  onClick={() => onEdit(product)}
                >
                  <PencilIcon className="w-4 h-4 text-blue-600 m-auto"/>
                </button>
                <button
                  className="w-8 h-8 rounded-full bg-red-100 border border-red-600 text-red-600 hover:bg-red-300"
                  onClick={() => onDelete(product)}
                >
                  <TrashIcon className="w-4 h-4 text-red-600 m-auto"/>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
