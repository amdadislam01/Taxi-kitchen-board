import { useState } from "react";
import Logo from "./Logo";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full">
      <div className="content-box flex justify-between items-center py-3">
        {/* Logo */}
        <Logo />

        {/* Desktop Menu */}
        <nav className="hidden lg:block">
          <ul className="flex gap-16">
            {["Orders", "Foods", "Tables", "Logout"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="border-b-3 border-yellow-400 py-1 border-primary duration-200 hover:font-bold"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-gray-700"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <nav className="lg:hidden bg-white border-t border-gray-200">
          <ul className="flex flex-col gap-4 px-6 py-4">
            {["Orders", "Foods", "Tables", "Logout"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="block border-b-3 border-yellow-400 py-1 border-primary duration-200 hover:font-bold"
                  onClick={() => setOpen(false)}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
