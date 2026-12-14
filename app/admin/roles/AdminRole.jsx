"use client";

import { useActionState, useEffect, useState } from "react";
import {
    setRole,
    getProfileInfoByName,
} from "./actions";
import Link from "next/link";
import btnStyles from "@/app/components/button.module.css";
import Image from "next/image";
import styles from "./adminRoles.module.css";

export default function AdminRole({ allRoleValues, allUserFullNames }) {
    const [userChosen, setUserChosen] = useState("---");
    const [avatarUrl, setAvatarUrl] = useState(null);
    const [roleChosen, setRoleChosen] = useState("---");
    const [currentRole, setCurrentRole] = useState(null);

    const [_, formAction, isPending] = useActionState(setRole, {
        error: null,
    });
    
    useEffect(() => {
        if (userChosen.trim() === "---") {
            setAvatarUrl(null);
            setCurrentRole(null);
            return;
        }

        const timer = setTimeout(async () => {
            const result = await getProfileInfoByName(userChosen);
            setAvatarUrl(result.avatar_url);
            setCurrentRole(result.role);
        }, 300);

        return () => clearTimeout(timer);
    }, [userChosen]);

    let displayMessage = null;
    if (userChosen !== "---" && currentRole !== null) {
        displayMessage = `Current role is '${currentRole}'`;
    }

    return (
        <main className={ styles.wrapper }>
            <section className={styles.adminPageLink}>
                <Link href="/admin">← Back to admin page</Link>
            </section>
            <form action={formAction} className={ styles.sectionRoleSet }>
                <div className={ `${ styles.panel } ${ styles.roleSelectPanel }` }>
                    <div className={ styles.userSelect }>
                        {avatarUrl !== null && avatarUrl !== "" && (
                            <Image 
                                src={ avatarUrl }
                                width="30"
                                height="30"
                                alt="avatar photo"
                            />
                        )}
                        <select
                            value={ userChosen }
                            name="userChosen"
                            onChange={(e) => setUserChosen(e.target.value)}
                            required
                        >
                            {allUserFullNames.map((item) => (
                                <option key={ item } value={ item }>
                                    { item }
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className={ styles.roleSelect }>
                        <select
                            value={ roleChosen }
                            name="roleChosen"
                            onChange={(e) => setRoleChosen(e.target.value)}
                            required
                        >
                            {allRoleValues.map((item) => (
                                <option key={ item } value={ item }>
                                    { item }
                                </option>
                            ))}
                        </select>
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
                            disabled={ userChosen === "---" || roleChosen === "---" || roleChosen === currentRole }
                        >
                            {isPending ? "Setting role..." : "Set role"}
                        </button>
                    </div>
                </div>
            </form>
        </main>
    );
};