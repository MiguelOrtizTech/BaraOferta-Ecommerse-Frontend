import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Image, MessageCircle, Package, Tags } from 'lucide-react';

const Configuracion: React.FC = () => {
  const navigate = useNavigate();

  const cards = [
    {
      title: 'Productos',
      description: 'Administra todos los productos disponibles.',
      action: () => navigate('/admin/productos'),
      icon: Package,
    },
    {
      title: 'Categorías',
      description: 'Agrega o edita las categorías de productos.',
      action: () => navigate('/admin/categorias'),
      icon: Tags,
    },
    {
      title: 'Carrusel',
      description: 'Gestiona las imágenes del carrusel principal.',
      action: () => navigate('/admin/carrusel'),
      icon: Image,
    },
    {
      title: 'Comentarios',
      description: 'Gestiona los comentarios para asegurar una comunidad sana.',
      action: () => navigate('/admin/carrusel'),
      icon: MessageCircle,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6 pt-24">
      <h1 className="text-3xl font-bold mb-8 text-center">Panel de Configuración</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {cards.map((card, index) => {
            const Icon = card.icon;
            return (
                <div
                key={index}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition cursor-pointer flex flex-col items-start"
                onClick={card.action}
                >
                <Icon className="w-8 h-8 text-blue-600 mb-4" />
                <h2 className="text-xl font-semibold mb-2">{card.title}</h2>
                <p className="text-gray-600">{card.description}</p>
                </div>
            );
            })}

      </div>
    </div>
  );
};

export default Configuracion;
