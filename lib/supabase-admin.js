import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const service_key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL in .env file");
}

if (!service_key) {
    throw new Error("Missing SUPABASE_SERVICE_ROLE_KEY in .env file");
}

// Server-only client
export const supabaseAdmin = createClient(url, service_key, { auth: { autoRefreshToken: false, persistSession: false }});