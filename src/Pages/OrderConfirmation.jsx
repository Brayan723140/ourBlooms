import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getOrderById } from '../services/orders.js'
import { formatPrice } from '../utils/formatPrice.js'
import '../Styles/Shop.css'

function OrderConfirmation() {
    const { id } = useParams()
    const [order, setOrder] = useState(null)
    const [loading, setLoading] = useState(true)
    const [notFound, setNotFound] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        let isCurrent = true

        async function loadOrder() {
            try {
                const { data, error: orderError } = await getOrderById(id)
                if (!isCurrent) return

                if (orderError) {
                    if (orderError.code === 'PGRST116' || orderError.code === '22P02') {
                        setNotFound(true)
                    } else {
                        console.error('Could not load order:', orderError)
                        setError('Could not load this order. Please try again later.')
                    }
                    return
                }

                if (!data) {
                    setNotFound(true)
                    return
                }

                setOrder(data)
            } catch (loadError) {
                if (!isCurrent) return
                console.error('Could not load order:', loadError)
                setError('Could not load this order. Please try again later.')
            } finally {
                if (isCurrent) setLoading(false)
            }
        }

        loadOrder()
        return () => {
            isCurrent = false
        }
    }, [id])

    if (loading) {
        return <main className="shop-page"><p className="shop-status" role="status">Loading your order…</p></main>
    }

    if (notFound) {
        return (
            <main className="shop-page">
                <h1 className="heading1">Order not found</h1>
                <Link className="shop-button" to="/menu">Keep shopping</Link>
            </main>
        )
    }

    if (error) {
        return (
            <main className="shop-page">
                <p className="shop-error" role="alert">{error}</p>
                <Link className="shop-button" to="/menu">Keep shopping</Link>
            </main>
        )
    }

    return (
        <main className="shop-page confirmation-page">
            <h1 className="heading1">Thank you, {order.customer_name}!</h1>
            <p className="paragraph1">Your order number is <strong>{order.id}</strong>.</p>
            <h2 className="heading3">Order details</h2>
            <ul className="confirmation-items">
                {order.order_items.map((item) => (
                    <li key={item.id}>
                        <span>{item.products?.name ?? 'Product'} × {item.quantity}</span>
                        <strong>{formatPrice(Number(item.unit_price) * item.quantity)}</strong>
                    </li>
                ))}
            </ul>
            <p className="paragraph1 confirmation-total">Total: <strong>{formatPrice(order.total)}</strong></p>
            <section className="delivery-address">
                <h2 className="heading4">Delivery address</h2>
                <p className="paragraph1">{order.address}</p>
            </section>
            <Link className="shop-button" to="/menu">Keep shopping</Link>
        </main>
    )
}

export default OrderConfirmation
