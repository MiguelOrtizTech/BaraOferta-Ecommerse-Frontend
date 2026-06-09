import React from 'react';
import { ShoppingCart } from 'lucide-react';
import type { ProductDTO } from '../types/product.types';


const ProductCard: React.FC<{ product: ProductDTO }> = ({ product }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform hover:scale-105">
      <img src={product.imageUrl} alt={product.name} className="w-full h-56 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
        <p className="text-blue-600 font-bold mt-2">${product.price.toFixed(2)}</p>
        
        <div className="mt-4 flex justify-between gap-2">
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
            <ShoppingCart size={18} />
            Añadir
          </button>
          <button className="px-4 py-2 text-md font-medium text-blue-600 border border-blue-600 rounded hover:bg-blue-600 hover:text-white transition">
            Ver más
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
