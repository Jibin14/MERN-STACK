import {createContext, useState} from "react";

export const ProductContext = createContext();

export const ProductContextProvider = ({children})=>{

    const [products,setProducts] = useState([]);
    const setAllProducts = (productList)=>{
        setProducts(productList)

    }
    return(
        <ProductContext.Provider value={{products,setAllProducts}}>
            {children}
        </ProductContext.Provider>
    )

}