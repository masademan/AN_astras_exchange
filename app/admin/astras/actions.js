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