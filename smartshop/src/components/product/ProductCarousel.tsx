"use client";

import { useRef } from "react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

export default function ProductCarousel() {
    const items = [
        { image: "/images/1.png", title: "Summer Deals" },
        { image: "/images/2.png", title: "New Arrivals" },
        { image: "/images/3.png", title: "Best Sellers" },
    ];


    const plugin = useRef(
        Autoplay({
            delay: 3000,
            stopOnInteraction: true,
        })
    );

    return (
        <div className="w-[90%] mx-auto">
            <Carousel opts={{ loop: true }} plugins={[plugin.current]}>
                <CarouselContent>
                    {items.map((item, index) => (
                        <CarouselItem key={index}>
                            <div className="relative p-2 min-h-105">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    priority={index === 0}
                                    className="object-cover rounded-2xl"
                                />

                                <div className="absolute inset-0 bg-black/30 rounded-2xl flex items-center justify-center">
                                    <h2 className="text-white text-2xl font-semibold">
                                        {item.title}
                                    </h2>
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>

                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    );
}