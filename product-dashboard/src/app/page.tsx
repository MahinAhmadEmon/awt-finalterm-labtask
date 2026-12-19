"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import type { Product } from "@/types/product";
import ErrorBox from "@/custom_components/ErrorBox";

export default function Home() {
    const [products, setProducts] = useState<Product[]>([]);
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
        }
        loadProducts();
    }, []);

    const totalProducts = products.length;
    const activeProducts = products.filter((product) => product.isActive).length;
    const totalStock = products.reduce((sum, product) => sum + product.stock, 0);

    return (
        <>
            <h1 className="mb-4 text-3xl font-bold text-blue-600 dark:text-blue-400">Product Inventory</h1>
            <p>Manage all your products in one place</p>
            <ErrorBox errors={error ? [error] : []}></ErrorBox>
            <p>Total products: {totalProducts}</p>
            <p>Active products: {activeProducts}</p>
            <p>Total stock: {totalStock}</p>
        </>
    )
}
