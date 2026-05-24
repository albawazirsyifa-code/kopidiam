import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

function formatPrice(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
}

export default function OrderSuccess() {
  const { state } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!state) navigate("/");
  }, [state, navigate]);

  if (!state) return null;

  const { name, pickupTime, total, waUrl } = state;

  return (
    <div className="min-h-screen bg-[#111111] text-white flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center space-y-6">
        {/* Icon */}
        <div className="w-24 h-24 bg-amber-500/20 border-2 border-amber-500/40 rounded-full flex items-center justify-center mx-auto">
          <span className="text-5xl">✅</span>
        </div>

        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Order Masuk!</h1>
          <p className="text-gray-400">
            Hei <span className="text-amber-400 font-semibold">{name}</span>,
            pesananmu sudah siap dikirim ke owner.
          </p>
        </div>

        {/* Detail */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-left space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-400 text-sm">Jam Pickup</span>
            <span className="text-amber-400 font-semibold">
              {pickupTime} WIB
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400 text-sm">Total Bayar</span>
            <span className="text-white font-bold">{formatPrice(total)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400 text-sm">Lokasi</span>
            <span className="text-white text-sm">Limo, Depok</span>
          </div>
        </div>

        <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4">
          <p className="text-amber-400 text-sm leading-relaxed">
            📲 Klik tombol di bawah untuk mengirim pesanan ke WhatsApp owner.
            Tunggu konfirmasi sebelum datang ya!
          </p>
        </div>

        {/* Buttons */}
        <div className="space-y-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full bg-green-500 hover:bg-green-400 text-white font-bold py-4 rounded-2xl transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-green-500/25 flex items-center justify-center gap-2"
          >
            <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Kirim Order via WhatsApp
          </a>
          <button
            onClick={() => navigate("/")}
            className="w-full border border-white/10 hover:border-white/20 text-gray-400 hover:text-white font-medium py-3 rounded-2xl transition-all duration-300"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    </div>
  );
}
