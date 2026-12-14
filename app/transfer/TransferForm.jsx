"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import btnStyles from "@/app/components/button.module.css";
import styles from "./transfer.module.css";
import { checkRecipient, transferAST } from "./actions.js";
import Image from "next/image";

const MAX_DESC_LENGTH = 100;

export default function TransferForm({ balance }) {
    const [recipient, setRecipient] = useState("");
    const [recipientStatus, setRecipientStatus] = useState("empty");
    const [amount, setAmount] = useState("");
    const [description, setDescription] = useState("");
    const [avatarUrl, setAvatarUrl] = useState(null);

    const [submitState, formAction, isPending] = useActionState(transferAST, {
        error: null,
        success: null,
    });

    useEffect(() => {
        if (!recipient.trim()) {
            setRecipientStatus("empty");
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
    if (recipientStatus === "not_found") {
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

    const displayMessage = liveError || submitState.error || submitState.success;
    console.log(displayMessage);
    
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
                            <input
                                name="recipient"
                                type="text"
                                value={recipient}
                                onChange={(e) => setRecipient(e.target.value)}
                                placeholder="Recipient name"
                                required
                            />
                        </div>
                        <div className={styles.amountSelect}>
                            <input
                                name="amount"
                                type="text"
                                inputMode="numeric"
                                // pattern="[1-9][0-9]*"
                                value={amount}
                                onChange={handleAmountChange}
                                placeholder="0"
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
                <div className={styles.panel}>
                    <div className={styles.transferMessage}>
                        {displayMessage && <p>{displayMessage}</p>}
                    </div>
                    <div className={styles.transferButton}>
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



// "use client";

// import { use, useActionState, useEffect, useState } from "react";
// import Link from "next/link";
// import btnStyles from "@/app/components/button.module.css";
// import styles from "./transfer.module.css";
// import { checkRecipient, transferAST } from "./actions";

// const MAX_DESC_LENGTH = 100;

// export default function TransferForm({ balance }) {
//     const [recipient, setRecipient] = useState("");
//     const [recipientStatus, setRecipientStatus] = useState("empty");
//     const [amount, setAmount] = useState("");
//     const [description, setDescription] = useState("");
// }



// "use client";

// import btnStyles from "@/app/components/button.module.css";
// import Loading from "@/app/components/loadingMessage";
// import { Suspense } from "react";
// import styles from "./transfer.module.css";
// import Link from "next/link";
// import Image from "next/image";
// import { useState } from 'react';
// import { getAmount } from "./action";

// async function Transfer() {
//     // await connection();
//     // const session = await auth();

//     // if (!session?.user) {
//     //     redirect('/login');
//     // }

//     // let profile;
//     // try {
//     //     profile = await requireProfile();
//     // } catch {
//     //     redirect('/login');
//     // }

//     // const account = await getAccountForUser(profile.id);
//     // if (!account) throw new Error("Bank account not found.");

//     const balance = await getAmount();

//     const [value, setValue] = useState('');

//     const handleChange = (e) => {
//         // Replace anything that is not a digit (0-9) with an empty string
//         const cleanedValue = e.target.value.replace(/[^0-9]/g, '');
//         setValue(cleanedValue);

//         // TODO:
//         // Check if it's more than is in the balance
//     };

//     return (
//         <main className={ styles.wrapper }>
//             <section className={ styles.dashboardLink }>
//                 <Link href="/dashboard">← Back to dashboard</Link>
//             </section>
//             <section className={ styles.sectionBalance }>
//                 <div className={ styles.balance }>
//                     <p className={ styles.textSM }>Available Balance</p>
//                     <p className={ styles.balanceAmountText }>{ balance.toLocaleString() } <span>AST</span></p>
//                     <p className={ styles.balanceFooter }>Astra Tokens</p>
//                 </div>
//             </section>
//             <section className={ styles.sectionTransfer }>
//                 <div className={ styles.panel }>
//                     <div className={ styles.transferPanel }>
//                         <div className={ styles.recipientSelect }>
//                             {/* TODO */}
//                         </div>
//                         <div className={ styles.amountSelect }>
//                             <input
//                                 type="text"
//                                 inputMode="numeric"
//                                 pattern="[0-9]*"
//                                 value={ value }
//                                 onChange={ handleChange }
//                                 placeholder="0"
//                             />
//                         </div>
//                         <div className={ styles.descriptionPrompt }>
//                             {/* TODO */}
//                         </div>
//                     </div>
//                 </div>
//                 <div className={ styles.panel }>
//                     <div className={ styles.transferMessage }>
//                             {/* TODO */}
//                     </div>
//                     <div className={ styles.transferButton }>
//                             {/* TODO */}
//                     </div>
//                 </div>
//             </section>
//         </main>
//     );
// }

// function TransferPage() {
//     return (
//         <Suspense fallback={ <Loading /> }>
//             <Transfer />
//         </Suspense>
//     )
// }

// export default TransferPage;