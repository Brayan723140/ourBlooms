import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatPrice } from '../utils/formatPrice.js'
import '../Styles/Shop.css'

function Cart() {
    const { cartItems, cartTotal, removeFromCart, updateQuantity } = useCart()

    return (
        <main className="shop-page">
            <h1 className="heading1">Your cart</h1>
            {cartItems.length === 0 ? (
                <section className="empty-cart">
                    <p className="paragraph1">Your cart is empty</p>
                    <Link className="shop-button" to="/menu">Continue shopping</Link>
                </section>
            ) : (
                <>
                    <div className="cart-list">
                        {cartItems.map((item) => (
                            <article className="cart-item" key={item.id}>
                                <img src={item.image_url} alt={item.name} />
                                <div className="cart-item-details">
                                    <h2 className="heading4">{item.name}</h2>
                                    <p className="paragraph1">{formatPrice(item.price)} each</p>
                                    <div className="quantity-controls" aria-label={`Quantity for ${item.name}`}>
                                        <button
                                            type="button"
                                            aria-label={`Decrease ${item.name} quantity`}
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                        >
                                            −
                                        </button>
                                        <span aria-live="polite">{item.quantity}</span>
                                        <button
                                            type="button"
                                            aria-label={`Increase ${item.name} quantity`}
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                                <p className="cart-line-total">{formatPrice(Number(item.price) * item.quantity)}</p>
                                <button
                                    className="text-button remove-item"
                                    type="button"
                                    onClick={() => removeFromCart(item.id)}
                                >
                                    Remove
                                </button>
                            </article>
                        ))}
                    </div>
                    <section className="cart-summary">
                        <p className="paragraph1">Order total <strong>{formatPrice(cartTotal)}</strong></p>
                        <Link className="shop-button" to="/checkout">Proceed to checkout</Link>
                    </section>
                </>
            )}
        </main>
    )
}

export default Cart
