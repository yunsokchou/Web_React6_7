import ProductCard from "./component/product/ProductCard";
import { ProductData } from "./Data/ProductData";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./page/Homepage";
import Mainlayout from "./component/layout/Mainlayout";
import ProductDetail from "./component/product/ProductDetail";
import Shoppage from "./page/Shoppage";
import ShoppingCart from "./page/ShoppingCart";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path='/' element={<Mainlayout />}>
        <Route path='/' element={<Homepage />}/>
        <Route path='/product/:id' element={<ProductDetail/>}/>
        <Route path='/shop' element={<Shoppage/>}/>
      <Route path="/shopingcart" element={<ShoppingCart/>}/>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;