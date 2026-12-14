import { getUserByUserID } from "@/lib/data";
import styles from "./success.module.css";
import Link from "next/link";

export default async function TransferSuccess({ senderId, receiverId, amount }) {
    if (senderId === undefined || receiverId === undefined || Number.isNaN(amount)) {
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

    const senderProfile = await getUserByUserID(senderId);
    const senderName = senderProfile?.full_name;

    const receiverProfile = await getUserByUserID(receiverId);
    const receiverName = receiverProfile?.full_name;

    return (
        <main className={ styles.centeredText }>
            <section className={styles.dashboardLink}>
                <Link href="/admin">← Back to admin page</Link>
            </section>
            <section>
                <div className={ styles.panel }>
                    <p>Successfully sent</p>
                    <p className={ styles.fontBold }>{ amount.toLocaleString() } Astra{ amount !== 1 && "s" }</p>
                    <p>from</p>
                    <p className={ styles.fontBold }>{ senderName }</p>
                    <p>to</p>
                    <p className={ styles.fontBold }>{ receiverName }</p>
                </div>
            </section>
        </main>
    );
};