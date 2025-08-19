import { useParams } from "react-router-dom";
import { useState, useEffect,useContext } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { CartContext } from '../context';

export default function ProductInfo() {
  const { id } = useParams();
  const [product, setProduct] = useState({});
   const { addToCart } = useContext(CartContext);

  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to load product");
      });
  }, [id]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white shadow-lg rounded-lg p-8 max-w-5xl">
        
       
        <div className="flex justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="w-full max-w-sm rounded-lg object-contain"
          />
        </div>
      
        <div className="flex flex-col justify-center">
          <h1 className="text-2xl font-bold mb-4">{product.title}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-xl font-semibold text-green-600 mb-6">
            ${product.price}
          </p>
          <button onClick={() => addToCart(product) } className="bg-stone-600 text-white px-6 py-2 rounded-lg hover:bg-stone-700 transition">Add to Cart</button>

         
         <br />
          <Link to="/">
          <button className="bg-stone-600 text-white px-6 py-2 rounded-lg hover:bg-stone-700 transition">
            Back</button></Link>
        </div>

      </div>
    </div>
  );
}
