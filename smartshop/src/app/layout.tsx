"use client";

import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Toaster } from "sonner";
import './globals.css';
import { useCartStore } from "@/store/cart.store";
import CartDrawer from "@/components/cart/CartDrawer";


export default function RootLayout({ children }: { children: React.ReactNode }) {

  const cart = useCartStore((state) => state.cart);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <html lang="en">
      <body>
        <ClerkProvider afterSignOutUrl="/products">
          {/* Navbar with Clerk components */}
          <header className="flex justify-end items-center p-4 gap-4 h-16">
            <CartDrawer />
            <Show when="signed-out">
              <SignInButton />
              <SignUpButton>
                <button className="bg-[#6c47ff] text-white rounded-full px-4 py-2">
                  Sign Up
                </button>
              </SignUpButton>
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
          </header>

          {/* App content */}
          {children}
          <Toaster position="top-right" richColors />
        </ClerkProvider>
      </body>
    </html>
  );
}