
import headerImage from '../assets/Header.png'
import blueFlower from '../assets/blueFlower.png'
import screenWidth from '../Hooks/useScreenSize.jsx'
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