import { PencilIcon, HomeIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ShippingAddressItem = ({
  id,
  address,
  zipCode,
  neighborhood,
  city,
  country,
  mainAddress,
}: {
  id: string;
  address: string;
  zipCode: string;
  neighborhood: string;
  city: string;
  country: string;
  mainAddress?: boolean;
}) => {
  const navigate = useNavigate();

  const handleEdit = (id: string) => {
    navigate(`/edit-address?id=${id}`);
  };

  return (
    <div className="bg-white px-6 py-2 pb-4 w-full max-w-3xl rounded-lg shadow-sm mb-2">
      <div className="text-green-600 flex justify-end">
        {mainAddress && <p className="text-sm">¡Predeterminada!</p>}
      </div>
      <div className="flex justify-center items-center">
        <div className="w-1/4 flex justify-center items-center">
          <HomeIcon className="w-10 h-10 text-indigo-600" />
        </div>
        <div className="w-1/2">
          <h2 className="font-bold text-md mb-2">{address}</h2>
          <h3 className="text-gray-700 text-sm">{neighborhood}</h3>
          <h3 className="text-gray-700 text-sm">{zipCode}</h3>
          <h3 className="text-gray-700 text-sm">
            {city} - {country}
          </h3>
        </div>
        <div className="w-1/4 flex justify-center items-center">
          <button
            onClick={() => handleEdit(id)}
            className="w-8 h-8 rounded-full border border-blue-600 bg-blue-100 flex items-center justify-center hover:bg-blue-300"
          >
            <PencilIcon className="w-4 h-4 text-blue-600" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShippingAddressItem;
