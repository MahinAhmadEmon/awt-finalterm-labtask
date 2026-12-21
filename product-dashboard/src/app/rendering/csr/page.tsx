"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import type { Product } from "@/types/product";
import ErrorBox from "@/custom_components/ErrorBox";

export default function CSR() {
    const [products, setProducts] = useState<Product[]>([]);
    const [time, setTime] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        async function loadProducts() {
            try {
                const response = await axios.get("http://localhost:4000/products");
                setProducts(response.data.data);
                setTime(new Date().toLocaleTimeString());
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
            <h1 className="mb-4 text-3xl font-bold">CSR</h1>
            {loading && <p>Loading...</p>}
            <ErrorBox errors={error ? [error] : []}></ErrorBox>
            {time && <p className="mb-4">Browser got the data at: {time}</p>}
            {products.map((product) => (
                <p key={product.id}>{product.name}</p>
            ))}
        </>
    )
}