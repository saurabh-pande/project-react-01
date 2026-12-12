import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// null when the variables are missing, so the rest of the site still loads.
export const supabase = url && key ? createClient(url, key) : null
