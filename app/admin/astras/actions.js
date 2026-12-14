"use server";

import { auth } from "@/auth";
import {
    getUserByName,
    getAccountForUser,
} from "@/lib/data";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { redirect } from "next/navigation";

export async function getProfileInfoByName(name) {
    return await getUserByName(name);
};

export async function getAccountByUserID(userID) {
    return await getAccountForUser(userID);
}

export async function transferASTAdmin(prevState_, formData) {
    // TODO
};