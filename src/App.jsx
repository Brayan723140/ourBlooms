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
      </Routes>
    </>
  )
}

export default App
