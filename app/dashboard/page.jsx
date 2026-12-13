import SignOutButton from "@/app/components/signOutButton";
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
import styles from "./dashboard.module.css";
import Image from "next/image";
import Link from "next/link";
import btnStyles from "@/app/components/button.module.css";

function formatDateTime(createdAt) {
    const date = new Date(createdAt);

    const formattedDateTime = date.toLocaleString(
        "en-US",
        {
            month: "short",
            day: "numeric",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
        }
    );

    return formattedDateTime;
}

async function Dashboard() {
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

    const maxTransactions = 15;
    const transactions = await getRecentTransactions(account.id, maxTransactions);

    // console.log(session);

    return (
        <main className={styles.wrapper}>
            <header className={styles.header}>
                <div>
                    <p>ASTRA TOKEN</p>
                    <h1>Welcome, { session.user.name }</h1>
                    <p className={styles.avatarLine}>
                        <Image 
                            src={ session.user.image }
                            width="30"
                            height="30"
                            alt="avatar photo"
                        /> {' '}
                        { session.user.email }</p>
                </div>
            <SignOutButton />
            </header>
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
                        <Link href="/transaction" className={ btnStyles.btn }>History</Link>
                    </div>
                    { isStaff(profile.role) && (
                        <div className={ styles.adminLink }>
                            <Link href="/admin">Open Admin Banking →</Link>
                        </div>
                    ) }
                </div>
            </section>
            <section className={ styles.panel }>
                <div className={ styles.transactionHeader }>
                    <h2>Recent Activity</h2>
                    <Link href="/transactions" className={ styles.fontBold }> View All</Link>
                </div>
                <div>{transactions.length === 0 ?
                    <p>No Transactions yet. Your banking activity will appear here</p>
                    :
                    <div className={ styles.transactionGrid }>
                        <div className={ `${ styles.transactionRow } ${ styles.fontBold }` }>
                            <p>Time</p>
                            <p>Amount</p>
                            <p>Desc.</p>
                            <p>From</p>
                            <p>To</p>
                        </div>
                        {transactions.map((transaction) => (
                            <div className={ styles.transactionRow } key={ transaction.id }>
                                <p>{ formatDateTime(transaction.created_at_utc) }</p>
                                <p>{ transaction.amount }</p>
                                <p>{ transaction.description }</p>
                                <p>{ getNameByAccountID(transaction.from_account_id) }</p>
                                <p>{ getNameByAccountID(transaction.to_account_id) }</p>
                            </div>
                        ))}
                        {transactions.length === maxTransactions && 
                            <div className={ styles.transactionContinue }>
                                <p>. . .</p>
                            </div>
                        }
                    </div>
                    }</div>
            </section>
        </main>
    );
}

function DashboardPage() {
    return (
        <Suspense fallback={ <main>Loading ...</main> }>
            <Dashboard />
        </Suspense>
    );
}

export default DashboardPage;