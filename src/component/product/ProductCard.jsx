import { useNavigate } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

const ProductCard = ({ product }) => {

  const {addToCart} = useContext(CartContext);

  const handleAddtoCart = (e)=>{
    e.stopPrpagation();
    console.log("Add product : ", product);

    addToCart(product);
  }
  const navigate = useNavigate();

  const discountPercent = product.originalprice && product.originalprice > product.price
      ? Math.round(((product.originalprice - product.price) / product.originalprice) * 100)
      : 0;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_2px_12px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]">
      {/* Image container */}
      <div className="relative w-full shrink-0 overflow-hidden rounded-t-2xl">
        <img
          onClick={() => navigate(`/product/${product.id}`)}
          src={product.imgs[0]}
          alt={product.name}
          className="h-64 w-full cursor-pointer object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Discount badge */}
        {discountPercent > 0 && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-red-600 px-2 py-0.5 text-[11px] font-bold text-white shadow-md">
            -{discountPercent}%
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col px-3 pt-2 pb-2.5">
        <span className="mb-1 inline-block w-fit rounded-md bg-gray-100 px-2 py-px text-[10px] font-semibold uppercase tracking-wide text-gray-500">
          {product.brand}
        </span>

        <h2 className="mb-1 text-base font-extrabold leading-snug text-gray-900">
          {product.name}
        </h2>

        <p className="mb-2 line-clamp-2 text-xs leading-relaxed text-gray-400">
          {product.discription}
        </p>

        {/* Spacer pushes price + button to bottom */}
        <div className="mt-auto">
          <div className="mb-2.5 flex items-baseline gap-2">
            <span className="text-xl font-extrabold text-emerald-600">
              ${product.price}
            </span>
            {discountPercent > 0 && (
              <span className="text-xs text-gray-400 line-through">
                ${product.originalprice}
              </span>
            )}
          </div>

          <button
          onClick={handleAddtoCart} className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:bg-emerald-700 hover:shadow-md active:scale-[0.98]">
            <FiShoppingCart className="text-sm" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
