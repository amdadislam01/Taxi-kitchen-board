import React from "react";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import Logo from "./Logo";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-10">
      <div className="w-11/12 mx-auto py-3 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand / Logo */}
        {/* <h2 className="text-2xl font-bold">🍴 FoodZone</h2> */}
        <Logo />

        {/* Links */}
        <nav>
          <ul className="flex gap-8 flex-wrap justify-center">
            {["Orders", "Foods", "Tables", "Logout"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="border-b-2 border-transparent hover:border-primary hover:font-semibold duration-200 py-1"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Social Links */}
        <div className="flex gap-4">
          <a href="#" className="hover:text-primary duration-200">
            <Facebook />
          </a>
          <a href="#" className="hover:text-primary duration-200">
            <Twitter />
          </a>
          <a href="#" className="hover:text-primary duration-200">
            <Instagram />
          </a>
          <a href="#" className="hover:text-primary duration-200">
            <Linkedin />
          </a>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="text-center text-sm text-gray-500 py-4 border-t border-gray-200">
       <p> © {new Date().getFullYear()} Taxi Kitchen. All rights reserved.</p>
       <p>Developed By Amdad Islam</p>
      </div>
    </footer>
  );
};

export default Footer;
