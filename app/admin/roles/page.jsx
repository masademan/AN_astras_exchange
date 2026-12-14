import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/auth";
import {
    getRoleValues,
    getAllUserFullNames,
    requireProfile,
    isStaff,
} from "@/lib/data";
import Loading from "@/app/components/loadingMessage";
import AdminRole from "./AdminRole";

async function Roles() {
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

    const allRoleValues = await getRoleValues();
    allRoleValues.unshift("---");
    
    const allFullNames = await getAllUserFullNames();
    allFullNames.unshift("---");
    
    let nameIndex = allFullNames.indexOf(profile.full_name);
    if (nameIndex !== -1) {
        allFullNames.splice(nameIndex, 1);
    }
    
    nameIndex = allFullNames.indexOf("ADMIN");
    if (nameIndex !== -1) {
        allFullNames.splice(nameIndex, 1);
    }

    return (
        <AdminRole allRoleValues={ allRoleValues } allUserFullNames={ allFullNames } />
    );
}

export default function RolesPage() {
    return (
        <Suspense fallback={ <Loading /> }>
            <Roles />
        </Suspense>
    );
}