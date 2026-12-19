"use client";

import { useState } from "react";
import Button from "@/custom_components/Button";

export type FormValues = {
    name: string;
    description: string;
    price: string;
    stock: string;
    category: string;
    isActive: boolean;
};

export default function ProductForm({ startValues, errors, onSubmit }: {
    startValues: FormValues;
    errors: string[];
    onSubmit: (values: FormValues) => Promise<void>;
}) {
    const [formData, setFormData] = useState<FormValues>(startValues);
    const [saving, setSaving] = useState<boolean>(false);

    function inputStyle(field: string) {
        const isInvalid = errors.some((error) => error.startsWith(field));
        return `mb-4 block w-full rounded border p-2 focus:outline-none focus:ring-2 focus:ring-brand dark:bg-gray-800 ${isInvalid ? "border-red-500" : "border-gray-400"}`;
    }

    return (
        <form className="max-w-md" onSubmit={async (e) => {
            e.preventDefault();
            setSaving(true);
            await onSubmit(formData);
            setSaving(false);
        }}>
            <label htmlFor="name">Name</label>
            <input id="name" className={inputStyle("name")} type="text" value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}></input>

            <label htmlFor="description">Description</label>
            <input id="description" className={inputStyle("description")} type="text" value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}></input>

            <label htmlFor="price">Price</label>
            <input id="price" className={inputStyle("price")} type="text" value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}></input>

            <label htmlFor="stock">Stock</label>
            <input id="stock" className={inputStyle("stock")} type="text" value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}></input>

            <label htmlFor="category">Category</label>
            <input id="category" className={inputStyle("category")} type="text" value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}></input>

            <div className="mb-4 flex gap-2">
                <input id="isActive" type="checkbox" checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}></input>
                <label htmlFor="isActive">Active</label>
            </div>

            <Button color="primary" type="submit" disabled={saving}>Save</Button>
        </form>
    )
}
