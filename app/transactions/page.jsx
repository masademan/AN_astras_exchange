import transactionStyles from "@/app/components/transactionList.module.css";
import Loading from "@/app/components/loadingMessage";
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
import styles from "./transactions.module.css";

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

    const account = await getAccountForUser(profile.id);
    if (!account) throw new Error("Bank account not found.");

    const transactions = await getRecentTransactions(account.id, null);

    return (
        <div>
            <p>test</p>
        </div>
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