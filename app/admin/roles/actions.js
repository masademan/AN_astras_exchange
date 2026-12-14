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
    console.log("test");

    redirect("/admin");
};