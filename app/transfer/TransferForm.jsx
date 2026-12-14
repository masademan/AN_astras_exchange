"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import btnStyles from "@/app/components/button.module.css";
import styles from "./transfer.module.css";
import { checkRecipient, transferAST } from "./actions.js";
import Image from "next/image";

const MAX_DESC_LENGTH = 100;

export default function TransferForm({ balance, allUserFullNames }) {
    const [recipient, setRecipient] = useState("---");
    const [recipientStatus, setRecipientStatus] = useState("empty");
    const [amount, setAmount] = useState("");
    const [description, setDescription] = useState("");
    const [avatarUrl, setAvatarUrl] = useState(null);

    const [submitState, formAction, isPending] = useActionState(transferAST, {
        error: null,
    });

    useEffect(() => {
        if (recipient.trim() === "---") {
            setRecipientStatus("empty");
            setAvatarUrl(null);
            return;
        }

        const timer = setTimeout(async () => {
            const result = await checkRecipient(recipient);
            setRecipientStatus(result.status);
            setAvatarUrl(result.avatarUrl);
        }, 300);

        return () => clearTimeout(timer);
    }, [recipient]);

    const handleAmountChange = (e) => {
        const cleanedValue = e.target.value.replace(/[^0-9]/g, "");
        setAmount(cleanedValue);
    };

    // Live error checks as the user types
    let liveError = null;
    if (recipient === "---") {
        liveError = "";
    } else if (recipientStatus === "not_found") {
        liveError = "Recipient not found";
    } else if (recipientStatus === "frozen") {
        liveError = "This recipient's account is frozen";
    } else if (amount && Number(amount) > balance) {
        liveError = "Insufficient funds for this transfer";
    } else if (amount && Number(amount) === 0) {
        liveError = "Cannot transfer 0 Astras";
    } else if (description.length > MAX_DESC_LENGTH) {
        liveError = `Description is too long (${description.length}/${MAX_DESC_LENGTH})`;
    }

    const displayMessage = liveError || submitState.error;

    return (
        <main className={styles.wrapper}>
            <section className={styles.dashboardLink}>
                <Link href="/dashboard">← Back to dashboard</Link>
            </section>
            <section className={styles.sectionBalance}>
                <div className={styles.balance}>
                    <p className={styles.textSM}>Available Balance</p>
                    <p className={styles.balanceAmountText}>
                        {balance.toLocaleString()} <span>AST</span>
                    </p>
                    <p className={styles.balanceFooter}>Astra Tokens</p>
                </div>
            </section>
            <form action={formAction} className={styles.sectionTransfer}>
                <div className={styles.panel}>
                    <div className={styles.transferPanel}>
                        <div className={styles.recipientSelect}>
                            {avatarUrl !== null && avatarUrl !== "" && (
                                <Image 
                                    src={ avatarUrl }
                                    width="30"
                                    height="30"
                                    alt="avatar photo"
                                />
                            )}
                            <select
                                value={ recipient }
                                name="recipient"
                                onChange={(e) => setRecipient(e.target.value)}
                                placeholder="Recipient name"
                                required
                            >
                                {allUserFullNames.map((item) => (
                                    <option key={ item } value={ item }>
                                        { item }
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className={styles.amountSelect}>
                            <input
                                name="amount"
                                type="text"
                                inputMode="numeric"
                                value={amount}
                                onChange={handleAmountChange}
                                placeholder="Amount to transfer"
                                required
                            />
                        </div>
                        <div className={styles.descriptionPrompt}>
                            <input
                                name="description"
                                type="text"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Description (optional)"
                            />
                        </div>
                    </div>
                </div>
                <div className={ `${ styles.panel } ${ styles.submissionArea }` }>
                    {displayMessage && (
                        <div className={ styles.fontBold }>
                            <p>{displayMessage}</p>
                        </div>
                    )}
                    <div>
                        <button
                            type="submit"
                            className={ btnStyles.btn }
                            disabled={Boolean(liveError) || isPending || recipientStatus !== "ok" || !amount}
                        >
                            {isPending ? "Sending..." : "Transfer AST"}
                        </button>
                    </div>
                </div>
            </form>
        </main>
    );
}