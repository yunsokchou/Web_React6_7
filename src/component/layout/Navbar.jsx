import React from 'react'
import { useState } from "react";
import ShoppingCart from '../../page/ShoppingCart';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="border-b border-gray-800 bg-[#030712]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <img
              src={"https://i.pinimg.com/736x/1b/39/b6/1b39b648ba9efee217d6c3978b4c5f17.jpg"}
              alt="Logo"
              className="h-10 w-10 object-contain"
            />

            <span className="text-2xl font-bold text-white">
              Foodei
            </span>
          </a>
        

        {/* Desktop Menu */}
        <div className="hidden items-center gap-10 md:flex">
          <a
            href="#"
            className="text-lg font-medium text-blue-500 hover:text-blue-400"
          >
            Home
          </a>

          <a
            href="shop"
            className="text-lg font-medium text-white hover:text-blue-500"
          >
            Shop
          </a>

          <a
            href="#"
            className="text-lg font-medium text-white hover:text-blue-500"
          >
            Category
          </a>

          <a
            href="#"
            className="text-lg font-medium text-white hover:text-blue-500"
          >
            Contact
          </a>
          <ShoppingCart open={isOpen} setopen={setIsOpen}/>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-6 md:flex">
          <a
            href="#"
            className="text-lg font-medium text-white hover:text-blue-500"
          >
            Login
          </a>

          <a
            href="#"
            className="rounded-xl bg-blue-600 px-6 py-3 text-lg font-semibold text-white hover:bg-blue-700"
          >
            Sign Up
          </a>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-3xl text-white md:hidden"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-gray-800 bg-[#030712] px-6 py-5 md:hidden">

          <div className="flex flex-col gap-5">
            <a href="#" className="text-lg font-medium text-blue-500">
              Home
            </a>

            <a href="#" className="text-lg font-medium text-white">
              About
            </a>

            <a href="#" className="text-lg font-medium text-white">
              Services
            </a>

            <a href="#" className="text-lg font-medium text-white">
              Contact
            </a>

            <a
              href="#"
              className="rounded-lg border border-gray-600 py-3 text-center font-medium text-white"
            >
              Login
            </a>

            <a
              href="#"
              className="rounded-lg bg-blue-600 py-3 text-center font-semibold text-white"
            >
              Get started
            </a>
          </div>

          

        </div>
      )}
    </nav>
  );
}
 

export default Navbar
