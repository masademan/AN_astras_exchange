"use server";

import { auth } from "@/auth";
import {
    getUserByName,
    getAccountForUser,
} from "@/lib/data";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { redirect } from "next/navigation";

const MAX_DESC_LENGTH = 100;

export async function getProfileInfoByName(name) {
    return await getUserByName(name);
};

export async function getAccountByUserID(userID) {
    return await getAccountForUser(userID);
}

export async function transferASTAdmin(prevState_, formData) {
    const senderName = String(formData.get("sender") ?? "").trim();
    const receiverName = String(formData.get("receiver") ?? "").trim();
    
    const senderProfile = await getUserByName(senderName);
    const senderAccount = await getAccountForUser(senderProfile.id);
    const receiverProfile = await getUserByName(receiverName);
    const receiverAccount = await getAccountForUser(receiverProfile.id);

    const rawAmount = String(formData.get("amount") ?? "");
    const description = String(formData.get("description") ?? "");

    if (!/^[1-9][0-9]*$/.test(rawAmount)) {
        return { error: "Enter a whole number greater than 0" };
    }
    if (description.length > MAX_DESC_LENGTH) {
        return { error: `Description cannot exceed ${MAX_DESC_LENGTH} characters` };
    }

    const amount = Number(rawAmount);
    if (senderName !== "ADMIN" && amount > senderAccount.balance) {
        return { error: "Insufficient Astras" };
    }

    // Transfer Astras
    if (senderName !== "ADMIN") {
        const { error: senderAccountError } = await supabaseAdmin
            .from("accounts")
            .update({ balance: senderAccount.balance - amount })
            .eq("id", senderAccount.id);

            if (senderAccountError) throw new Error(senderAccountError.message);
    }

    if (receiverName !== "ADMIN") {
        const { error: receiverAccountError } = await supabaseAdmin
            .from("accounts")
            .update({ balance: receiverAccount.balance + amount })
            .eq("id", receiverAccount.id);

        if (receiverAccountError) throw new Error(receiverAccountError.message);
    }

    // Add transaction to database
    const { error: transactionError } = await supabaseAdmin
        .from("transactions")
        .insert(
            { amount: amount, description: description,  from_account_id: senderAccount.id, to_account_id: receiverAccount.id }
        );

    if (transactionError) throw new Error(transactionError.message);

    redirect(`/admin/astras/success?senderId=${senderProfile.id}&receiverId=${receiverProfile.id}&amount=${amount}`);
};