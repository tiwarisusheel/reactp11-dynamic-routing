import { useNavigate } from "react-router";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  return (
    <div 
    className="w-full max-w-sm overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <div onClick={()=>{navigate(`/productdetails/${product.id}`)}}>
      {/* Product Image */}
      <div className="flex h-32 items-center justify-center bg-gray-50">
        <img
          src={product.image}
          alt={product.title}
          className="h-32 w-full object-contain p-2"
        />
      </div>
      {/* Product Content */}
      <div className="p-5">

        {/* Category */}
        <p className="mb-2 text-sm capitalize text-gray-500">
          {product.category}
        </p>

        {/* Title */}
        <h2 className="mb-3 line-clamp-2 text-lg font-semibold text-gray-900">
          {product.title}
        </h2>

        {/* Description */}
        <p className="mb-4 line-clamp-2 text-sm text-gray-600">
          {product.description}
        </p>
      </div>
      </div>
        <div className="p-5">
        {/* Rating */}
        <div className="mb-4 flex items-center gap-2">
          <span className="rounded-md bg-yellow-100 px-2 py-1 text-sm font-medium text-yellow-700">
            ⭐ {product.rating.rate}
          </span>

          <span className="text-sm text-gray-500">
            ({product.rating.count} reviews)
          </span>
        </div>

        {/* Price + Add Button */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gray-900">
            ${product.price}
          </span>

          <button
            className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;