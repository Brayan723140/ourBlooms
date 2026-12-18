
import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useScreenSize } from '../Hooks/useScreenSize'
import icons from '../assets/Icons.png'
import account from '../assets/account.png'
import '../Styles/Navbar.css'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'

function Navbar() {
    const screenWidth = useScreenSize()
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [logoutError, setLogoutError] = useState('')
    const isMobile = screenWidth < 768
    const { user, loading, logOut } = useAuth()
    const { cartCount } = useCart()
    const navigate = useNavigate()

    async function handleLogOut() {
        setLogoutError('')
        try {
            const { error } = await logOut()
            if (error) {
                setLogoutError(`Could not log out: ${error.message}`)
                return
            }
            setIsMenuOpen(false)
            navigate('/login')
        } catch (error) {
            setLogoutError(`Could not log out: ${error instanceof Error ? error.message : 'Please try again.'}`)
        }
    }

    return (
        <nav>
            <h1 className="name"><NavLink to="/">Jannat</NavLink></h1>
            {isMobile && (<button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}><img src={icons} alt="" /></button>)}
            {(!isMobile || isMenuOpen) && (
                <ul className="nav-links" id="nav-links">
                    <li className="menu-item"><NavLink to="/menu" onClick={() => setIsMenuOpen(false)}>MENU</NavLink></li>
                    <li className="menu-item"><NavLink to="/about" onClick={() => setIsMenuOpen(false)}>ABOUT</NavLink></li>
                    <li className="menu-item"><NavLink to="/contact" onClick={() => setIsMenuOpen(false)}>CONTACT</NavLink></li>
                    {user && (
                        <li className="menu-item">
                            <NavLink
                                to="/cart"
                                onClick={() => setIsMenuOpen(false)}
                                aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
                            >
                                CART {cartCount > 0 && (
                                    <span className="cart-count" aria-hidden="true">{cartCount}</span>
                                )}
                            </NavLink>
                        </li>
                    )}
                    {!loading && (user ? (
                        <>
                            <li className="menu-item"><NavLink to="/account" onClick={() => setIsMenuOpen(false)}>ACCOUNT</NavLink></li>
                            <li className="menu-item">
                                <button className="nav-auth-button" type="button" onClick={handleLogOut}>LOG OUT</button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li className="menu-item"><NavLink to="/login" onClick={() => setIsMenuOpen(false)}>LOG IN</NavLink></li>
                            <li className="menu-item">
                                <NavLink to="/signup" onClick={() => setIsMenuOpen(false)}>
                                    SIGN UP <img src={account} alt="" />
                                </NavLink>
                            </li>
                        </>
                    ))}
                </ul>
            )}
            {logoutError && <p className="nav-error" role="alert">{logoutError}</p>}
            <hr></hr>
        </nav>
    )
}

export default Navbar