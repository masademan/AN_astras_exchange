"use server";

import {
    getUserByName,
} from "@/lib/data";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { redirect } from "next/navigation";

export async function getProfileInfoByName(name) {
    return await getUserByName(name);
};

export async function setRole(prevState_, formData) {
    const userChosenName = String(formData.get("userChosen") ?? "").trim();
    const roleChosen = String(formData.get("roleChosen") ?? "").trim();

    const userProfileChosen = await getUserByName(userChosenName);

    const { error } = await supabaseAdmin
        .from("users")
        .update({ role: roleChosen })
        .eq("id", userProfileChosen.id);

    if (error) throw new Error(error.message);

    redirect("/admin");
};