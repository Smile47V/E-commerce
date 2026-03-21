"use client"
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { useCartStore } from "@/store/cart.store";
type Product = {
    id: string;
    name: string;
    image: string;
    price: number;
    category: string;
    rating: {
        stars: number;
        count: number;
    };
    description?: string;
};

export default function ProductCard({ product }: { product: Product }) {
    const addToCart = useCartStore((state) => state.addToCart);
    return (

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
        >
            <Card className="rounded-2xl shadow-md hover:shadow-lg transition">
                <Link href={`/products/${product.id}`}>
                    <CardContent className="p-4">
                        <div className="relative w-full h-48">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                sizes="(max-width: 640px) 100vw, 
                        (max-width: 768px) 50vw, 
                        (max-width: 1024px) 33vw, 
                        33vw"
                                className="object-contain rounded-xl"
                            />
                        </div>

                        <h2 className="mt-4 text-lg font-semibold">{product.name}</h2>


                        <p className="text-sm text-gray-500">
                            ⭐ {product.rating.stars} ({product.rating.count})
                        </p>


                        <p className="text-lg font-bold text-green-600">
                            ₦{product.price.toLocaleString()}
                        </p>
                    </CardContent>
                </Link>
                <CardFooter className="p-4">
                    <button
                        onClick={() =>
                            addToCart({
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                image: product.image,
                            })
                        }
                        className="w-full bg-black text-white py-2 hover:cursor-pointer rounded-xl">
                        Add to Cart
                    </button>
                </CardFooter>
            </Card>
        </motion.div>



    );
}