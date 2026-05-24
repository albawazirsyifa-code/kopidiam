import logo from "../assets/logo.png";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex justify-between items-center px-10 py-4 bg-black/80 backdrop-blur-md border-b border-white/5 text-white">
      <div className="flex items-center gap-3">
        <img src={logo} alt="Kopidiam" className="w-12" />
        <h1 className="text-2xl font-bold text-amber-500">Kopidiam</h1>
      </div>

      <ul className="flex gap-8 text-base">
        {navLinks.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              className="text-gray-300 hover:text-amber-400 transition-colors duration-200 font-medium"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
