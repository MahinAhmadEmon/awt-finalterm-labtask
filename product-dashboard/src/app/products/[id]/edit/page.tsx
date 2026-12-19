"use client";

import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Product } from "@/types/product";
import ErrorBox from "@/custom_components/ErrorBox";
import ProductForm, { type FormValues } from "@/custom_components/ProductForm";

export default function EditProduct() {
    const { id } = useParams();
    const router = useRouter();
    const [product, setProduct] = useState<Product | null>(null);
    const [errors, setErrors] = useState<string[]>([]);

    useEffect(() => {
        async function loadProduct() {
            try {
                const response = await axios.get(`http://localhost:4000/products/${id}`);
                setProduct(response.data.data);
            }
            catch (error) {
                if (axios.isAxiosError(error)) {
                    setErrors([error.response?.data?.message || "Could not load product"]);
                }
            }
        }
        loadProduct();
    }, [id]);

    async function replaceProduct(values: FormValues) {
        try {
            await axios.put(`http://localhost:4000/products/${id}`, {
                name: values.name,
                description: values.description,
                price: Number(values.price),
                stock: Number(values.stock),
                category: values.category,
                isActive: values.isActive,
            });
            router.push(`/products/${id}`);
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                const message = error.response?.data?.message || "Could not save product";
                setErrors([message].flat());
            }
        }
    }

    return (
        <>
            <h1 className="mb-4 text-3xl font-bold">Edit Product</h1>
            <ErrorBox errors={errors}></ErrorBox>
            {product && (
                <ProductForm
                    startValues={{
                        name: product.name,
                        description: product.description || "",
                        price: String(product.price),
                        stock: String(product.stock),
                        category: product.category,
                        isActive: product.isActive,
                    }}
                    errors={errors}
                    onSubmit={replaceProduct}
                ></ProductForm>
            )}
        </>
    )
}
