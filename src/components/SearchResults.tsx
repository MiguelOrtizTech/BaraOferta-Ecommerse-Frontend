import React from 'react';
import { ShoppingCart } from 'lucide-react';
import type { ProductDTO } from '../types/product.types';

interface Props {
  products?: ProductDTO[] | null; 
}

const SearchResults: React.FC<Props> = ({ products }) => {
  if (!products || products.length === 0) {
    return <p className="text-center text-gray-500">No se encontraron productos.</p>;
  }

  return (
    <div className="space-y-4 mt-6">
      {products.map(product => (
        <div
          key={product.id}
          className="flex bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition"
        >
          <img
            src={product.imageUrl ?? '/placeholder.png'}
            alt={product.name ?? 'Producto sin nombre'}
            className="w-40 h-40 object-cover flex-shrink-0"
          />
          <div className="p-4 flex flex-col justify-between flex-1">
            <div>
              <h2 className="text-xl font-semibold text-gray-800">{product.name ?? 'Sin nombre'}</h2>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">{product.description ?? ''}</p>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xl font-bold text-blue-600">
                ${product.price?.toFixed(2) ?? '0.00'}
              </span>
              <div className="flex space-x-2">
                <button className="px-4 py-2 text-sm font-medium text-blue-600 border border-blue-600 rounded hover:bg-blue-600 hover:text-white transition">
                  Ver más
                </button>
                <button className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                  <ShoppingCart size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SearchResults;
