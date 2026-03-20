import React from 'react'
import ProductCard from './ProductCard';
type Product = {
    id: string;
    name: string;
    image: string;
    price: number;
    category: string;
    description?: string;
    rating: {
        stars: number;
        count: number;
    };

};
function ProductListing({ products }: { products: Product[] }) {
    return (
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    )
}

export default ProductListing