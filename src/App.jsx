import './Styles/App.css'
import { Routes, Route } from 'react-router-dom'
import StartPage from './Pages/StartPage'
import Menu from './Pages/Menu'
import About from './Pages/About'
import Contact from './Pages/Contact'
import NavBar from './Components/Navbar'
import SignUp from './Pages/SignUp.jsx'
import Login from './Pages/Login.jsx'
import Forgot from './Pages/Forgot.jsx'
import NewPass from './Pages/NewPass.jsx'
import EmailConfirmed from './Pages/EmailConfirmed.jsx'
import Account from './Pages/Account.jsx'
import Cart from './Pages/Cart.jsx'
import Checkout from './Pages/Checkout.jsx'
import OrderConfirmation from './Pages/OrderConfirmation.jsx'
import ProtectedRoute from './Components/ProtectedRoute.jsx'

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element= {<Contact />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot" element={<Forgot />} />
        <Route path="/newpass" element={<NewPass/>} />
        <Route path="/confirmed" element={<EmailConfirmed />} />
        <Route path="/account" element={<Account />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        } />
        <Route path="/order-confirmation/:id" element={
          <ProtectedRoute>
            <OrderConfirmation />
          </ProtectedRoute>
        } />

      </Routes>
    </>
  )
}

export default App
