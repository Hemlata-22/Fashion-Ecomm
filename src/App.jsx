import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route,Routes } from 'react-router-dom'
import Index from './Page/Index'
import About from './Page/About'
import BlogDetails from './Page/BlogDetails'
import Blog from './Page/Blog'
import Checkout from './Page/Checkout'
import Contact from './Page/Contact'
import ShopDetails from './Page/ShopDetails'
import Shop from './Page/Shop'
import ShoppingCart from './Page/ShoppingCart'
import SignUp from './Component/SignUp'
import Login from './Component/Login'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Index/>} />
      <Route path='/index.html' element={<Index/>} />
      <Route path='/shop.html' element={<Shop/>} />
      <Route path='/blog.html' element={<Blog/>} />
      <Route path='/contact.html' element={<Contact/>} />
      <Route path='/signup.html' element={<SignUp/>} />
      <Route path='/login.html' element={<Login/>} />

      {/* sub routes Pages */}
      <Route path='/about.html' element={<About/>} />
      <Route path='/shop-details.html' element={<ShopDetails/>} />
      <Route path='/shopping-cart.html' element={<ShoppingCart/>} />
      <Route path='/checkout.html' element={<Checkout/>} />
      <Route path='/blog-details.html' element={<BlogDetails/>} />

    </Routes>
    </BrowserRouter>

    </>
  )
}

export default App
