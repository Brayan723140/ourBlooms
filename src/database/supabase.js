import {createClient} from '@supabase/supabase-js'

const configuredSupabaseURL = import.meta.env.VITE_SUPABASE_URL
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY

if (!configuredSupabaseURL || !supabasePublishableKey) {
    throw new Error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY')
}

const isCodespacesDev =
    import.meta.env.DEV &&
    new URL(configuredSupabaseURL).hostname.endsWith('.app.github.dev')
const supabaseURL = isCodespacesDev
    ? `${window.location.origin}/supabase`
    : configuredSupabaseURL

export const supabase = createClient(supabaseURL, supabasePublishableKey)