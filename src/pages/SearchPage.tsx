import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchResults from '../components/SearchResults';
import type { ProductDTO } from '../types/product.types';
import { getProductsPaginatedWithCategory } from '../services/productService';
import Pagination from '../components/Pagination';

const SearchPage: React.FC = () => {
  const [params] = useSearchParams();
  const query = params.get('generalFilter') ?? '';
  const [products, setProducts] = useState<ProductDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [pageNumber, setPageNumber] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      try {
        const results = await getProductsPaginatedWithCategory(pageNumber, pageSize, query);
        setProducts(results.data); // items del paginado
        setTotalPages(results.totalPages || 1);
      } catch (error) {
        console.error('Error al buscar productos:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    if (query.trim()) {
      fetchResults();
    } else {
      setProducts([]);
      setLoading(false);
    }
  }, [query, pageNumber]);


  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">
        Resultados de búsqueda para: <span className="text-blue-600">{query}</span>
      </h1>
      {loading ? (
        <p className="text-center text-gray-500">Cargando...</p>
      ) : (
        <SearchResults products={products} />
      )}
        <Pagination
            currentPage={pageNumber}
            totalPages={totalPages}
            onPageChange={setPageNumber}
        />

    </div>

  );
};

export default SearchPage;
