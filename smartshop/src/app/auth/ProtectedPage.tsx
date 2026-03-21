"use client";

import { useUser } from "@clerk/nextjs";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProtectedPage({ children }: { children: React.ReactNode }) {
    const { isSignedIn, isLoaded } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (isLoaded && !isSignedIn) {
            router.push(`/auth/sign-in?redirect_url=${encodeURIComponent(window.location.pathname)}`); // <-- redirect to correct catch-all route
        }
    }, [isLoaded, isSignedIn, router]);

    if (!isLoaded || !isSignedIn) {
        return <p className="p-6">Redirecting to sign-in...</p>;
    }

    return <>{children}</>;
}