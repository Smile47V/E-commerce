import axiosInstance from "@/lib/axios";
import { desc } from "framer-motion/client";

export const getProducts = async () => {
    const res = await axiosInstance.get("/products.json");

    return res.data.map((item: any) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        price: item.priceCents / 100,
        category: item.category,
        rating: item.rating,
        description: item.description,
    }));
};