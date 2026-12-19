"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import type { Product } from "@/types/product";
import ProductCard from "@/custom_components/ProductCard";

export default function Products() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await axios.get("http://localhost:4000/products");
                setProducts(response.data.data);
            }
            catch {
                setError("Could not load products");
            }
            setLoading(false);
        }
        loadProducts();
    }, []);

    return (
        <>
            <h1>Products</h1>
            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            {!loading && !error && products.length === 0 && <p>No products yet</p>}
            <div className="grid grid-cols-3 gap-4">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product}></ProductCard>
                ))}
            </div>
        </>
    )
}