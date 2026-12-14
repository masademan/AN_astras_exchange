"use server";

import { auth } from "@/auth";
import {
    requireProfile,
    getAccountForUser,
    getUserByName,
    isFrozen,
    isBanned
} from "@/lib/data";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { redirect } from "next/navigation";

const MAX_DESC_LENGTH = 100;

export async function checkRecipient(recipientName) {
    const session = await auth();
    if (!session?.user) return { status: "unauthorized", avatarUrl: null };

    const name = recipientName.trim();
    if (!name) return { status: "empty", avatarUrl: null };

    const recipient = await getUserByName(name);

    if (!recipient) return { status: "not_found", avatarUrl: null };
    if (isFrozen(recipient.role) || isBanned(recipient.role)) return { status: "frozen", avatarUrl: recipient.avatar_url };

    return { status: "ok", avatarUrl: recipient.avatar_url };
}

export async function transferAST(prevState_, formData) {
    const session = await auth();
    if (!session?.user) return { error: "Not logged in" };

    const profile = await requireProfile();
    const senderAccount = await getAccountForUser(profile.id);
    if (!senderAccount) return { error: "Sender account not found" };

    const recipientName = String(formData.get("recipient") ?? "").trim();
    const rawAmount = String(formData.get("amount") ?? "");
    const description = String(formData.get("description") ?? "");

    if (!/^[1-9][0-9]*$/.test(rawAmount)) {
        return { error: "Enter a whole number greater than 0" };
    }
    if (description.length > MAX_DESC_LENGTH) {
        return { error: `Description cannot exceed ${MAX_DESC_LENGTH} characters` };
    }

    const amount = Number(rawAmount);
    if (amount > senderAccount.balance) {
        return { error: "Insufficient Astras" };
    }

    const recipient = await getUserByName(recipientName);
    const recipientAccount = await getAccountForUser(recipient.id);
    if (!recipient) return { error: "Recipient does not exist" };
    if (isFrozen(recipient.role) || isBanned(recipient.role)) return { error: "Recipient account is frozen" };
    if (recipientAccount.id === senderAccount.id) return { error: "You cannot transfer to yourself" };


    // Transfer the Astras
    const { error: senderAccountError } = await supabaseAdmin
        .from("accounts")
        .update({ balance: senderAccount.balance - amount })
        .eq("id", senderAccount.id);

    if (senderAccountError) throw new Error(senderAccountError.message);

    const { error: recipientAccountError } = await supabaseAdmin
        .from("accounts")
        .update({ balance: recipientAccount.balance + amount })
        .eq("id", recipientAccount.id);

    if (recipientAccountError) throw new Error(recipientAccountError.message);


    // Add transaction to database
    const { error: transactionError } = await supabaseAdmin
        .from("transactions")
        .insert(
            { amount: amount, description: description,  from_account_id: senderAccount.id, to_account_id: recipientAccount.id }
        );

    if (transactionError) throw new Error(transactionError.message);
    
    redirect(`/transfer/success?recipientId=${recipient.id}&amount=${amount}`);
    // return { error: null, success: `Sent ${amount.toLocaleString()} AST to ${recipientName}!` };
}