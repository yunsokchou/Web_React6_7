import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { ProductData } from '../../Data/ProductData'
import ProductCard from './ProductCard'

function ProductDetail() {

  const { id } = useParams();

  const product = ProductData.find((item) =>
    item.id === Number(id)
  );

  const [selectimage, setselectimage] = useState(product.imgs[0]);

  const relateproduct = ProductData.filter((item) =>
    item.brand === product.brand && item.id !== product.id
  ).slice(0, 4);

  return (
    <div className='mx-auto max-w-7xl'>

      {/* product */}
      <div className='grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2'>

        {/* left */}
        <div>
          <div>
            <div className='overflow-hidden rounded-3xl border'>
              <img
                src={selectimage}
                alt=''
                className='w-full object-cover'
              />
            </div>

            {/* child image for select */}
            <div className='grid grid-cols-4'>
              {product.imgs.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setselectimage(image)}
                  className={`overflow-hidden rounded-xl border-2 ${selectimage === image
                      ? "border-blue-500"
                      : "border-gray-200"
                    }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className='h-28 w-full object-cover'
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* right */}
        <div>

        </div>

      </div>

      {/* under (description....) */}
      <div>

      </div>

      {/* relate product */}
      <div className='grid grid-cols-1 lg:grid-cols-4'>
        {relateproduct.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
          />
        ))}
      </div>

    </div>
  )
}

export default ProductDetail
