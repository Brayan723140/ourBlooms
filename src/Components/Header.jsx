// Steven Gonell
// 11/13/2026
import headerImage from '../assets/Header.png'
import blueFlower from '../assets/BlueFlower.png'
import screenWidth from '../hooks/useScreenSize'
import useState from 'react'
function Header() {
    const width = screenWidth()
    const image = width < 768 ? blueFlower : headerImage  
    return (
        <header>
            <img className="header-image" src={image} alt="Header" />
        </header>
    )
}

export default Header