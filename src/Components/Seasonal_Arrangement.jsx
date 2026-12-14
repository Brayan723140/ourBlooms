
import '../Styles/App.css'
import '../Styles/Navbar.css'
import { formatPrice } from '../utils/formatPrice.js'

function Seasonal_Arrangements({ name, price, image, stock, onAddToCart }) {
    return (
        <div className="seasonal-item">
            <h2 className="heading2 seasonal-title">{name}</h2>
            <p className="paragraph1 seasonal-price">{formatPrice(price)}/Bunch</p>
            <img className="seasonal-image" src={image} alt={name} />
            <button
                className="shop-add-button"
                type="button"
                onClick={onAddToCart}
                disabled={stock === 0}
            >
                {stock === 0 ? 'Sold out' : 'Add to cart'}
            </button>
        </div>
    )
}

export default Seasonal_Arrangements