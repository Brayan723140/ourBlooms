
import '../Styles/App.css'
import '../Styles/Navbar.css'
import { formatPrice } from '../utils/formatPrice.js'

function Seasonal_Arrangements({ name, price, image, stock, authLoading, canAddToCart, onAddToCart }) {
    const buttonLabel = stock === 0
        ? 'Sold out'
        : authLoading
            ? 'Checking account…'
            : canAddToCart
                ? 'Add to cart'
                : 'Sign in to add'

    return (
        <div className="seasonal-item">
            <h2 className="heading2 seasonal-title">{name}</h2>
            <p className="paragraph1 seasonal-price">{formatPrice(price)}/Bunch</p>
            <img className="seasonal-image" src={image} alt={name} />
            <button
                className="shop-add-button"
                type="button"
                onClick={onAddToCart}
                disabled={stock === 0 || authLoading}
            >
                {buttonLabel}
            </button>
        </div>
    )
}

export default Seasonal_Arrangements