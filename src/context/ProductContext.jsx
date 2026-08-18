import { createContext, useContext, useState } from "react";
import { Children } from "react";
import { ProductData } from "../Data/ProductData";

export const ProductContext = createContext({});

export const ProductProvider = ({ children }) => {
    const [product, setProduct] = useState(ProductData);
    const [selectbrand, setselectBrand] = useState("All");
    const [selectCategory, setselectCategory] = useState("All");

    const filterProduct = () => {
        return product.filter(
            (item) => {
                const Brand = selectbrand === "All" || item.brand === selectbrand;

                const Category =
                    selectCategory === "All" || item.category === selectCategory;

                return Brand && Category;
            },
            [product, selectCategory, selectbrand],
        );
    };

    return (
        <ProductContext.Provider
            value={{
                product,
                selectCategory,
                setselectBrand,
                setselectCategory,
                selectbrand,
                setProduct,
                filterProduct,
            }}
        >
            {children}
        </ProductContext.Provider>
    );
};

export const useProduct = () => useContext(ProductContext);
