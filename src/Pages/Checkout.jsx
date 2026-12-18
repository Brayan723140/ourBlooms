import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import { createOrder } from '../services/orders.js'
import { formatPrice } from '../utils/formatPrice.js'
import '../Styles/Shop.css'

function getNameParts(fullName) {
    const parts = fullName.trim().split(/\s+/).filter(Boolean)
    if (parts.length < 2) {
        return { first_name: parts[0] ?? '', middle_name: '', last_name: '' }
    }

    return {
        first_name: parts[0],
        middle_name: parts.slice(1, -1).join(' '),
        last_name: parts[parts.length - 1],
    }
}

function Checkout() {
    const { user } = useAuth()
    const { cartItems, cartTotal, clearCart } = useCart()
    const userMetadata = user.user_metadata ?? {}
    const savedName = [
        userMetadata.first_name,
        userMetadata.middle_name,
        userMetadata.last_name,
    ].filter(Boolean).join(' ') || userMetadata.full_name || userMetadata.name || ''
    const [customer, setCustomer] = useState({
        ...getNameParts(savedName),
        email: user.email ?? '',
        phone: '',
        street_address: '',
        apartment: '',
        city: '',
        state: '',
        postal_code: '',
    })
    const [validationError, setValidationError] = useState('')
    const [submissionError, setSubmissionError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [placedOrderId, setPlacedOrderId] = useState(null)

    if (placedOrderId) {
        return <Navigate to={`/order-confirmation/${placedOrderId}`} replace />
    }

    if (cartItems.length === 0) {
        return <Navigate to="/cart" replace />
    }

    function updateCustomer(event) {
        const { name, value } = event.target
        setCustomer((currentCustomer) => ({ ...currentCustomer, [name]: value }))
    }

    function validateCustomer() {
        if (!customer.first_name.trim()) return 'Please enter your first name.'
        if (!customer.last_name.trim()) return 'Please enter your last name.'
        if (!customer.email.trim() || !customer.email.includes('@')) {
            return 'Please enter a valid email address containing @.'
        }
        if (customer.phone.replace(/\D/g, '').length < 10) {
            return 'Please enter a phone number with at least 10 digits.'
        }
        if (!customer.street_address.trim()) return 'Please enter your street address.'
        if (!customer.city.trim()) return 'Please enter your city.'
        if (!customer.state.trim()) return 'Please enter your state or province.'
        if (!customer.postal_code.trim()) return 'Please enter your ZIP or postal code.'
        return ''
    }

    async function handleSubmit(event) {
        event.preventDefault()
        setSubmissionError('')
        const problem = validateCustomer()
        setValidationError(problem)
        if (problem) return

        setIsSubmitting(true)
        try {
            const { data, error } = await createOrder(customer, cartItems, cartTotal)
            if (error) {
                console.error('Could not place order:', error)
                setSubmissionError('We could not place your order. Please try again.')
                return
            }

            setPlacedOrderId(data.id)
            clearCart()
        } catch (error) {
            console.error('Could not place order:', error)
            setSubmissionError('We could not place your order. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <main className="shop-page">
            <h1 className="heading1">Checkout</h1>
            <div className="checkout-layout">
                <form className="checkout-form" onSubmit={handleSubmit} noValidate>
                    <div className="checkout-fields-row name-fields">
                        <div>
                            <label htmlFor="first_name">First name</label>
                            <input
                                id="first_name"
                                name="first_name"
                                autoComplete="given-name"
                                value={customer.first_name}
                                onChange={updateCustomer}
                            />
                        </div>
                        <div>
                            <label htmlFor="middle_name">Middle name <span>(optional)</span></label>
                            <input
                                id="middle_name"
                                name="middle_name"
                                autoComplete="additional-name"
                                value={customer.middle_name}
                                onChange={updateCustomer}
                            />
                        </div>
                        <div>
                            <label htmlFor="last_name">Last name</label>
                            <input
                                id="last_name"
                                name="last_name"
                                autoComplete="family-name"
                                value={customer.last_name}
                                onChange={updateCustomer}
                            />
                        </div>
                    </div>

                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={customer.email}
                        onChange={updateCustomer}
                    />

                    <label htmlFor="phone">Phone</label>
                    <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={customer.phone}
                        onChange={updateCustomer}
                    />

                    <label htmlFor="street_address">Street address</label>
                    <input
                        id="street_address"
                        name="street_address"
                        autoComplete="address-line1"
                        value={customer.street_address}
                        onChange={updateCustomer}
                    />

                    <label htmlFor="apartment">Apartment, suite, or unit <span>(optional)</span></label>
                    <input
                        id="apartment"
                        name="apartment"
                        autoComplete="address-line2"
                        value={customer.apartment}
                        onChange={updateCustomer}
                    />

                    <div className="checkout-fields-row address-fields">
                        <div>
                            <label htmlFor="city">City</label>
                            <input
                                id="city"
                                name="city"
                                autoComplete="address-level2"
                                value={customer.city}
                                onChange={updateCustomer}
                            />
                        </div>
                        <div>
                            <label htmlFor="state">State / Province</label>
                            <input
                                id="state"
                                name="state"
                                autoComplete="address-level1"
                                value={customer.state}
                                onChange={updateCustomer}
                            />
                        </div>
                        <div>
                            <label htmlFor="postal_code">ZIP / Postal code</label>
                            <input
                                id="postal_code"
                                name="postal_code"
                                autoComplete="postal-code"
                                value={customer.postal_code}
                                onChange={updateCustomer}
                            />
                        </div>
                    </div>

                    {validationError && <p className="shop-error" role="alert">{validationError}</p>}
                    {submissionError && <p className="shop-error" role="alert">{submissionError}</p>}
                    <button className="shop-button" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Placing order…' : 'Place order'}
                    </button>
                </form>

                <aside className="order-summary">
                    <h2 className="heading3">Order summary</h2>
                    <ul>
                        {cartItems.map((item) => (
                            <li key={item.id}>
                                <span>{item.name} × {item.quantity}</span>
                                <strong>{formatPrice(Number(item.price) * item.quantity)}</strong>
                            </li>
                        ))}
                    </ul>
                    <p className="paragraph1">Total <strong>{formatPrice(cartTotal)}</strong></p>
                    <Link to="/cart">Return to cart</Link>
                </aside>
            </div>
        </main>
    )
}

export default Checkout
