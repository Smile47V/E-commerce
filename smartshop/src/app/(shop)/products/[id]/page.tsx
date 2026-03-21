"use client";

import ProtectedPage from "@/app/auth/ProtectedPage";
import ProductDetailsPage from "./pageCreation";

export default function Page() {
    return (
        <ProtectedPage>
            <ProductDetailsPage />
        </ProtectedPage>
    );
}