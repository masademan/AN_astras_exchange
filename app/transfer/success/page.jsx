import { Suspense } from "react";
import TransferSuccess from "./TransferSuccess";
import Loading from "@/app/components/loadingMessage";

async function Success({ searchParams }) {
    const params = await searchParams;

    const recipientId = params.recipientId;
    const amount = Number(params.amount);

    return (<TransferSuccess recipientId={ recipientId } amount={ amount } />);
}

export default function SuccessPage({ searchParams }) {
    return (
        <Suspense fallback={ <Loading /> }>
            <Success searchParams={ searchParams } />
        </Suspense>
    )
};