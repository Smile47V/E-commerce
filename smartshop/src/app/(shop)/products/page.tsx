"use client";

import ProductCarousel from "@/components/product/ProductCarousel";
import ProductListing from "@/components/product/ProductListing";
import { useEffect, useState } from "react";
import { getProducts } from "@/services/product.service";
import ProductDetailsSkeleton from "@/components/product/ProductDetailsSkeleton";

interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    image: string;
    rating: { stars: number; count: number; };
    description?: string;
}

export default function HomePage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [sort, setSort] = useState("");
    const [visibleCount, setVisibleCount] = useState(12);
    const [loading, setLoading] = useState(true);

    const categories = ["all", ...new Set(products.map((p) => p.category))];
    // this get the page data from the service and then sets the products state with a clean version of the dat
    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getProducts();
                setProducts(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const filteredProducts = products
        .filter((product) => {
            const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
            const matchesCategory = category === "all" || product.category === category;
            return matchesSearch && matchesCategory;
        })
        .sort((a, b) => {
            if (sort === "low-high") return a.price - b.price;
            if (sort === "high-low") return b.price - a.price;
            return 0;
        });

    const visibleProducts = filteredProducts.slice(0, visibleCount);

    const handleLoadMore = () => setVisibleCount(prev => prev + 8);

    if (loading) {
        return (
            <div className="space-y-10 p-6">
                <ProductCarousel />

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {Array.from({ length: 12 }).map((_, i) => (
                        <ProductDetailsSkeleton key={i} />
                    ))}
                </div>
            </div>
        );
    }
    return (
        <div className="space-y-10 p-6">
            <ProductCarousel />

            <div className="p-6 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
                {/* Search */}
                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border px-4 py-2 rounded-xl w-full md:w-1/3"
                />

                {/* Category Filter */}
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="border px-4 py-2 rounded-xl"
                >
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>

                {/* Sort */}
                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="border px-4 py-2 rounded-xl"
                >
                    <option value="">Sort</option>
                    <option value="low-high">Price: Low → High</option>
                    <option value="high-low">Price: High → Low</option>
                </select>
            </div>

            {/*  Pagination for Product Listing */}
            <ProductListing products={visibleProducts} />

            {visibleCount < filteredProducts.length && (
                <div className="flex justify-center mt-6">
                    <button
                        onClick={handleLoadMore}
                        className="px-6 py-2 bg-black text-white rounded-xl"
                    >
                        View More
                    </button>
                </div>
            )}
        </div>
    );
}