import transactionStyles from "@/app/components/transactionList.module.css";
import formatDateTime from "@/app/components/transactionList";
import Loading from "@/app/components/loadingMessage";
import { auth } from "@/auth";
import { Suspense } from "react";
import { connection } from 'next/server';
import { redirect } from "next/dist/server/api-utils";
import {
    getAccountForUser,
    getRecentTransactions,
    requireProfile,
    getNameByAccountID,
    isBanned,
} from "@/lib/data";
import styles from "./transactions.module.css";
import Link from "next/link";

async function TransactionList() {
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

    if (isBanned(profile.role)) {
        redirect("/dashboard");
    }

    const account = await getAccountForUser(profile.id);
    if (!account) throw new Error("Bank account not found.");

    const transactions = await getRecentTransactions(account.id, null);

    return (
        <main className={ styles.wrapper }>
            <section className={ styles.dashboardLink }>
                <Link href="/dashboard">← Back to dashboard</Link>
            </section>

            <section className={ styles.panel }>
                <div>{transactions.length === 0 ?
                    <p>No Transactions yet. Your banking activity will appear here</p>
                    :
                    <div className={ transactionStyles.transactionGrid }>
                        <div className={ `${ transactionStyles.transactionRow } ${ transactionStyles.transactionRowHeader }` }>
                            <p>Time</p>
                            <p>Amount</p>
                            <p>Desc.</p>
                            <p>From</p>
                            <p>To</p>
                        </div>
                        {transactions.map((transaction) => (
                            <div className={ transactionStyles.transactionRow } key={ transaction.id }>
                                <p>{ formatDateTime(transaction.created_at_utc) }</p>
                                <p>{ transaction.amount }</p>
                                <p>{ transaction.description }</p>
                                <p>{ getNameByAccountID(transaction.from_account_id) }</p>
                                <p>{ getNameByAccountID(transaction.to_account_id) }</p>
                            </div>
                        ))}
                    </div>
                    }</div>
            </section>
        </main>
    );
}

function TransactionListPage() {
    return (
        <Suspense fallback={ <Loading /> }>
            <TransactionList />
        </Suspense>
    )
}

export default TransactionListPage;