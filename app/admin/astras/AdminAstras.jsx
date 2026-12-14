"use client";

// make it so that you choose how astras go from one person so another
// admin just adds or deletes astras from circulation
// do check that someone isn't sending money from one person to the same person (same name/id) since it's possible now

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import btnStyles from "@/app/components/button.module.css";
import Image from "next/image";
import styles from "./adminAstras.module.css";

export default function AdminAstras({ allSenderFullNames, allRecipientFullNames }) {
    return (
        <main>test roles</main>
    );
};