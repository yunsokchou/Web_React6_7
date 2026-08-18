import ProductCard from "./component/product/ProductCard";
import { ProductData } from "./Data/ProductData";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./page/Homepage";
import Mainlayout from "./component/layout/Mainlayout";
import ProductDetail from "./component/product/ProductDetail";
import Shoppage from "./page/Shoppage";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path='/' element={<Mainlayout />}>
        <Route path='/' element={<Homepage />}/>
        <Route path='/' element={<ProductDetail/>}/>
        <Route path='/' element={<Shoppage/>}/>
      
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;