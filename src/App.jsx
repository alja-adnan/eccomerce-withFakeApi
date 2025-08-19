import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Hero from "./components/hero"
import NavBar from "./components/navBar"
import Footer from "./components/footer"
import Products from "./components/products"
import ProductInfo from './pages/productInfo.jsx';
import Card from './pages/card.jsx';
import { CartProvider } from './context';


function App() {
  

  return (
    <div>
      <CartProvider>
       <BrowserRouter>
       <NavBar/>
       
       <Routes>
        <Route path="/" element={
          <>
              <Hero/>
             <Products/>
          </>
        } />
        <Route path='/product/:id' element={<ProductInfo/>}></Route>
        <Route path='/card'element={<Card/>}></Route>

       </Routes>
      <Footer/>
       </BrowserRouter>
       </CartProvider>
      
    </div>
  )
}

export default App
