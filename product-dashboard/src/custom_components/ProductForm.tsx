"use client";

import { useState } from "react";

export type FormValues = {
    name: string;
    description: string;
    price: string;
    stock: string;
    category: string;
    isActive: boolean;
};

export default function ProductForm({ startValues, onSubmit }: {
    startValues: FormValues;
    onSubmit: (values: FormValues) => void;
}) {
    const [formData, setFormData] = useState<FormValues>(startValues);

    return (
        <form onSubmit={(e) => {
            e.preventDefault();
            onSubmit(formData);
        }}>
            <label>Name</label>
            <input className="border" type="text" value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}></input><br></br>

            <label>Description</label>
            <input className="border" type="text" value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}></input><br></br>

            <label>Price</label>
            <input className="border" type="text" value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}></input><br></br>

            <label>Stock</label>
            <input className="border" type="text" value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}></input><br></br>

            <label>Category</label>
            <input className="border" type="text" value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}></input><br></br>

            <label>Active</label>
            <input type="checkbox" checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}></input><br></br>

            <button type="submit">Save</button>
        </form>
    )
}