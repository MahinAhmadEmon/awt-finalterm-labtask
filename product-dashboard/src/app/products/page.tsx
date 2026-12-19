"use client";

import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "@/types/product";
import ProductCard from "@/custom_components/ProductCard";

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
            <h1>Products</h1>
            <Link href="/products/new">Add Product</Link>

            <div>
                <input className="border" type="text" value={text} onChange={(e) => setText(e.target.value)}></input>
                <button onClick={() => setKeyword(text)}>Search</button>
            </div>

            <div className="flex gap-4">
                {categories.map((category) => (
                    <Link key={category} href={`/products/category/${category}`}>{category}</Link>
                ))}
            </div>

            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            {!loading && !error && products.length === 0 && <p>No products yet</p>}
            <div className="grid grid-cols-3 gap-4">
                {products.map((product) => (
                    <div key={product.id}>
                        <ProductCard product={product}></ProductCard>
                        <button onClick={() => toggleActive(product.id)}>Toggle Active</button>
                        <br></br>
                        <button onClick={() => deleteProduct(product.id)}>Delete</button>
                    </div>
                ))}
            </div>
        </>
    )
}