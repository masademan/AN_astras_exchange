import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/auth";
import {
    getAccountForUser,
    requireProfile,
    getAllUserFullNames,
    isFrozen,
    isBanned,
} from "@/lib/data";
import Loading from "@/app/components/loadingMessage";
import TransferForm from "./TransferForm.jsx";

async function TransferContent() {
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

    if (isFrozen(profile.role)) {
        redirect("/transfer/frozen");
    }

    if (isBanned(profile.role)) {
        redirect("/banned");
    }

    const account = await getAccountForUser(profile.id);
    if (!account) throw new Error("Bank account not found.");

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

    return <TransferForm balance={ account.balance } allUserFullNames={ allFullNames } />;
}

export default function TransferPage() {
    return (
        <Suspense fallback={<Loading />}>
            <TransferContent />
        </Suspense>
    );
}