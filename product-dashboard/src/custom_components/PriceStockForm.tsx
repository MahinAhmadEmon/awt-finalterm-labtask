"use client";

import axios from "axios";
import { useState } from "react";
import type { Product } from "@/types/product";
import Button from "@/custom_components/Button";
import ErrorBox from "@/custom_components/ErrorBox";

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

    function inputStyle(field: string) {
        const isInvalid = errors.some((error) => error.startsWith(field));
        return `mb-4 block w-full rounded border p-2 focus:outline-none focus:ring-2 focus:ring-brand dark:bg-gray-800 ${isInvalid ? "border-red-500" : "border-gray-400"}`;
    }

    return (
        <div className="my-4 max-w-md">
            <ErrorBox errors={errors}></ErrorBox>
            <label htmlFor="price">Price</label>
            <input id="price" className={inputStyle("price")} type="text" value={price} onChange={(e) => setPrice(e.target.value)}></input>
            <label htmlFor="stock">Stock</label>
            <input id="stock" className={inputStyle("stock")} type="text" value={stock} onChange={(e) => setStock(e.target.value)}></input>
            <Button color="primary" onClick={updateProduct}>Update</Button>
        </div>
    )
}
