import { supabase } from '../database/supabase.js'

export async function createOrder(customer, items, total) {
    const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
            customer_name: customer.customer_name,
            email: customer.email,
            phone: customer.phone,
            address: customer.address,
            total: Number(total.toFixed(2)),
        })
        .select()
        .single()

    if (orderError) {
        return { data: null, error: orderError }
    }

    const orderItems = items.map((item) => ({
        order_id: order.id,
        product_id: item.id,
        quantity: item.quantity,
        unit_price: Number(item.price).toFixed(2),
    }))

    const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems)

    return { data: order, error: itemsError }
}

export async function getOrderById(id) {
    const { data, error } = await supabase
        .from('orders')
        .select('*, order_items(id, product_id, quantity, unit_price, products(name, image_url))')
        .eq('id', id)
        .single()

    return { data, error }
}
