import React from 'react'
import { FaArrowAltCircleRight } from "react-icons/fa";
import { FaStar } from "react-icons/fa6";


function Herosection() {
  return (
    <div className="w-full bg-gray-900 relative">
      <div className="px-7 py-10">
        <div className="grid md:grid-cols-1 lg:grid-cols-2 grid-cols-1 gap-10">
          {/* detail */}
          <div className="flex flex-col">
            <span className="mb-4 text-sm font-semibold uppercase tracking-wide text-orange-500">
              NEW COLLECTION
            </span>

            <h1 className="mb-4 text-3xl lg:text-4xl font-extrabold leading-tight text-white">
              Best <span className="text-red-700">E-COMMERCE</span> Shop in{" "}
              <span className="text-emerald-600">COMBODIA</span>
            </h1>

            <h2 className="mb-2 text-xl font-medium text-white">
              Upgrade Your Digital Lifestyle
            </h2>

            <p className="mb-6 text-base font-normal text-gray-400 leading-relaxed">
              Discover the latest laptops, phones, accessories, and computer
              products at great prices.
            </p>

            <div className="flex gap-4 mb-8">
              <button className="flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-lg font-semibold text-white transition-all duration-200 hover:bg-orange-600 hover:shadow-md">
                Shop Now <FaArrowAltCircleRight />
              </button>

              <button className="flex items-center gap-2 rounded-xl border border-orange-500 px-6 py-3 text-lg font-semibold text-orange-500 transition-all duration-200 hover:bg-orange-500 hover:text-white">
                About Us
              </button>
            </div>

            <div className="flex gap-6">
              <div>
                <p className="flex items-center gap-1 text-sm font-semibold text-white">
                  4.9 <FaStar className="text-orange-500" />
                </p>
                <p className="text-xs text-gray-400">Average Rating</p>
              </div>

              <div>
                <p className="text-sm font-semibold text-white">99K+</p>
                <p className="text-xs text-gray-400">Happy Customers</p>
              </div>

              <div>
                <p className="text-sm font-semibold text-white">500+</p>
                <p className="text-xs text-gray-400">Products</p>
              </div>

              <div>
                <p className="text-sm font-semibold text-white">24/7</p>
                <p className="text-xs text-gray-400">Support</p>
              </div>
            </div>
          </div>

          {/* image */}
          <div className="bg-red-600 overflow-hidden rounded-3xl shadow-sm shadow-red-400">
            <img
              src="https://i.pinimg.com/1200x/d2/35/4c/d2354c4bb3bcb356a64d97479c5b2090.jpg"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
}



export default Herosection
