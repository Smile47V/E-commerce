"use client";

import { useCartStore } from "@/store/cart.store";
import { useState } from "react";
import {
    AlertDialog,
    AlertDialogTrigger,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { toast, Toaster } from "sonner";

export default function CheckoutPage() {
    const { cart } = useCartStore();
    const [open, setOpen] = useState(false);

    const [form, setForm] = useState({
        name: "",
        email: "",
        address: "",
    });

    const total = cart.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleOrder = () => {
        if (!form.name || !form.email || !form.address) {
            toast.error("Please fill in all fields");
            return;
        }

        setOpen(true);

        // Later: send to backend / payment API
    };

    if (cart.length === 0) {
        return <p className="p-6">Your cart is empty</p>;
    }

    return (
        <div className="p-6 grid md:grid-cols-2 gap-10">

            {/*Order Sumary */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold">Order Summary</h2>

                {cart.map((item) => (
                    <div key={item.id} className="flex justify-between border p-3 rounded-xl">
                        <div>
                            <p>{item.name}</p>
                            <p className="text-sm text-gray-500">
                                Qty: {item.quantity}
                            </p>
                        </div>

                        <p>₦{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                ))}

                <div className="border-t pt-4">
                    <h3 className="text-lg font-bold">
                        Total: ₦{total.toLocaleString()}
                    </h3>
                </div>
            </div>

            {/* Shipping Form */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold">Shipping Details</h2>

                <input
                    name="name"
                    placeholder="Full Name"
                    onChange={handleChange}
                    className="w-full border p-2 rounded-xl"
                />

                <input
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                    className="w-full border p-2 rounded-xl"
                />

                <input
                    name="address"
                    placeholder="Address"
                    onChange={handleChange}
                    className="w-full border p-2 rounded-xl"
                />

                <button
                    onClick={handleOrder}
                    className="w-full bg-black text-white py-3 rounded-xl"
                >
                    Place Order
                </button>
            </div>

            <AlertDialog open={open} onOpenChange={setOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Order Placed 🎉</AlertDialogTitle>
                        <AlertDialogDescription>
                            Your order has been successfully placed.
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogAction
                        onClick={() => {
                            setOpen(false);
                            // optional redirect later
                        }}
                    >
                        OK
                    </AlertDialogAction>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}