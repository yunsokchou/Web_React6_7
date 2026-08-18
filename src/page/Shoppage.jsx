import React, { useState } from 'react'
import ProductDetail from '../component/product/ProductDetail'
import ProductCard from '../component/product/ProductCard';

function Shoppage() {
    const [product, setproduct] = useState(ProductDetail);
    const [selectbrand, setselectbrand] = useState("");
    const [selectcategory, setselectcategory] = useState("");

    const filterproduct = product.filter((item)=>{
        const Brand = selectbrand === "" || item.brand === selectbrand;
        const Category = selectcategory === "" || item.Category === selectcategory;

        return Brand && Category;
    })
  return (
    <div className='mt-10 m-auto w-7xl max-w-full px-4'>
        <select 
        value={selectbrand}
        onChange={(e)=>setselectbrand(e.target.value)}>
            <option value="">ALL</option>
            <option value="ASUS">ASUS</option>
            <option value="Apple">Apple</option>

        </select>

        <select 
        value={(e)=>selectcategory} 
        onChange={(e)=>setselectcategory(e.target.value)}>
            <option value="">All Categiry</option>
            <option value="Laptop">Laptop</option>
            <option value="Smartphone">Smartphoe</option>
            
        </select>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
            {filterproduct.map((item)=>(
                <ProductCard key={item.id} product={item}/>
            ))}

        </div>
        
    </div>
  )
}

export default Shoppage