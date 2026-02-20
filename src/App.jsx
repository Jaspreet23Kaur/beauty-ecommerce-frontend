
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom"

import HomePage from "./Components/Pages/HomePage"
import ContactPage from "./Components/Pages/ContactPage"
import Navbar from "./Components/Navbar"
import ProductPage from "./Components/Pages/ProductPage"
import GalleryPage from "./Components/Pages/GalleryPage"
import CartPage from "./Components/Pages/CartPage"
import LoginPage from "./Components/Pages/LoginPge"
import Footer from "./Components/Footer"

const App = () => {

  const Layout = () => {
    return (
      <>
        <Navbar />
        <Outlet />
        <Footer />
      </>
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App