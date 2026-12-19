"use client";

import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { Product } from "@/types/product";
import Button from "@/custom_components/Button";
import ErrorBox from "@/custom_components/ErrorBox";
import PriceStockForm from "@/custom_components/PriceStockForm";
import Skeleton from "@/custom_components/Skeleton";

export default function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState<Product | null>(null);
    const [error, setError] = useState<string>("");
    const [reload, setReload] = useState<number>(0);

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
    }, [id, reload]);

    async function toggleActive() {
        try {
            const response = await axios.patch(`http://localhost:4000/products/${id}/toggle`);
            setProduct(response.data.data);
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                setError(error.response?.data?.message || "Could not update product");
            }
        }
    }

    if (error) {
        return <ErrorBox errors={[error]}></ErrorBox>
    }

    if (!product) {
        return <Skeleton></Skeleton>
    }

    return (
        <>
            <h1 className="mb-4 text-3xl font-bold">{product.name}</h1>
            <p>ID: {product.id}</p>
            <p>Description: {product.description || "No description"}</p>
            <p>Price: ${product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>Category: {product.category}</p>
            <p>Status: {product.isActive ? "Active" : "Inactive"}</p>
            <p>Created: {product.createdAt}</p>
            <p className="mb-4">Updated: {product.updatedAt}</p>
            <Button color="secondary" onClick={toggleActive}>Toggle Active</Button>
            <PriceStockForm product={product} onUpdated={() => setReload(reload + 1)}></PriceStockForm>
            <div className="flex gap-4">
                <Link className="text-brand hover:underline dark:text-blue-400" href={`/products/${product.id}/edit`}>Edit</Link>
                <Link className="text-brand hover:underline dark:text-blue-400" href="/products">Back to products</Link>
            </div>
        </>
    )
}
