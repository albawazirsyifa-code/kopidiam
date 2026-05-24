import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function formatPrice(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
}

export default function CartDrawer() {
  const {
    items,
    removeItem,
    updateQty,
    totalPrice,
    totalItems,
    isOpen,
    setIsOpen,
  } = useCart();
  const navigate = useNavigate();

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#1a1a1a] border-l border-white/10 z-50 flex flex-col transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div>
            <h2 className="text-xl font-bold text-white">Keranjang</h2>
            <p className="text-xs text-gray-500 mt-0.5">{totalItems} item</p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
          >
            <span className="text-gray-400 text-lg">✕</span>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <span className="text-6xl">☕</span>
              <p className="text-gray-400">Keranjang kamu kosong</p>
              <p className="text-gray-600 text-sm">
                Tambah minuman favoritmu dulu yuk!
              </p>
              <button
                onClick={() => setIsOpen(false)}
                className="mt-2 text-amber-400 text-sm hover:text-amber-300 transition-colors"
              >
                ← Lihat Menu
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-4 bg-white/5 rounded-2xl p-4 border border-white/5"
              >
                <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center shrink-0">
                  <span className="text-lg">
                    {item.category === "coffee" ? "☕" : "🧋"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    {item.name}
                  </p>
                  <p className="text-amber-400 text-sm font-medium">
                    {formatPrice(item.price)}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => updateQty(item.name, item.qty - 1)}
                    className="w-7 h-7 rounded-lg bg-white/10 hover:bg-amber-500/30 text-white text-sm font-bold transition-colors flex items-center justify-center"
                  >
                    −
                  </button>
                  <span className="w-5 text-center text-sm font-semibold text-white">
                    {item.qty}
                  </span>
                  <button
                    onClick={() => updateQty(item.name, item.qty + 1)}
                    className="w-7 h-7 rounded-lg bg-white/10 hover:bg-amber-500/30 text-white text-sm font-bold transition-colors flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => removeItem(item.name)}
                  className="text-gray-600 hover:text-red-400 transition-colors text-sm ml-1"
                >
                  🗑
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-white/10 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Subtotal</span>
              <span className="text-white font-bold text-lg">
                {formatPrice(totalPrice)}
              </span>
            </div>
            <button
              onClick={() => {
                setIsOpen(false);
                navigate("/checkout");
              }}
              className="w-full bg-amber-500 hover:bg-amber-400 text-black font-bold py-4 rounded-2xl transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-amber-500/25"
            >
              Lanjut ke Checkout →
            </button>
          </div>
        )}
      </div>
    </>
  );
}
