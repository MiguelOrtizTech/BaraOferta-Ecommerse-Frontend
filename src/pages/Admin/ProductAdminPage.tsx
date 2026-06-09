import { useEffect, useState } from "react";
import {
  getProductsPaginatedWithCategory,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../../services/productService";
import type {
  ProductDeleteDTO,
  ProductDTO,
  ProductInsertDTO,
} from "../../types/product.types";
import { useAuth } from "../../hooks/AuthContext";
import ProductTable from "../../components/ProductTable";
import Pagination from "../../components/Pagination";
import ProductFormModal from "../../components/ProductFormModal";
import { useNavigate } from "react-router-dom";


export default function ProductAdminPage() {
  const [products, setProducts] = useState<ProductDTO[]>([]);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductDTO | null>(null);
  const { token, logout } = useAuth();

  const navigate = useNavigate();

  const fetchProducts = async () => {
    const res = await getProductsPaginatedWithCategory(pageNumber, 10);
    setProducts(res.data || []);
    setTotalPages(res.totalPages || 1);
  };

  const handleDelete = async (product: ProductDTO) => {
    if (!token) return;
    try{
      const dto: ProductDeleteDTO = {
        id: product.id,
        rowVersion: product.rowVersion,
        isActive: false,
      }
      await deleteProduct(dto, token);
      fetchProducts();
    }
    catch(error){
    }

  };

  const handleNavigation = () =>{
    navigate('/login');
  }
  const handleAddOrUpdate = async (data: ProductInsertDTO | ProductDTO) => {
    
    if(!token){
      return;
    }
    if("id" in data){
      await updateProduct(data, token, logout, handleNavigation);
    }
    else{
      await addProduct(data, token);
    }

    fetchProducts();
  }

  const handleEdit = (product: ProductDTO) => {
    setSelectedProduct(product);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setSelectedProduct(null);
  };

  useEffect(() => {
    fetchProducts();
  }, [pageNumber]);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Administrar Productos</h2>
        <button
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          onClick={() => {
            setSelectedProduct(null); 
            setIsFormOpen(true);
          }}
        >
          Agregar Producto
        </button>
      </div>

      <ProductTable
        products={products}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Pagination
        currentPage={pageNumber}
        totalPages={totalPages}
        onPageChange={setPageNumber}
      />

      <ProductFormModal
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSave={
          handleAddOrUpdate
        }
        productToEdit={selectedProduct} 
      />
    </div>
  );
}
