"use client";

import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { Product } from "@/types/product";

export default function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState<Product | null>(null);
    const [error, setError] = useState<string>("");

    useEffect(() => {
        async function loadProduct() {
            try {
                const response = await axios.get(`http://localhost:4000/products/${id}`);
                setProduct(response.data.data);
            }
            catch (error) {
                if (axios.isAxiosError(error)) {
                    setError(error.response?.data?.message || "Could not load product");
                }
            }
        }
        loadProduct();
    }, [id]);

    if (error) {
        return <p>{error}</p>
    }

    if (!product) {
        return <p>Loading...</p>
    }

    return (
        <>
            <h1>{product.name}</h1>
            <p>ID: {product.id}</p>
            <p>Description: {product.description || "No description"}</p>
            <p>Price: ${product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>Category: {product.category}</p>
            <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
            <p>Created: {product.createdAt}</p>
            <p>Updated: {product.updatedAt}</p>
            <Link href="/products">Back to products</Link>
        </>
    )
}