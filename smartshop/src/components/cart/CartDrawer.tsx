"use client";

import Image from "next/image";
import { Sheet, SheetContent, SheetTrigger, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useCartStore } from "@/store/cart.store";
import { useRouter } from "next/navigation";

export default function CartDrawer() {
    const { cart, removeFromCart, increaseQty, decreaseQty } = useCartStore();

    const total = cart.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
    );

    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

    const router = useRouter();
    return (
        <Sheet>

            <SheetTrigger asChild>
                <button className="relative hover:cursor-pointer">
                    🛒
                    {totalItems > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-2 rounded-full">
                            {totalItems}
                        </span>
                    )}
                </button>
            </SheetTrigger>


            <SheetContent className="w-[350px] p-6">
                <SheetTitle className="text-xl font-bold mb-4">Your Cart</SheetTitle>

                <SheetDescription>
                    Review items in your shopping cart
                </SheetDescription>

                {cart.length === 0 ? (
                    <p>Your cart is empty</p>
                ) : (
                    <div className="space-y-4">
                        {cart.map((item) => (

                            <div key={item.id} className="border p-3 rounded-xl">
                                <div className="flex flex-col md:flex-row gap-2">
                                    <div className="relative w-[20%] h-[40px]">
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            fill
                                            sizes="100vw"
                                            className="object-contain rounded-xl"
                                        />
                                    </div>
                                    <div>
                                        <h3>{item.name}</h3>
                                        <p>₦{item.price}</p>

                                        <div className="flex items-center gap-2 mt-2">
                                            <button onClick={() => decreaseQty(item.id)}>-</button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => increaseQty(item.id)}>+</button>
                                        </div>

                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-red-500 text-sm mt-2"
                                        >
                                            Remove
                                        </button>
                                    </div>

                                </div>


                            </div>
                        ))}

                        <div className="border-t pt-4">
                            <h3 className="font-bold">
                                Total: ₦{total.toLocaleString()}
                            </h3>
                        </div>
                        <button
                            onClick={() => router.push("/checkout")}
                            className="w-full mt-4 bg-black text-white py-2 rounded-xl"
                        >
                            Go to Checkout
                        </button>
                    </div>
                )}
            </SheetContent>
        </Sheet >
    );
}