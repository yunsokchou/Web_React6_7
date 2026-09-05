import React, { useState } from 'react'
import ProductCard from '../component/product/Productcard';
import { ProductData } from '../Data/ProductData';

function Shoppage() {
    const [product] = useState(ProductData);
    const [selectbrand, setselectbrand] = useState("");
    const [selectcategory, setselectcategory] = useState("");

    const brands = ["ASUS", "MSI", "Dell", "Lenovo", "Samsung", "Smartwatch"];
    const categories = ["Laptop", "Smartwatch"];

    const filterproduct = product.filter((item) => {
        const Brand = selectbrand === "" || item.brand === selectbrand;
        const Category = selectcategory === "" || item.category === selectcategory;
        return Brand && Category;
    })

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

                {/* Heading */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Shop</h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Browse our collection of products
                    </p>
                </div>

                {/* Filter Bar */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 mb-8">
                    <div className="flex items-center gap-2 mb-4">
                        <svg
                            className="w-5 h-5 text-gray-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                            />
                        </svg>
                        <h2 className="text-lg font-semibold text-gray-800">Filters</h2>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        {/* Brand Filter */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Brand
                            </label>
                            <select
                                value={selectbrand}
                                onChange={(e) => setselectbrand(e.target.value)}
                                className="w-full sm:w-56 px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            >
                                <option value="">All Brands</option>
                                {brands.map((b) => (
                                    <option key={b} value={b}>{b}</option>
                                ))}
                            </select>
                        </div>

                        {/* Category Filter */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Category
                            </label>
                            <select
                                value={selectcategory}
                                onChange={(e) => setselectcategory(e.target.value)}
                                className="w-full sm:w-56 px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            >
                                <option value="">All Categories</option>
                                {categories.map((c) => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>

                        {/* Reset Button */}
                        {(selectbrand || selectcategory) && (
                            <div className="flex items-end">
                                <button
                                    onClick={() => {
                                        setselectbrand("");
                                        setselectcategory("");
                                    }}
                                    className="px-4 py-2.5 text-sm font-medium text-indigo-600 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-colors"
                                >
                                    Reset
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Results Count */}
                <div className="mb-4">
                    <p className="text-sm text-gray-500">
                        Showing <span className="font-medium text-gray-700">{filterproduct.length}</span> product{filterproduct.length !== 1 && 's'}
                    </p>
                </div>

                {/* Product Grid */}
                {filterproduct.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filterproduct.map((item) => (
                            <ProductCard key={item.id} product={item} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <p className="text-gray-400 text-lg">No products match your filters.</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Shoppage
