import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { connection } from 'next/server';
import { Suspense } from "react";
import {
    requireProfile,
    isFrozen,
    isBanned,
} from "@/lib/data";
import Loading from "@/app/components/loadingMessage";
import Link from "next/link";
import styles from "./frozen.module.css";

async function Frozen() {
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

    if (!isFrozen(profile.role)) {
        redirect("/dashboard");
    }

    if (isBanned(profile.role)) {
        redirect("/banned");
    }

    return (
        <main className={ styles.centeredText }>
            <section className={ styles.dashboardLink }>
                <Link href="/dashboard">← Back to dashboard</Link>
            </section>
            <section className={ styles.panel }>
                <p>Your account has been frozen</p>
                <p>Contact an administrator to unfreeze it</p>
            </section>
        </main>
    );
}

export default function FrozenPage() {
    return (
        <Suspense fallback={ <Loading /> }>
            <Frozen />
        </Suspense>
    );
};