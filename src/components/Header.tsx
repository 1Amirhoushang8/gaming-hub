import React, { type JSX } from "react";
import { ChevronDown } from "lucide-react";

export default function Header(): JSX.Element {
  return (
    <header className="bg-black text-gray-200 shadow-lg fixed w-full top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-5xl font-bold text-green-400 cursor-pointer hover:text-green-300 transition">
          <i className="fa fa-gamepad" aria-hidden="true"></i>
        </div>

        <ul className="flex items-center space-x-8 text-gray-300 font-medium">
          <li className="hover:text-blue-400 cursor-pointer transition">Home</li>

          {/* CSS-only dropdown (group + inline-block to avoid gaps) */}
          <li className="relative inline-block group">
            <button
              className="flex items-center hover:text-blue-400 transition focus:outline-none"
              aria-haspopup="true"
              aria-expanded="false"
              type="button"
            >
              Services
              <ChevronDown className="ml-1 w-4 h-4" />
            </button>

            {/* Positioned directly below with top-full; no translate to avoid gaps */}
            <ul
              className="
                absolute left-0 top-full mt-1 w-44
                bg-gray-900 border border-gray-700 rounded-lg shadow-lg
                py-2
                opacity-0 invisible pointer-events-none
                group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto
                transition-opacity duration-150
                z-50
              "
              role="menu"
            >
              <li className="px-4 py-2 hover:bg-blue-900 hover:text-white cursor-pointer" role="menuitem">Web Design</li>
              <li className="px-4 py-2 hover:bg-green-900 hover:text-white cursor-pointer" role="menuitem">Development</li>
              <li className="px-4 py-2 hover:bg-blue-900 hover:text-white cursor-pointer" role="menuitem">SEO</li>
              <li className="px-4 py-2 hover:bg-green-900 hover:text-white cursor-pointer" role="menuitem">Marketing</li>
            </ul>
          </li>

          <li className="hover:text-blue-400 cursor-pointer transition">About Us</li>
          <li>
            <button className="bg-gradient-to-r from-green-700 to-blue-700 text-white px-4 py-2 rounded-lg hover:opacity-90 transition cursor-pointer">
              Contact
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
