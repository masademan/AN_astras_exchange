import { supabaseAdmin } from "@/lib/supabase-admin";

export async function getProfileByEmail(email) {
    const { data, error } = await supabaseAdmin
    .from("users")
    .select("id,email,full_name,role")
    .eq("email", email.toLowerCase())
    .single();

    if (error) throw new Error(error.message);

    return data;
};

export async function getAccountForUser(userID) {
    const { data, error } = await supabaseAdmin
        .from("accounts")
        .select("id,user_id,balance,created_at_utc")
        .eq("user_id", userID)
        .single();
};