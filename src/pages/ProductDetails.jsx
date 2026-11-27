import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router"

const ProductDetails = () => {
  const [singleProduct, setSingleProducts] = useState({});
  console.log(singleProduct)
  const {id} = useParams();
  
  const SingleProduct = async () =>{
    try {
        let res = await axios.get(`https://fakestoreapi.com/products/${id}`);
        setSingleProducts(res.data);
    } catch (error) {
        console.log("single product api error:", error)
    }
  }

  useEffect(()=>{
    SingleProduct();
  }, [])


  return (
     <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-6xl rounded-2xl bg-white p-8 shadow-sm">

        <div className="grid gap-10 md:grid-cols-2">

          {/* Product Image */}
          <div className="flex min-h-[450px] items-center justify-center rounded-xl bg-gray-50 p-10">
            <img
              src={singleProduct.image}
              alt={singleProduct.title}
              className="max-h-[400px] w-full object-contain"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">

            {/* Category */}
            <p className="mb-3 text-sm font-medium uppercase tracking-wide text-gray-500">
              {singleProduct.category}
            </p>

            {/* Title */}
            <h1 className="text-3xl font-bold leading-tight text-gray-900">
              {singleProduct.title}
            </h1>

            {/* Rating */}
            <div className="mt-5 flex items-center gap-3">
              <span className="rounded-md bg-yellow-100 px-3 py-1.5 text-sm font-semibold text-yellow-700">
                ⭐ {singleProduct?.rating?.rate}
              </span>

              <span className="text-sm text-gray-500">
                {singleProduct?.rating?.count} reviews
              </span>
            </div>

            {/* Price */}
            <p className="mt-6 text-4xl font-bold text-gray-900">
              ${singleProduct.price}
            </p>

            {/* Description */}
            <div className="mt-6">
              <h2 className="mb-2 text-lg font-semibold text-gray-900">
                Description
              </h2>

              <p className="leading-7 text-gray-600">
                {singleProduct.description}
              </p>
            </div>

            {/* Quantity + Cart */}
            <div className="mt-8 flex items-center gap-4">

              <div className="flex items-center overflow-hidden rounded-lg border border-gray-300">
                <button className="flex h-11 w-11 items-center justify-center text-xl hover:bg-gray-100">
                  −
                </button>

                <span className="flex h-11 min-w-12 items-center justify-center border-x border-gray-300 px-4 font-semibold">
                  1
                </span>

                <button className="flex h-11 w-11 items-center justify-center text-xl hover:bg-gray-100">
                  +
                </button>
              </div>

              <button
                className="flex-1 rounded-lg bg-black px-6 py-3 font-medium text-white transition hover:bg-gray-800"
              >
                Add to Cart
              </button>

            </div>

            {/* Extra Info */}
            <div className="mt-8 border-t border-gray-200 pt-6">
              <div className="flex justify-between py-2 text-sm">
                <span className="text-gray-500">Product ID</span>
                <span className="font-medium text-gray-900">
                  #{singleProduct.id}
                </span>
              </div>

              <div className="flex justify-between py-2 text-sm">
                <span className="text-gray-500">Category</span>
                <span className="font-medium capitalize text-gray-900">
                  {singleProduct.category}
                </span>
              </div>

              <div className="flex justify-between py-2 text-sm">
                <span className="text-gray-500">Rating</span>
                <span className="font-medium text-gray-900">
                  {singleProduct?.rating?.rate} / 5
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails