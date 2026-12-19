"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ErrorBox from "@/custom_components/ErrorBox";
import ProductForm, { type FormValues } from "@/custom_components/ProductForm";

export default function NewProduct() {
    const router = useRouter();
    const [errors, setErrors] = useState<string[]>([]);

    async function createProduct(values: FormValues) {
        try {
            await axios.post("http://localhost:4000/products", {
                name: values.name,
                description: values.description || undefined,
                price: Number(values.price),
                stock: values.stock ? Number(values.stock) : undefined,
                category: values.category,
                isActive: values.isActive,
            });
            router.push("/products");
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
            <h1 className="mb-4 text-3xl font-bold">Add Product</h1>
            <ErrorBox errors={errors}></ErrorBox>
            <ProductForm
                startValues={{ name: "", description: "", price: "", stock: "", category: "", isActive: true }}
                errors={errors}
                onSubmit={createProduct}
            ></ProductForm>
        </>
    )
}