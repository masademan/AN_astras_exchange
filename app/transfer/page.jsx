import btnStyles from "@/app/components/button.module.css";
import Loading from "@/app/components/loadingMessage";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { Suspense } from "react";
import { connection } from 'next/server';
import {
    getAccountForUser,
    getRecentTransactions,
    isStaff,
    requireProfile,
    getNameByAccountID,
} from "@/lib/data";
import styles from "./transfer.module.css";
import Link from "next/link";
import Image from "next/image";

async function Tranfer() {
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

    const account = await getAccountForUser(profile.id);
    if (!account) throw new Error("Bank account not found.");

    return (
        <main className={ styles.wrapper }>
            <section className={ styles.dashboardLink }>
                <Link href="/dashboard">← Back to dashboard</Link>
            </section>
            <section className={ styles.sectionBalance }>
                <div className={ styles.balance }>
                    <p className={ styles.textSM }>Available Balance</p>
                    <p className={ styles.balanceAmountText }>{ account.balance.toLocaleString() } <span>AST</span></p>
                    <p className={ styles.balanceFooter }>Astra Tokens</p>
                </div>
                <div className={ styles.panel }>
                    <p className={ `${styles.textSM} ${styles.fontBold}` }>Quick actions</p>
                    <p className={ styles.panelMuted }>Move tokens around your school community</p>
                    <div className={ styles.transactionButtons }>
                        <Link href="/transfer" className={ btnStyles.btnPrimary }>Send Tokens</Link>
                        <Link href="/transactions" className={ btnStyles.btn }>History</Link>
                    </div>
                </div>
            </section>
        </main>
    );
}

function TranferPage() {
    return (
        <Suspense fallback={ <Loading /> }>
            <Tranfer />
        </Suspense>
    )
}

export default TranferPage;