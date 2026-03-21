"use client";

import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md p-6 bg-white rounded-xl shadow-lg">
                <SignUp path="/auth/sign-up" routing="path" signInUrl="/auth/sign-in" />
            </div>
        </div>
    );
}