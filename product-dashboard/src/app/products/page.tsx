"use client";

import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "@/types/product";
import Button from "@/custom_components/Button";
import ErrorBox from "@/custom_components/ErrorBox";
import ProductCard from "@/custom_components/ProductCard";
import Skeleton from "@/custom_components/Skeleton";

export default function Products() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");
    const [text, setText] = useState<string>("");
    const [keyword, setKeyword] = useState<string>("");

    useEffect(() => {
        async function loadProducts() {
            let url = "http://localhost:4000/products";
            if (keyword) {
                url = `http://localhost:4000/products/search?keyword=${keyword}`;
            }
            try {
                const response = await axios.get(url);
                setProducts(response.data.data);
                setError("");
            }
            catch {
                setError("Could not load products");
            }
            setLoading(false);
        }
        loadProducts();
    }, [keyword]);

    async function toggleActive(id: number) {
        try {
            const response = await axios.patch(`http://localhost:4000/products/${id}/toggle`);
            setProducts(products.map((product) => product.id === id ? response.data.data : product));
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                setError(error.response?.data?.message || "Could not update product");
            }
        }
    }

    async function deleteProduct(id: number) {
        if (!confirm("Delete this product?")) {
            return;
        }
        try {
            await axios.delete(`http://localhost:4000/products/${id}`);
            setProducts(products.filter((product) => product.id !== id));
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                setError(error.response?.data?.message || "Could not delete product");
            }
        }
    }

    const categories = [...new Set(products.map((product) => product.category))];

    return (
        <>
            <h1 className="mb-4 text-3xl font-bold">Products</h1>
            <Link className="text-brand hover:underline dark:text-blue-400" href="/products/new">Add Product</Link>

            <div className="my-4 flex items-center gap-2">
                <label htmlFor="search">Search</label>
                <input id="search" className="w-full max-w-xs rounded border border-gray-400 p-2 focus:outline-none focus:ring-2 focus:ring-brand dark:bg-gray-800" type="text" value={text} onChange={(e) => setText(e.target.value)}></input>
                <Button color="primary" onClick={() => setKeyword(text)}>Search</Button>
            </div>

            <div className="mb-4 flex flex-wrap gap-4">
                {categories.map((category) => (
                    <Link key={category} className="text-brand hover:underline dark:text-blue-400" href={`/products/category/${category}`}>{category}</Link>
                ))}
            </div>

            {loading && <Skeleton></Skeleton>}
            <ErrorBox errors={error ? [error] : []}></ErrorBox>
            {!loading && !error && products.length === 0 && <p>No products yet</p>}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                    <div key={product.id}>
                        <ProductCard product={product}></ProductCard>
                        <div className="mt-2 flex gap-2">
                            <Button color="secondary" onClick={() => toggleActive(product.id)}>Toggle Active</Button>
                            <Button color="danger" onClick={() => deleteProduct(product.id)}>Delete</Button>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}
