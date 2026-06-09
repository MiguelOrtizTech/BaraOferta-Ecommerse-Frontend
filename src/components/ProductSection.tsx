import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard';
import type { ProductDTO } from '../types/product.types';
import { getProductsPaginatedWithCategory } from '../services/productService';

const ProductSection: React.FC = () => {
  const [groupedProducts, setGroupedProducts] = useState<Record<string, ProductDTO[]>>({});

  const getProducts = async () => {
    const response = await getProductsPaginatedWithCategory(1, 8);
    const products: ProductDTO[] = response.data || [];

    const grouped = products.reduce((acc, product) => {
      const categoryName = product.categoryDTO?.name || 'Otros';
      if (!acc[categoryName]) acc[categoryName] = [];
      acc[categoryName].push(product);
      return acc;
    }, {} as Record<string, ProductDTO[]>);

    setGroupedProducts(grouped);
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <section className="py-12 px-4 bg-gray-100">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Nuestros Productos</h2>
      {Object.entries(groupedProducts).map(([category, products]) => (
        <div key={category} className="mb-12 max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Conoce nuestros <span className="text-blue-600">{category}</span>
          </h2>
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default ProductSection;
