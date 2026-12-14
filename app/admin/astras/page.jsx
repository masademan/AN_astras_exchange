import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/auth";
import {
    getAllUserFullNames,
    requireProfile,
    isStaff,
} from "@/lib/data";
import Loading from "@/app/components/loadingMessage";
import AdminAstras from "./AdminAstras";

async function Astras() {
    await connection();
    const session = await auth();

    if (!session?.user) {
        redirect('/login');
    }

    let profile;
    try {
        profile = await requireProfile();
    } catch {
        redirect('/login');
    }

    if (!isStaff(profile.role)) {
        redirect("/dashboard");
    }
    
    const allRecipientFullNames = await getAllUserFullNames();
    allRecipientFullNames.unshift("---");
    
    const allSenderFullNames = await getAllUserFullNames();
    allSenderFullNames.unshift("Admin");

    return (
        <AdminAstras allSenderFullNames={ allSenderFullNames } allRecipientFullNames={ allRecipientFullNames } />
    );
}

export default function AstrasPage() {
    return (
        <Suspense fallback={ <Loading /> }>
            <Astras />
        </Suspense>
    );
}