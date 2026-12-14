import { getUserByUserID } from "@/lib/data";
import styles from "./success.module.css";
import Link from "next/link";

export default async function TransferSuccess({ recipientId, amount }) {
    if (recipientId === undefined || Number.isNaN(amount)) {
        return (
            <main className={ styles.centeredText }>
                <section className={styles.dashboardLink}>
                    <Link href="/dashboard">← Back to dashboard</Link>
                </section>
                <section>
                    <div className={ styles.panel }>
                        <p>Invalid transaction success link, return to dashboard</p>
                    </div>
                </section>
            </main>
        );
    }

    const recipientProfile = await getUserByUserID(recipientId);
    const recipientName = recipientProfile?.full_name;

    return (
        <main className={ styles.centeredText }>
            <section className={styles.dashboardLink}>
                <Link href="/dashboard">← Back to dashboard</Link>
            </section>
            <section>
                <div className={ styles.panel }>
                    <p>Successfully sent</p>
                    <p className={ styles.fontBold }>{ amount.toLocaleString() } Astra{ amount !== 1 && "s" }</p>
                    <p>to</p>
                    <p className={ styles.fontBold }>{ recipientName }</p>
                </div>
            </section>
        </main>
    );
};