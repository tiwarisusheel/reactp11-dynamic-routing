import { createContext, useEffect, useState } from "react";
import axios from "axios"

export const MyProducts = createContext();

export const ProductsProvider = ({children}) =>{
   const [productsData, setProductsData] = useState([]);
   
   console.log(productsData)

   const GetProducts = async () =>{
    try {
        const res = await axios.get("https://fakestoreapi.com/products");
        setProductsData(res.data);
    } catch (error) {
        console.log("error is:", error)
    }
  }  

  useEffect(()=>{
    GetProducts();
  }, [])


   return (
   <MyProducts.Provider value={{productsData, setProductsData}}>
    {children}
   </MyProducts.Provider>
   )
}