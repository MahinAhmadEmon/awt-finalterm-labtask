"use client";

import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { Product } from "@/types/product";
import ErrorBox from "@/custom_components/ErrorBox";
import ProductCard from "@/custom_components/ProductCard";
import Skeleton from "@/custom_components/Skeleton";

export default function CategoryPage() {
    const params = useParams<{ category: string }>();
    const category = decodeURIComponent(params.category);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await axios.get(`http://localhost:4000/products/category/${category}`);
                setProducts(response.data.data);
            }
            catch {
                setError("Could not load products");
            }
            setLoading(false);
        }
        loadProducts();
    }, [category]);

    return (
        <>
            <h1 className="mb-4 text-3xl font-bold">Category: {category}</h1>
            <Link className="text-brand hover:underline dark:text-blue-400" href="/products">Back to products</Link>
            {loading && <Skeleton></Skeleton>}
            <ErrorBox errors={error ? [error] : []}></ErrorBox>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product}></ProductCard>
                ))}
            </div>
        </>
    )
}
