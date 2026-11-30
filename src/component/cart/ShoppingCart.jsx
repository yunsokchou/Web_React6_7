import { useState } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

const demoItems = [
  {
    id: 1,
    brand: "ASUS",
    name: "ROG Strix G16",
    image:
      "https://i.pinimg.com/736x/81/dc/4a/81dc4a1ff073d029886e474a7930c923.jpg",
    price: 1200,
    originalPrice: 1600,
    qty: 1,
  },
  {
    id: 2,
    brand: "MSI",
    name: "Raider GE78 HX",
    image:
      "https://i.pinimg.com/736x/2a/e7/5f/2ae75fb91240bc9163e7e238d6be05fe.jpg",
    price: 350,
    originalPrice: 500,
    qty: 1,
  },
];

function ShoppingCart({ open, onClose, items: propItems }) {
  const [internalItems, setInternalItems] = useState(demoItems);
  const items = propItems ?? internalItems;

  const itemCount = items.length;
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  const removeItem = (id) => {
    setInternalItems((current) => current.filter((item) => item.id !== id));
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        open ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Panel */}
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-[400px] flex-col bg-[#0f1117] text-gray-100 shadow-2xl transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <header className="flex items-start justify-between px-5 pt-6 pb-4">
          <div>
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {itemCount} {itemCount === 1 ? "Item" : "Items"} Selected
            </p>
            <h2 className="mt-1 text-2xl font-bold text-white">
              Shopping Cart
            </h2>
          </div>

          <button
            onClick={onClose}
            aria-label="Close cart"
            className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </header>

        {/* Items */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-base font-medium text-gray-300">
              Your cart is empty
            </p>
            <button
              onClick={onClose}
              className="rounded-full bg-emerald-500 px-6 py-2.5 text-sm font-bold text-gray-900 transition-colors hover:bg-emerald-600"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <ul className="flex-1 space-y-4 overflow-y-auto px-5 py-2">
            {items.map((item) => (
              <li
                key={item.id}
                className="rounded-xl bg-[#1a1d29] p-4 shadow-sm"
              >
                <div className="flex gap-4">
                  {/* Thumbnail */}
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-gray-800">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-emerald-400">
                          <span className="inline-block h-1 w-1 rounded-full bg-emerald-500" />
                          {item.brand}
                        </p>
                        <h4 className="mt-1 truncate text-sm font-bold text-white">
                          {item.name}
                        </h4>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="shrink-0 rounded p-0.5 text-gray-500 transition-colors hover:text-gray-200"
                      >
                        <XMarkIcon className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-auto flex items-end justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm font-bold text-white">
                          ${item.price.toLocaleString()}
                        </span>
                        {item.originalPrice && (
                          <span className="text-xs text-gray-500 line-through">
                            ${item.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-gray-400">
                        Qty {item.qty}
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Footer */}
        <footer className="shrink-0 border-t border-white/10 px-5 py-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-white">Subtotal</span>
            <span className="text-lg font-bold text-white">
              ${subtotal.toLocaleString()}
            </span>
          </div>
          <p className="mt-1 text-xs text-gray-400">
            Shipping and taxes calculated at checkout.
          </p>

          <button className="mt-4 w-full rounded-full bg-emerald-500 py-3.5 text-sm font-bold text-gray-900 shadow-lg shadow-emerald-500/20 transition-colors hover:bg-emerald-600">
            Checkout
          </button>

          <p className="mt-3 text-center">
            <button
              onClick={onClose}
              className="text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300 hover:underline"
            >
              or Continue Shopping →
            </button>
          </p>
        </footer>
      </aside>
    </div>
  );
}

export default ShoppingCart;