import { supabase } from '../database/supabase.js'

export async function getProducts() {
    const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('name')

    return { data, error }
}
