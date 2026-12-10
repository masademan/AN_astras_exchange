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
        .maybeSingle();

    if (error) throw new Error(error.message);

    return data;
};

export async function getNameByAccountID(accountID) {
    //
};

export async function getRecentTransactions(accountID, max_transactions=15) {
    let query = supabaseAdmin
        .from("transactions")
        .select("id,amount,description,created_at,created_at_utc,from_account_id,to_account_id")
        .or(`from_account_id.eq.${accountID},to_account_id.eq.${accountID}`)
        .order("created_at_utc", { ascending: false });
    
    if (max_transactions !== null) {
        query = query.limit(max_transactions);
    }

    const { data, error } = await query;

    if (error) throw new Error(error.message);
    
    return data ?? [];
};

export async function requireProfile() {
    const { auth } = await import("@/auth");

    const session = await auth();
    if (!session?.user?.email) throw new Error("Please sign in");

    const profile = await getProfileByEmail(session.user.email);
    if (!profile) {
        throw new Error(
            "You don't have an account provisioned yet. Sign out and sign back in again."
        );
    }

    return profile;
};

export function isStaff(role) {
    let roles = [
        "teacher",
        "admin",
        "flowery",
        "masa",
        "economy collapser",
    ];
    return roles.includes(role);
}