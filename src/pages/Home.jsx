import { useContext } from "react";
import { MyProducts } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const { productsData } = useContext(MyProducts);

  
  return (
    <div className="grid grid-cols-4 gap-6 p-8">
      {
        productsData.map((product)=>{
          return <ProductCard key={product.id} product={product}/>
        })
      }
    </div>
  )
}

export default Home