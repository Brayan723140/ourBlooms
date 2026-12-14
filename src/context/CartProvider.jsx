import { useMemo, useState } from 'react'
import { CartContext } from './CartContext.jsx'

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([])

    function addToCart(product) {
        setCartItems((currentItems) => {
            const existingItem = currentItems.find((item) => item.id === product.id)
            if (existingItem) {
                return currentItems.map((item) => (
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                ))
            }

            return [...currentItems, {
                id: product.id,
                name: product.name,
                price: product.price,
                image_url: product.image_url,
                quantity: 1,
            }]
        })
    }

    function removeFromCart(id) {
        setCartItems((currentItems) => currentItems.filter((item) => item.id !== id))
    }

    function updateQuantity(id, quantity) {
        if (quantity < 1) {
            removeFromCart(id)
            return
        }

        setCartItems((currentItems) => currentItems.map((item) => (
            item.id === id ? { ...item, quantity } : item
        )))
    }

    function clearCart() {
        setCartItems([])
    }

    const cartCount = useMemo(
        () => cartItems.reduce((count, item) => count + item.quantity, 0),
        [cartItems],
    )
    const cartTotal = useMemo(
        () => cartItems.reduce(
            (totalCents, item) => totalCents + Math.round(Number(item.price) * 100) * item.quantity,
            0,
        ) / 100,
        [cartItems],
    )

    const value = {
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
    }

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
