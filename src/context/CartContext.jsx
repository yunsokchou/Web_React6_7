
import React, {createContext, useContext, useState} from 'react';
import { Children } from 'react';


export const CartContext = createContext();

export function CartProvider ({children}) {

    const [cart, setCart] = useState([]);

    const addToCart = (product) => {
        setCart((currentCart) => {
            const existingProduct = currentCart.find(
                (item) => item.id === product.id
            );

            if (existingProduct) {
                return currentCart.map((item) =>
                    item.id === product.id
                     ? {
                        ...item,
                        quantity: item.quantity+1,
                      }
                    : item  

                );
            }

            return [
                ...currentCart,
                {
                    ...product,
                    quantity: 1,
                },
            ];

        });
    };

    const removeFromCart = (productId) => {
        setCart((currentCart) => 
            currentCart.filter((item) => item.id !== productId)
        );
    };

    const increaseQuantity = (productId) => {
        setCart ((currentCart) =>
            currentCart.map((item) => 
                item.id === productId 
                 ? {
                    ...item,
                        quantity: item.quantity+1,
                 }
                : item  

            )
        );
    };

    const decreaseQuantity = (productId) => {
        setCart ((currentCart))
    }

    return(
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                increaseQuantity,
                decreaseQuantity,
      }}>
      {children}
            
        </CartContext.Provider>
    )
}
