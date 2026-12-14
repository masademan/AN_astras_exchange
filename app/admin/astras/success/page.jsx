import { Suspense } from "react";
import TransferSuccess from "./TransferSuccess";
import Loading from "@/app/components/loadingMessage";

async function Success({ searchParams }) {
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