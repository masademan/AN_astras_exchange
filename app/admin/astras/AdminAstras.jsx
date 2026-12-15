"use client";

// make it so that you choose how astras go from one person so another
// admin just adds or deletes astras from circulation
// do check that someone isn't sending money from one person to the same person (same name/id) since it's possible now

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import btnStyles from "@/app/components/button.module.css";
import Image from "next/image";
import { 
    transferASTAdmin,
    getProfileInfoByName,
    getAccountByUserID,
} from "./actions";
import styles from "./adminAstras.module.css";

const MAX_DESC_LENGTH = 100;

function isNumeric(str) {
  if (typeof str !== 'string') return false;
  const cleaned = str.replace(/,/g, '');
  return str.trim() !== '' && Number.isFinite(Number(cleaned));
}

export default function AdminAstras({ allFullNames }) {
    const [senderName, setSenderName] = useState("---");
    const [senderAvatarUrl, setSenderAvatarUrl] = useState(null);
    const [senderBalance, setSenderBalance] = useState("--");
    const [receiverName, setReceiverName] = useState("---");
    const [receiverAvatarUrl, setReceiverAvatarUrl] = useState(null);
    const [receiverBalance, setReceiverBalance] = useState("--");
    const [amount, setAmount] = useState("");
    const [description, setDescription] = useState("");

    const [_, formAction, isPending] = useActionState(transferASTAdmin);
    
    useEffect(() => {
        const validSender = senderName.trim() !== "---";
        const validReceiver = receiverName.trim() !== "---";

        if (!validSender) {
            setSenderAvatarUrl(null);
            setSenderBalance("--");
        }
        if (!validReceiver) {
            setReceiverAvatarUrl(null);
            setReceiverBalance("--");
        }
        if (!validSender && !validReceiver) {
            return;
        }

        const timer = setTimeout(async () => {
            if (validSender) {
                const senderProfile = await getProfileInfoByName(senderName);
                const senderAccount = await getAccountByUserID(senderProfile.id);
                setSenderAvatarUrl(senderProfile.avatar_url);
                setSenderBalance(senderName !== "ADMIN" ? senderAccount.balance.toLocaleString() : "∞");
            }

            if (validReceiver) {
                const receiverProfile = await getProfileInfoByName(receiverName);
                const receiverAccount = await getAccountByUserID(receiverProfile.id);
                setReceiverAvatarUrl(receiverProfile.avatar_url);
                setReceiverBalance(receiverName !== "ADMIN" ? receiverAccount.balance.toLocaleString() : "∞");
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [senderName, receiverName]);

    const handleAmountChange = (e) => {
        const cleanedValue = e.target.value.replace(/[^0-9]/g, "");
        setAmount(cleanedValue);
    };

    const handleNameSwap = () => {
        const oldSenderName = senderName;
        setSenderName(receiverName);
        setReceiverName(oldSenderName);
    };

    let displayMessage = null;
    if (senderName === receiverName && senderName !== "---") {
        displayMessage = "Sender and reciever can't be the same";
    } else if (isNumeric(amount) && Number(amount) === 0) {
        displayMessage = "Cannot transfer 0 Astras";
    } else if (isNumeric(amount) && Number(amount) > senderBalance) {
        displayMessage = "Sender's balance doesn't have enough Astras";
    } else if (description.length > MAX_DESC_LENGTH) {
        displayMessage = `Description is too long (${description.length}/${MAX_DESC_LENGTH})`;
    }

    // console.log(isNumeric(receiverBalance));

    return (
        <main className={ styles.wrapper }>
            <section className={styles.adminPageLink}>
                <Link href="/admin">← Back to admin page</Link>
            </section>
            <form action={formAction} className={ styles.sectionTransfer }>
                <div className={ `${ styles.panel } ${ styles.transferPanel }` }>
                    <div className={ styles.senderSelect }>
                        <div className={ styles.senderNameSelect }>
                            {senderAvatarUrl !== null && senderAvatarUrl !== "" && (
                                <Image 
                                    src={ senderAvatarUrl }
                                    width="30"
                                    height="30"
                                    alt="avatar photo"
                                />
                            )}
                            <select
                                value={ senderName }
                                name="sender"
                                onChange={(e) => setSenderName(e.target.value)}
                                placeholder="Sender name"
                                required
                            >
                                {allFullNames.map((item) => (
                                    <option key={ item } value={ item }>
                                        { item }
                                    </option>
                                ))}
                            </select>
                        </div>
                        <p className={ styles.senderBalance }>Sender Balance: <br/> { senderBalance } Astra{((isNumeric(senderBalance) && Number(senderBalance) !== 1) || senderBalance === "∞") && "s"}</p>
                    </div>
                    
                    <div className={ styles.receiverSelect }>
                        <div className={ styles.receiverNameSelect }>
                            {receiverAvatarUrl !== null && receiverAvatarUrl !== "" && (
                                <Image 
                                    src={ receiverAvatarUrl }
                                    width="30"
                                    height="30"
                                    alt="avatar photo"
                                />
                            )}
                            <select
                                value={ receiverName }
                                name="receiver"
                                onChange={(e) => setReceiverName(e.target.value)}
                                placeholder="Receiver name"
                                required
                            >
                                {allFullNames.map((item) => (
                                    <option key={ item } value={ item }>
                                        { item }
                                    </option>
                                ))}
                            </select>
                        </div>
                        <p className={ styles.receiverBalance }>Receiver Balance: <br/> { receiverBalance } Astra{((isNumeric(receiverBalance) && Number(receiverBalance) !== 1) || receiverBalance === "∞") && "s"}</p>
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
                
                <div className={ `${ styles.panel } ${ styles.submissionArea }` }>
                    {displayMessage && (
                        <div className={ styles.fontBold }>
                            <p>{displayMessage}</p>
                        </div>
                    )}
                    <div className={ styles.transferButtons }>
                        <button
                            type="submit"
                            className={ btnStyles.btn }
                            disabled={senderName === "---" || receiverName === "---" || amount === "" || displayMessage}
                        >
                            {isPending ? "Sending..." : "Transfer AST"}
                        </button>
                        <button
                            type="button"
                            onClick={handleNameSwap}
                            className={ btnStyles.btnPrimary }
                        >
                            Swap names
                        </button>
                    </div>
                </div>
            </form>
        </main>
    );
};