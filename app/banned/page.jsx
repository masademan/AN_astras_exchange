import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { connection } from 'next/server';
import { Suspense } from "react";
import {
    requireProfile,
    isBanned,
} from "@/lib/data";
import Loading from "@/app/components/loadingMessage";
import styles from "./banned.module.css";

async function Banned() {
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

    if (!isBanned(profile.role)) {
        redirect("/dashboard");
    }

    return (
        <main className={ styles.centeredText }>
            <section className={ styles.panel }>
                <p>Your account has been banned</p>
                <p>Contact an administrator to unban it</p>
            </section>
        </main>
    );
}

export default function BannedPage() {
    return (
        <Suspense fallback={ <Loading /> }>
            <Banned />
        </Suspense>
    )
};