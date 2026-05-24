import { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import { useCart } from "./context/CartContext";
import logo from "./assets/logo.png";
import foto1 from "./assets/gallery/foto1.jpg";
import foto2 from "./assets/gallery/foto2.jpg";
import foto3 from "./assets/gallery/foto3.jpg";
import foto4 from "./assets/gallery/foto4.jpg";
import foto5 from "./assets/gallery/foto5.jpg";
import foto6 from "./assets/gallery/foto6.jpg";
import foto7 from "./assets/gallery/foto7.jpg";
import foto8 from "./assets/gallery/foto8.jpg";
import foto9 from "./assets/gallery/foto9.jpg";

const WA_NUMBER = "6285238614450";
const WA_LINK = `https://wa.me/${WA_NUMBER}`;

const coffeeMenu = [
  { name: "Espresso", price: 12000, popular: false, category: "coffee" },
  { name: "Doppio", price: 20000, popular: false, category: "coffee" },
  { name: "Americano", price: 15000, popular: false, category: "coffee" },
  { name: "Montblanc", price: 18000, popular: false, category: "coffee" },
  { name: "Lemon Coffee", price: 20000, popular: false, category: "coffee" },
  { name: "Spanish Latte", price: 22000, popular: true, category: "coffee" },
  { name: "Cream Latte", price: 22000, popular: false, category: "coffee" },
  {
    name: "Flavoured Latte",
    price: 25000,
    popular: true,
    note: "Vanilla, Caramel, Brown Butter, Hazelnut",
    category: "coffee",
  },
  { name: "Cappuccino", price: 23000, popular: false, category: "coffee" },
  { name: "Latte", price: 18000, popular: false, category: "coffee" },
  { name: "Caramel Machiato", price: 30000, popular: true, category: "coffee" },
  { name: "Cafe Bombon", price: 18000, popular: false, category: "coffee" },
  { name: "Affogato", price: 17000, popular: false, category: "coffee" },
  {
    name: "Kopi Susu Gula Aren",
    price: 20000,
    popular: true,
    category: "coffee",
  },
  { name: "Butterscotch", price: 27000, popular: false, category: "coffee" },
];

const nonCoffeeMenu = [
  { name: "Red Velvet", price: 26000, popular: true, category: "noncoffee" },
  { name: "Matcha Latte", price: 28000, popular: true, category: "noncoffee" },
  { name: "Chocolate", price: 25000, popular: false, category: "noncoffee" },
  { name: "Mango Float", price: 20000, popular: false, category: "noncoffee" },
  {
    name: "Taro Cheese Milk",
    price: 25000,
    popular: true,
    category: "noncoffee",
  },
  { name: "Mango Fizzy", price: 18000, popular: false, category: "noncoffee" },
  { name: "Lychee Tea", price: 18000, popular: false, category: "noncoffee" },
  { name: "Lemon Tea", price: 18000, popular: false, category: "noncoffee" },
  { name: "Jasmine Tea", price: 15000, popular: false, category: "noncoffee" },
  { name: "Ice Tea", price: 13000, popular: false, category: "noncoffee" },
];

const testimonials = [
  {
    name: "Rizky A.",
    avatar: "RA",
    rating: 5,
    text: "Kopi susu gula arennya juara! Tempatnya juga nyaman buat nongkrong atau kerja. Pasti balik lagi.",
  },
  {
    name: "Sinta D.",
    avatar: "SD",
    rating: 5,
    text: "Matcha lattenya enak banget, ga terlalu manis. Harga juga terjangkau banget untuk kualitas segini.",
  },
  {
    name: "Bimo P.",
    avatar: "BP",
    rating: 5,
    text: "Spanish latte Kopidiam beda dari yang lain. Udah jadi langganan tetap sejak pertama coba!",
  },
  {
    name: "Tiara N.",
    avatar: "TN",
    rating: 5,
    text: "Caramel Machiato-nya rich banget rasanya. Pelayanan ramah dan cepat. Recommended!",
  },
];

const galleryImages = [
  { src: foto8, alt: "Interior Kopidiam" },
  { src: foto4, alt: "Iced Latte Kopidiam" },
  { src: foto7, alt: "Minuman di bar counter" },
  { src: foto1, alt: "Cup branded Kopidiam" },
  { src: foto5, alt: "Suasana kafe" },
  { src: foto9, alt: "Taro drink Kopidiam" },
  { src: foto3, alt: "Espresso shot" },
  { src: foto6, alt: "Display case Kopidiam" },
  { src: foto2, alt: "Biji kopi pilihan" },
];

function formatPrice(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
}

function useScrollReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.12 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function RevealSection({ children, className = "" }) {
  const [ref, visible] = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"} ${className}`}
    >
      {children}
    </div>
  );
}

