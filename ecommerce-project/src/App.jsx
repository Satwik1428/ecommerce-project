import { Routes, Route } from 'react-router';
import { HomePage } from './pages/HomePage'
import { CheckoutPage } from './pages/CheckoutPage'
import { OrdersPage } from './pages/OrdersPage'
import './App.css'
//route adds a page to our web page and routes tell react all the pages that are there in the website
//path is the URL path of the page (for home page it is /{empty}) we can also use index instead of path="/"

function App() {
  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="checkout" element={<CheckoutPage />} />
      <Route path="orders" element={<OrdersPage />} />
    </Routes>
  )
}
export default App
