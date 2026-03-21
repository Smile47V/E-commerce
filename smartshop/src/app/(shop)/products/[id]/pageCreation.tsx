"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { getProducts } from "@/services/product.service";
import ProductCard from "@/components/product/ProductCard";
import { useCartStore } from "@/store/cart.store";



export default function ProductDetailsPage() {
    const { id } = useParams();
    const [product, setProduct] = useState<any>(null);
    const [intrest, setIntrest] = useState<any[]>([]);

    const addToCart = useCartStore((state) => state.addToCart);

    useEffect(() => {
        const fetchProduct = async () => {
            const products = await getProducts();
            const found = products.find((p: any) => p.id === id);
            setProduct(found);
            if (found) {
                const related = products.filter(
                    (p: any) =>
                        p.category === found.category && p.id !== found.id
                );

                setIntrest(related);
            }
        };

        fetchProduct();
    }, [id]);

    ;

    if (!product) {
        return <h1 className="text-2xl font-bold text-center mt-10">loading</h1>;
    }

    return (
        <div className="bg-gray-100 ">
            <div className="p-6 grid md:grid-cols-2 gap-10">

                {/* Image */}
                <div className="relative w-full h-[400px]">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-contain rounded-xl"
                    />
                </div>

                {/* Info */}
                <div className="space-y-4 flex justify-center shadow-2xl p-3 w-full flex-col">
                    <h1 className="text-2xl font-bold">{product.name}</h1>
                    <p className="text-gray-600">{product.category}</p>

                    <p className="text-gray-500">
                        ⭐ {product.rating.stars} ({product.rating.count})
                    </p>

                    <p className="text-2xl font-bold text-green-600">
                        ₦{product.price.toLocaleString()}
                    </p>

                    <p className="text-gray-600">{product.description}</p>

                    <button

                        onClick={() =>
                            addToCart({
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                image: product.image,
                            })
                        }
                        className="bg-black text-white  hover:cursor-pointerpx-6 py-3 w-[50%] rounded-xl">
                        Add to Cart
                    </button>
                </div>

            </div>
            <div>
                <h1 className="text-2xl">Explore your intrest</h1>
                <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {intrest.map((intrest: any) => (
                        <ProductCard key={intrest.id} product={intrest} />
                    ))}
                </div>

            </div>

        </div>

    );
}