import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { ProductData } from '../../Data/ProductData'
import ProductCard from './Productcard'
import { FiShoppingCart, FiHeart } from 'react-icons/fi'
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa'

const StarRating = ({ rating }) => {
  const stars = []
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars.push(<FaStar key={i} className="text-yellow-400" />)
    } else if (i - 0.5 <= rating) {
      stars.push(<FaStarHalfAlt key={i} className="text-yellow-400" />)
    } else {
      stars.push(<FaRegStar key={i} className="text-yellow-400" />)
    }
  }
  return <div className="flex items-center gap-0.5">{stars}</div>
}

function ProductDetail() {
  const { id } = useParams()
  const product = ProductData.find((item) => item.id === Number(id))

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-800">Product not found</h2>
      </div>
    )
  }

  const relatedProducts = ProductData.filter(
    (item) => item.brand === product.brand && item.id !== product.id
  ).slice(0, 4)

  const discountPercent =
    product.originalprice && product.originalprice > product.price
      ? Math.round(((product.originalprice - product.price) / product.originalprice) * 100)
      : 0

  const [selectedImage, setSelectedImage] = useState(product.imgs[0])
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [quantity, setQuantity] = useState(1)

  const increaseQty = () => {
    if (quantity < product.stock) setQuantity((q) => q + 1)
  }

  const decreaseQty = () => {
    if (quantity > 1) setQuantity((q) => q - 1)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">

      {/* Two-column grid */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">

        {/* ── Left column ── */}
        <div className="flex flex-col gap-4">
          {/* Main image */}
          <div className="overflow-hidden rounded-3xl border border-gray-200">
            <img
              src={selectedImage}
              alt={product.name}
              className="h-[420px] w-full object-cover"
            />
          </div>

          {/* Thumbnails */}
          <div className="grid grid-cols-4 gap-3">
            {product.imgs.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(image)}
                className={`overflow-hidden rounded-xl border-2 transition-all duration-200 ${
                  selectedImage === image
                    ? 'border-blue-500 ring-1 ring-blue-200'
                    : 'border-gray-200 hover:border-gray-400'
                }`}
              >
                <img
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  className="h-24 w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* ── Right column ── */}
        <div className="flex flex-col gap-5">

          {/* Brand */}
          <span className="text-sm font-bold uppercase tracking-wider text-blue-600">
            {product.brand}
          </span>

          {/* Name */}
          <h1 className="text-3xl font-extrabold leading-tight text-gray-900 lg:text-4xl">
            {product.name}
          </h1>

          {/* Category */}
          <p className="text-sm text-gray-500">{product.category}</p>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <StarRating rating={product.rating} />
            <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
            <span className="text-sm text-gray-400">({product.reviews} reviews)</span>
          </div>

          {/* Price row */}
          <div className="flex items-center gap-3">
            <span className="text-3xl font-extrabold text-blue-600">${product.price}</span>
            {discountPercent > 0 && (
              <>
                <span className="text-lg text-gray-400 line-through">${product.originalprice}</span>
                <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-600">
                  -{discountPercent}%
                </span>
              </>
            )}
          </div>

          {/* Stock */}
          {product.stock > 0 ? (
            <p className="text-sm font-medium text-green-600">
              In Stock ({product.stock} available)
            </p>
          ) : (
            <p className="text-sm font-medium text-red-500">Out of Stock</p>
          )}

          {/* Short description */}
          <p className="leading-relaxed text-gray-600">{product.discription}</p>

          {/* Color selector */}
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-gray-700">
              Color: <span className="font-normal text-gray-500">{selectedColor}</span>
            </span>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                    selectedColor === color
                      ? 'border-blue-500 bg-blue-500 text-white shadow-sm'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-blue-400'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity stepper */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-gray-700">Quantity:</span>
            <div className="flex items-center overflow-hidden rounded-full border border-gray-300">
              <button
                onClick={decreaseQty}
                disabled={quantity <= 1}
                className="flex h-10 w-10 items-center justify-center text-lg font-bold text-gray-600 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-300"
              >
                -
              </button>
              <span className="flex h-10 w-12 items-center justify-center border-x border-gray-300 text-sm font-semibold">
                {quantity}
              </span>
              <button
                onClick={increaseQty}
                disabled={quantity >= product.stock}
                className="flex h-10 w-10 items-center justify-center text-lg font-bold text-gray-600 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-300"
              >
                +
              </button>
            </div>
          </div>

          {/* Action row */}
          <div className="flex items-center gap-3 pt-2">
            <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-blue-700 hover:shadow-lg active:scale-[0.98]">
              <FiShoppingCart className="text-base" />
              Add to Cart
            </button>
            <button className="rounded-xl border-2 border-blue-600 px-6 py-3 text-sm font-semibold text-blue-600 transition-all duration-200 hover:bg-blue-50 active:scale-[0.98]">
              Buy Now
            </button>
            <button className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-gray-300 text-gray-500 transition-all duration-200 hover:border-red-400 hover:text-red-500">
              <FiHeart className="text-lg" />
            </button>
          </div>

          {/* Specifications */}
          {product.sefiction && (
            <div className="mt-2 rounded-2xl border border-gray-200 bg-gray-50 p-5">
              <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-700">
                Specifications
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(product.sefiction).map(([key, value]) => (
                  <div key={key} className="flex flex-col">
                    <span className="text-xs text-gray-400">{key}</span>
                    <span className="text-sm font-medium text-gray-700">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Product Details section ── */}
      <div className="mt-6">
        <h2 className="mb-4 text-2xl font-bold text-gray-900">Product Details</h2>
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <p className="leading-relaxed text-gray-600">
            {product.discription}. This {product.category.toLowerCase()} from {product.brand} is designed
            for users who demand top-tier performance and reliability. Featuring premium build quality
            and cutting-edge technology, it delivers an exceptional experience whether you are gaming,
            creating content, or handling everyday tasks. Backed by {product.brand}'s trusted engineering,
            this product combines power, efficiency, and style in one package.
          </p>
          {product.sefiction && (
            <div className="mt-6">
              <h3 className="mb-3 text-lg font-semibold text-gray-800">Key Specifications</h3>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {Object.entries(product.sefiction).map(([key, value]) => (
                  <li key={key} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                    <span className="font-medium text-gray-700">{key}:</span> {value}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* ── Related Products ── */}
      {relatedProducts.length > 0 && (
        <div className="mt-6">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Related Products</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductDetail
