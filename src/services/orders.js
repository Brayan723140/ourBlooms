import { supabase } from '../database/supabase.js'

export async function createOrder(customer, items, total) {
    const firstName = customer.first_name.trim()
    const middleName = customer.middle_name?.trim() ?? ''
    const lastName = customer.last_name.trim()
    const streetAddress = customer.street_address.trim()
    const apartment = customer.apartment?.trim() ?? ''
    const city = customer.city.trim()
    const state = customer.state.trim()
    const postalCode = customer.postal_code.trim()
    const customerName = [firstName, middleName, lastName].filter(Boolean).join(' ')
    const address = [
        streetAddress,
        apartment,
        `${city}, ${state} ${postalCode}`,
    ].filter(Boolean).join(', ')

    const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({
            customer_name: customerName,
            email: customer.email.trim(),
            phone: customer.phone.trim(),
            address,
            total: Number(total.toFixed(2)),
            first_name: firstName,
            middle_name: middleName || null,
            last_name: lastName,
            street_address: streetAddress,
            apartment: apartment || null,
            city,
            state,
            postal_code: postalCode,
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