// Splash screen pakai logo Kopidiam
function SplashScreen({ onDone }) {
  const [fadeOut, setFadeOut] = useState(false);
  useEffect(() => {
    const t1 = setTimeout(() => setFadeOut(true), 1800);
    const t2 = setTimeout(() => onDone(), 2300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);
  return (
    <div
      className={`fixed inset-0 z-[999] bg-[#111111] flex flex-col items-center justify-center transition-opacity duration-500 ${fadeOut ? "opacity-0" : "opacity-100"}`}
    >
      <div className="flex flex-col items-center gap-4">
        <img
          src={logo}
          alt="Kopidiam"
          className="w-24 h-24 object-contain animate-bounce"
        />
        <p className="text-amber-500 font-bold text-2xl tracking-widest">
          KOPIDIAM
        </p>
        <div className="flex gap-1.5 mt-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function MenuCard({ item }) {
  const { items, addItem, updateQty } = useCart();
  const cartItem = items.find((i) => i.name === item.name);
  const qty = cartItem ? cartItem.qty : 0;

  return (
    <div className="flex justify-between items-start py-3 px-3 md:px-4 rounded-xl hover:bg-white/5 transition-colors duration-200 group border border-transparent hover:border-amber-500/20">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="font-medium text-white group-hover:text-amber-400 transition-colors text-sm md:text-base">
            {item.name}
          </p>
          {item.popular && (
            <span className="text-[10px] font-bold bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full border border-amber-500/30 shrink-0">
              POPULER
            </span>
          )}
        </div>
        {item.note && (
          <p className="text-xs text-gray-500 mt-0.5 italic">{item.note}</p>
        )}
        <p className="text-amber-400 font-semibold text-sm mt-1">
          {formatPrice(item.price)}
        </p>
      </div>
      <div className="flex items-center gap-2 ml-3 shrink-0">
        {qty > 0 ? (
          <div className="flex items-center gap-2 bg-white/5 rounded-xl px-2 py-1 border border-amber-500/30">
            <button
              onClick={() => updateQty(item.name, qty - 1)}
              className="w-6 h-6 rounded-lg bg-amber-500/20 hover:bg-amber-500 text-amber-400 hover:text-black font-bold text-sm transition-all flex items-center justify-center"
            >
              −
            </button>
            <span className="w-4 text-center text-sm font-bold text-white">
              {qty}
            </span>
            <button
              onClick={() => addItem(item)}
              className="w-6 h-6 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm transition-all flex items-center justify-center"
            >
              +
            </button>
          </div>
        ) : (
          <button
            onClick={() => addItem(item)}
            className="w-8 h-8 bg-amber-500 hover:bg-amber-400 rounded-xl flex items-center justify-center text-black font-bold text-lg transition-all hover:scale-110 shadow-lg shadow-amber-500/20"
          >
            +
          </button>
        )}
      </div>
    </div>
  );
}

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-amber-400 text-sm">
          ★
        </span>
      ))}
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("coffee");
  const [showWATooltip, setShowWATooltip] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const { totalItems, setIsOpen } = useCart();

  return (
    <>
      {showSplash && <SplashScreen onDone={() => setShowSplash(false)} />}
      <div
        className={`bg-[#111111] min-h-screen text-white font-sans transition-opacity duration-500 ${showSplash ? "opacity-0" : "opacity-100"}`}
      >
        <Navbar />
        <CartDrawer />

        {/* HERO */}
        <section
          id="home"
          className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-16 md:py-20 min-h-[90vh] gap-10"
        >
          <div className="max-w-xl w-full">
            <span className="text-amber-500 text-xs md:text-sm font-semibold tracking-widest uppercase mb-4 block">
              ☕ Kopidiam — Est. 2024
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Enjoy The Most
              <span className="text-amber-500 block">Delicious Coffee</span>
            </h1>
            <p className="mt-5 text-base md:text-lg text-gray-400 leading-relaxed">
              Freshly brewed coffee crafted with passion and comfort in every
              sip. Hot, iced, or blended — your way, every day.
            </p>
            <div className="mt-7 flex gap-3 flex-wrap">
              <a
                href="#menu"
                className="bg-amber-500 px-6 py-3 rounded-xl text-black font-bold hover:bg-amber-400 hover:scale-105 transition-all duration-300 shadow-lg shadow-amber-500/25 text-sm md:text-base"
              >
                Explore Menu
              </a>
              <a
                href="#about"
                className="border border-amber-500/50 px-6 py-3 rounded-xl text-amber-400 hover:bg-amber-500 hover:text-black transition-all duration-300 text-sm md:text-base"
              >
                About Us
              </a>
            </div>
            <div className="mt-10 flex gap-6 md:gap-8">
              <div>
                <p className="text-2xl md:text-3xl font-bold text-amber-400">
                  25+
                </p>
                <p className="text-xs md:text-sm text-gray-500 mt-1">
                  Menu Items
                </p>
              </div>
              <div className="border-l border-white/10 pl-6 md:pl-8">
                <p className="text-xl md:text-3xl font-bold text-amber-400">
                  Hot & Iced
                </p>
                <p className="text-xs md:text-sm text-gray-500 mt-1">
                  All Available
                </p>
              </div>
              <div className="border-l border-white/10 pl-6 md:pl-8">
                <p className="text-2xl md:text-3xl font-bold text-amber-400">
                  13K
                </p>
                <p className="text-xs md:text-sm text-gray-500 mt-1">
                  Starting From
                </p>
              </div>
            </div>
          </div>
          <div className="relative w-full md:w-auto flex justify-center">
            <div className="absolute inset-0 bg-amber-500/20 rounded-[40px] blur-3xl scale-90" />
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600"
              alt="coffee"
              className="relative w-full max-w-sm md:w-[480px] rounded-[40px] shadow-2xl shadow-black/50 object-cover aspect-[4/3]"
            />
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="px-6 md:px-20 py-16 md:py-20 border-t border-white/5"
        >
          <RevealSection>
            <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
              <div className="relative flex-shrink-0 w-full md:w-auto flex justify-center">
                <img
                  src="https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=500"
                  alt="cafe interior"
                  className="w-full max-w-sm md:w-[400px] rounded-3xl object-cover aspect-square shadow-2xl"
                />
                <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 bg-amber-500 rounded-2xl p-4 md:p-5 shadow-xl">
                  <p className="text-black font-bold text-xl md:text-2xl">
                    2024
                  </p>
                  <p className="text-black/70 text-xs font-medium">
                    Est. Since
                  </p>
                </div>
              </div>
              <div className="max-w-lg w-full mt-6 md:mt-0">
                <span className="text-amber-500 text-xs md:text-sm font-semibold tracking-widest uppercase">
                  Our Story
                </span>
                <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-5 leading-tight">
                  More Than Just a{" "}
                  <span className="text-amber-500">Coffee Shop</span>
                </h2>
                <p className="text-gray-400 leading-relaxed mb-4 text-sm md:text-base">
                  Kopidiam lahir dari kecintaan mendalam terhadap kopi
                  berkualitas dan suasana yang hangat. Berdiri sejak 2024 di
                  Limo, Depok, kami hadir sebagai tempat nongkrong favorit yang
                  cozy dan terjangkau.
                </p>
                <p className="text-gray-400 leading-relaxed mb-8 text-sm md:text-base">
                  Semua minuman tersedia dalam pilihan{" "}
                  <span className="text-amber-400">
                    hot, iced, atau blended
                  </span>
                  , disesuaikan dengan selera kamu.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: "☕", label: "Specialty Coffee" },
                    { icon: "🧊", label: "Hot, Iced & Blended" },
                    { icon: "🌿", label: "Non-Coffee Options" },
                    { icon: "💛", label: "Dibuat dengan Hati" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 bg-white/5 rounded-xl px-3 md:px-4 py-3"
                    >
                      <span className="text-lg md:text-xl">{item.icon}</span>
                      <span className="text-xs md:text-sm font-medium text-gray-300">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </RevealSection>
        </section>

        {/* MENU */}
        <section
          id="menu"
          className="px-6 md:px-20 py-16 md:py-20 border-t border-white/5"
        >
          <RevealSection>
            <div className="text-center mb-10">
              <span className="text-amber-500 text-xs md:text-sm font-semibold tracking-widest uppercase">
                Our Menu
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-3">
                Crafted For Every <span className="text-amber-500">Taste</span>
              </h2>
              <p className="text-gray-400 mt-3 text-sm md:text-base">
                Semua tersedia hot, iced, atau blended
              </p>
            </div>
            <div className="flex justify-center mb-8">
              <div className="bg-white/5 rounded-2xl p-1 flex gap-1">
                {[
                  { key: "coffee", label: "☕ Coffee" },
                  { key: "noncoffee", label: "🧋 Non Coffee" },
                ].map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setActiveTab(t.key)}
                    className={`px-5 md:px-8 py-2.5 rounded-xl font-semibold text-xs md:text-sm transition-all duration-300 ${activeTab === t.key ? "bg-amber-500 text-black shadow-lg" : "text-gray-400 hover:text-white"}`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
                {(activeTab === "coffee" ? coffeeMenu : nonCoffeeMenu).map(
                  (item) => (
                    <MenuCard key={item.name} item={item} />
                  ),
                )}
              </div>
            </div>
            <p className="text-center text-gray-600 text-xs mt-8">
              * Harga belum termasuk pajak. Semua minuman tersedia hot, iced, &
              blended.
            </p>
          </RevealSection>
        </section>

        {/* GALLERY */}
        <section
          id="gallery"
          className="px-6 md:px-20 py-16 md:py-20 border-t border-white/5"
        >
          <RevealSection>
            <div className="text-center mb-10">
              <span className="text-amber-500 text-xs md:text-sm font-semibold tracking-widest uppercase">
                Gallery
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-3">
                Suasana <span className="text-amber-500">Kopidiam</span>
              </h2>
            </div>
            <div className="grid grid-cols-3 gap-2 md:gap-3 max-w-3xl mx-auto">
              {galleryImages.map((img, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-xl aspect-square group cursor-pointer"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </RevealSection>
        </section>

        {/* TESTIMONIALS */}
        <section
          id="testimonials"
          className="px-6 md:px-20 py-16 md:py-20 border-t border-white/5"
        >
          <RevealSection>
            <div className="text-center mb-10">
              <span className="text-amber-500 text-xs md:text-sm font-semibold tracking-widest uppercase">
                Testimoni
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-3">
                Kata Mereka <span className="text-amber-500">Tentang Kami</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {testimonials.map((t) => (
                <div
                  key={t.name}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 md:p-6 hover:border-amber-500/30 transition-all duration-300"
                >
                  <StarRating count={t.rating} />
                  <p className="text-gray-300 text-sm leading-relaxed mt-3 mb-5">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 text-xs font-bold">
                      {t.avatar}
                    </div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </RevealSection>
        </section>

        {/* LOCATION */}
        <section
          id="contact"
          className="px-6 md:px-20 py-16 md:py-20 border-t border-white/5"
        >
          <RevealSection>
            <div className="text-center mb-10">
              <span className="text-amber-500 text-xs md:text-sm font-semibold tracking-widest uppercase">
                Kunjungi Kami
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mt-3">
                Lokasi & <span className="text-amber-500">Jam Buka</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              <div className="space-y-4">
                {[
                  {
                    icon: "📍",
                    title: "Alamat",
                    content: (
                      <p className="text-gray-400 text-sm leading-relaxed">
                        Jl. Raya Pulo Mangga, Grogol
                        <br />
                        Kec. Limo, Kota Depok
                        <br />
                        Jawa Barat 16514
                      </p>
                    ),
                  },
                  {
                    icon: "🕐",
                    title: "Jam Operasional",
                    content: (
                      <div className="space-y-2 text-sm">
                        {[
                          { day: "Senin – Jumat", hours: "09.00 – 21.00" },
                          { day: "Sabtu", hours: "09.00 – 22.00" },
                        ].map((s) => (
                          <div key={s.day} className="flex justify-between">
                            <span className="text-gray-400">{s.day}</span>
                            <span className="text-amber-400 font-medium">
                              {s.hours}
                            </span>
                          </div>
                        ))}
                      </div>
                    ),
                  },
                  {
                    icon: "📞",
                    title: "Kontak",
                    content: (
                      <a
                        href={WA_LINK}
                        target="_blank"
                        rel="noreferrer"
                        className="text-amber-400 text-sm hover:text-amber-300"
                      >
                        +62 852-3861-4450
                      </a>
                    ),
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="bg-white/5 border border-white/10 rounded-2xl p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center shrink-0">
                        <span className="text-lg">{card.icon}</span>
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-white mb-2">
                          {card.title}
                        </p>
                        {card.content}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl overflow-hidden border border-white/10 h-[320px] md:h-[400px]">
                <iframe
                  title="Kopidiam Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.0!2d106.7800!3d-6.3900!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sLimo%2C+Depok!5e0!3m2!1sen!2sid!4v1"
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                    filter: "invert(90%) hue-rotate(180deg)",
                  }}
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          </RevealSection>
        </section>

        {/* FOOTER */}
        <footer className="px-6 md:px-20 py-8 md:py-10 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-5">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="Kopidiam"
                className="w-8 h-8 object-contain"
              />
              <div>
                <p className="font-bold text-amber-500">Kopidiam</p>
                <p className="text-xs text-gray-600">
                  Freshly brewed, every day.
                </p>
              </div>
            </div>
            <nav className="flex gap-4 md:gap-6 text-xs md:text-sm text-gray-500 flex-wrap justify-center">
              {["Home", "About", "Menu", "Gallery", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-amber-400 transition-colors"
                >
                  {item}
                </a>
              ))}
            </nav>
            <p className="text-xs text-gray-700">
              © 2025 Kopidiam. All rights reserved.
            </p>
          </div>
        </footer>

        {/* FLOATING BUTTONS */}
        <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
          {totalItems > 0 && (
            <button
              onClick={() => setIsOpen(true)}
              className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-black font-bold px-4 py-2.5 rounded-2xl shadow-xl shadow-amber-500/30 hover:scale-105 transition-all duration-300 text-sm"
            >
              <span>🛒</span>
              <span>{totalItems} item</span>
            </button>
          )}
          <div className="flex flex-col items-end gap-2">
            {showWATooltip && (
              <div className="bg-white text-black text-xs font-medium px-3 py-2 rounded-xl shadow-xl whitespace-nowrap">
                Chat kami di WhatsApp! 👋
              </div>
            )}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => setShowWATooltip(true)}
              onMouseLeave={() => setShowWATooltip(false)}
              className="w-12 h-12 md:w-14 md:h-14 bg-green-500 hover:bg-green-400 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 hover:scale-110 transition-all duration-300"
            >
              <svg
                viewBox="0 0 24 24"
                fill="white"
                className="w-6 h-6 md:w-7 md:h-7"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
