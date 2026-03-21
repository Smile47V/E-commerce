"use client";

import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md p-6 bg-white rounded-xl shadow-lg">
                <SignIn path="/auth/sign-in" routing="path" signUpUrl="/auth/sign-up" />
            </div>
        </div>
    );
}