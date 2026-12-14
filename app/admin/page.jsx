// TODO (part ideas):
// a way to give people more astras (give, subtract, and set)
// a way to ban people (make a page to redirect from dashboard if you're banned)
// a way to stop transfers to and from someone (make a warning in the transfers page if someone tries, and redirect to error page for the person who got frozen)
// set roles to people
import Loading from "@/app/components/loadingMessage";
import btnStyles from "@/app/components/button.module.css";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { Suspense } from "react";
import { connection } from 'next/server';
import {
    requireProfile,
    isStaff,
} from "@/lib/data";
import Link from "next/link";
import styles from "./admin.module.css";

async function Admin() {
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
        <main className={ styles.centeredText }>
            <section className={ styles.dashboardLink }>
                <Link href="/dashboard">← Back to dashboard</Link>
            </section>
            <section className={ styles.panel }>
                <div>
                    <p>Admin commands:</p>
                </div>
                <div className={ styles.adminButtons }>
                    <Link href="/admin/astras" className={ btnStyles.btnPrimary }>Handle Astras</Link>
                    <Link href="/admin/roles" className={ btnStyles.btn }>Set roles</Link>
                </div>
            </section>
        </main>
    )
}

export default function AdminPage() {
    return (
        <Suspense fallback={ <Loading /> }>
            <Admin />
        </Suspense>
    )
};