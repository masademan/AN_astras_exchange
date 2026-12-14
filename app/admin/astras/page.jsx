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
        
    const allFullNames = await getAllUserFullNames();
    allFullNames.unshift("---");
    
    const nameIndex = allFullNames.indexOf(profile.full_name);
    if (nameIndex !== -1) {
        allFullNames.splice(nameIndex, 1);
    }

    return (
        <AdminAstras allUserFullNames={ allFullNames } />
    );
}

export default function AstrasPage() {
    return (
        <Suspense fallback={ <Loading /> }>
            <Astras />
        </Suspense>
    );
}