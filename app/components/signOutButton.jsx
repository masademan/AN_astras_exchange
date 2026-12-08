import { signOut } from "@/auth";
import styles from "./button.module.css";

function SignOutButton() {
    return (
        <form action={async() => {
            'use server'
            await signOut({ redirectTo: '/login' })
        }}>
            <button type="submit" className={ styles.btn }>Sign Out</button>
        </form>
    );
}

export default SignOutButton;