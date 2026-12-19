"use client";

import axios from "axios";
import { useState } from "react";
import type { Product } from "@/types/product";

export default function PriceStockForm({ product, onUpdated }: {
    product: Product;
    onUpdated: () => void;
}) {
    const [price, setPrice] = useState<string>(String(product.price));
    const [stock, setStock] = useState<string>(String(product.stock));
    const [errors, setErrors] = useState<string[]>([]);

    async function updateProduct() {
        try {
            await axios.patch(`http://localhost:4000/products/${product.id}`, {
                price: Number(price),
                stock: Number(stock),
            });
            setErrors([]);
            onUpdated();
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                const message = error.response?.data?.message || "Could not update product";
                setErrors([message].flat());
            }
        }
    }

    return (
        <div>
            <label>Price</label>
            <input className="border" type="text" value={price} onChange={(e) => setPrice(e.target.value)}></input>
            <label>Stock</label>
            <input className="border" type="text" value={stock} onChange={(e) => setStock(e.target.value)}></input>
            <button onClick={updateProduct}>Update</button>
            {errors.map((error) => (
                <p key={error}>{error}</p>
            ))}
        </div>
    )
}