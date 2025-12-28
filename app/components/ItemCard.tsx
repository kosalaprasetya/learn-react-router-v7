import { NavLink } from "react-router";

const ItemCard = ({
  item,
}: {
  item: {
    id: number;
    title: string;
    description: string;
    stock: number;
    price: number;
  };
}) => {
  return (
    <div
      key={item.id}
      className="group relative border border-gray-200 p-6 rounded-xl bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
    >
      {/* Gradient overlay */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-blue-400/10 to-purple-400/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>

      {/* Content */}
      <div className="relative">
        {/* Header with ID */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            ID: {item.id}
          </span>
          <div
            className={`text-xs font-bold px-3 py-1 rounded-full ${
              item.stock > 50
                ? "bg-green-100 text-green-700"
                : item.stock > 10
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-red-100 text-red-700"
            }`}
          >
            Stock: {item.stock}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
          {item.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {item.description}
        </p>

        {/* Price */}
        <div className="flex items-end justify-between pt-4 border-t border-gray-100 gap-8">
          <span className="text-2xl font-bold text-gray-900">
            ${item.price}
          </span>
          <NavLink to={`/dashboard/items/${item.id}`}>
            <button className="px-4 py-2 bg-linear-to-r from-blue-500 to-purple-500 text-white text-sm font-semibold rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-200 shadow-md hover:shadow-lg hover:cursor-pointer">
              View Details
            </button>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
