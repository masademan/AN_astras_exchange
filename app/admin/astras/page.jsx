import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/auth";
import {
    requireProfile,
    isStaff,
} from "@/lib/data";
import Loading from "@/app/components/loadingMessage";
import styles from "./adminAstras.module.css";

async function AdminAstras() {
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

    return (
        <main>test astras</main>
    );
}

export default function AdminAstrasPage() {
    return (
        <Suspense fallback={ <Loading /> }>
            <AdminAstras />
        </Suspense>
    );
}