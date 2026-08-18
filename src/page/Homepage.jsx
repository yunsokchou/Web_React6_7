import React from 'react'
import { useContext } from 'react'
import Herosection from '../component/home/Herosection';
import { useProduct } from '../context/ProductContext'
import ProductCard from '../component/product/ProductCard';
import Navbar from '../component/layout/Navbar';

function Homepage() {

  const {product} = useProduct();

  return (
    <div>
      <Herosection />
      <div className="w-7xl m-auto max-w-full bg-gray-100 p-8">
        <h1 className="mb-8 text-center text-3xl font-bold"></h1>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {product.map((products) => (
            <ProductCard key={products.id} product={products} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Homepage