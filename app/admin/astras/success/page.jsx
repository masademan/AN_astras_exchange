import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { connection } from 'next/server';
import { Suspense } from "react";
import {
    requireProfile,
    isBanned,
} from "@/lib/data";
import TransferSuccess from "./TransferSuccess";
import Loading from "@/app/components/loadingMessage";

async function Success({ searchParams }) {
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
        redirect("/banned");
    }

    const params = await searchParams;

    const senderId = params.senderId;
    const receiverId = params.receiverId;
    const amount = Number(params.amount);

    return (<TransferSuccess senderId={ senderId } receiverId={ receiverId } amount={ amount } />);
}

export default function SuccessPage({ searchParams }) {
    return (
        <Suspense fallback={ <Loading /> }>
            <Success searchParams={ searchParams } />
        </Suspense>
    )
};