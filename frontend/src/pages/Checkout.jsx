import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const WA_NUMBER = "6285238614450";

function formatPrice(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
}

const JAM_PICKUP = [
  "08.00",
  "08.30",
  "09.00",
  "09.30",
  "10.00",
  "10.30",
  "11.00",
  "11.30",
  "12.00",
  "12.30",
  "13.00",
  "13.30",
  "14.00",
  "14.30",
  "15.00",
  "15.30",
  "16.00",
  "16.30",
  "17.00",
  "17.30",
  "18.00",
  "18.30",
  "19.00",
  "19.30",
  "20.00",
  "20.30",
  "21.00",
  "21.30",
];

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    pickupTime: "",
    notes: "",
    paymentMethod: "cod",
  });
  const [errors, setErrors] = useState({});

  if (items.length === 0) {
    navigate("/");
    return null;
  }

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Nama wajib diisi";
    if (!form.phone.trim()) e.phone = "Nomor WA wajib diisi";
    else if (!/^08\d{8,11}$/.test(form.phone.replace(/\s/g, "")))
      e.phone = "Format nomor tidak valid (contoh: 08123456789)";
    if (!form.pickupTime) e.pickupTime = "Pilih jam pickup";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) return setErrors(e);

    const orderLines = items
      .map((i) => `  - ${i.name} x${i.qty} = ${formatPrice(i.price * i.qty)}`)
      .join("\n");

    const msg = `*ORDER KOPIDIAM* 🍵\n\n*Nama:* ${form.name}\n*No. WA:* ${form.phone}\n*Jam Pickup:* ${form.pickupTime}\n*Pembayaran:* ${form.paymentMethod === "cod" ? "Bayar di tempat" : "Transfer Bank"}\n\n*Pesanan:*\n${orderLines}\n\n*Total: ${formatPrice(totalPrice)}*${form.notes ? `\n\n*Catatan:* ${form.notes}` : ""}\n\nMohon konfirmasi pesanan saya 🙏`;

    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

    clearCart();
    navigate("/order-success", {
      state: {
        name: form.name,
        pickupTime: form.pickupTime,
        total: totalPrice,
        waUrl,
      },
    });
  };

  const Field = ({ label, error, children }) => (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">
        {label}
      </label>
      {children}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#111111] text-white">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
        >
          ←
        </button>
        <h1 className="text-lg font-bold">Checkout</h1>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-8 space-y-8">
        {/* Order Summary */}
        <div>
          <h2 className="text-sm font-semibold text-amber-500 uppercase tracking-widest mb-4">
            Ringkasan Pesanan
          </h2>
          <div className="bg-white/5 rounded-2xl border border-white/10 divide-y divide-white/5">
            {items.map((item) => (
              <div
                key={item.name}
                className="flex justify-between items-center px-5 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-white">{item.name}</p>
                  <p className="text-xs text-gray-500">x{item.qty}</p>
                </div>
                <span className="text-amber-400 text-sm font-semibold">
                  {formatPrice(item.price * item.qty)}
                </span>
              </div>
            ))}
            <div className="flex justify-between items-center px-5 py-4 bg-amber-500/5">
              <span className="font-bold text-white">Total</span>
              <span className="font-bold text-amber-400 text-lg">
                {formatPrice(totalPrice)}
              </span>
            </div>
          </div>
        </div>

        {/* Form */}
        <div>
          <h2 className="text-sm font-semibold text-amber-500 uppercase tracking-widest mb-4">
            Detail Pickup
          </h2>
          <div className="space-y-5">
            <Field label="Nama Lengkap" error={errors.name}>
              <input
                type="text"
                placeholder="Contoh: Budi Santoso"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/50 transition-colors"
              />
            </Field>

            <Field label="Nomor WhatsApp" error={errors.phone}>
              <input
                type="tel"
                placeholder="08xxxxxxxxxx"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/50 transition-colors"
              />
            </Field>

            <Field label="Jam Pickup" error={errors.pickupTime}>
              <select
                value={form.pickupTime}
                onChange={(e) =>
                  setForm({ ...form, pickupTime: e.target.value })
                }
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500/50 transition-colors"
              >
                <option value="">Pilih jam pickup...</option>
                {JAM_PICKUP.map((j) => (
                  <option key={j} value={j}>
                    {j} WIB
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Metode Pembayaran">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: "cod", label: "Bayar di Tempat", icon: "💵" },
                  { value: "transfer", label: "Transfer Bank", icon: "🏦" },
                ].map((m) => (
                  <button
                    key={m.value}
                    onClick={() => setForm({ ...form, paymentMethod: m.value })}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 ${
                      form.paymentMethod === m.value
                        ? "border-amber-500 bg-amber-500/10 text-amber-400"
                        : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20"
                    }`}
                  >
                    <span className="text-xl">{m.icon}</span>
                    <span className="text-sm font-medium">{m.label}</span>
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Catatan (opsional)">
              <textarea
                placeholder="Contoh: less sugar, extra shot, dll"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/50 transition-colors resize-none"
              />
            </Field>
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          className="w-full bg-amber-500 hover:bg-amber-400 text-black font-bold py-4 rounded-2xl transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-amber-500/25 text-lg"
        >
          Pesan Sekarang via WhatsApp 📲
        </button>

        <p className="text-center text-gray-600 text-xs pb-4">
          Pesanan akan dikirim via WhatsApp ke owner untuk dikonfirmasi.
        </p>
      </div>
    </div>
  );
}
