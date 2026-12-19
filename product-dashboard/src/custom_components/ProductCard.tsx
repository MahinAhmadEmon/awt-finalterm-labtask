import Link from "next/link";
import type { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
    return (
        <div className={`rounded-lg border border-gray-300 p-4 shadow dark:border-gray-700 dark:bg-gray-800 ${product.isActive ? "" : "opacity-50"}`}>
            <h2 className="text-xl font-bold">{product.name}</h2>
            <p>Category: {product.category}</p>
            <p>Price: ${product.price}</p>
            <p>Stock: {product.stock}</p>
            <p className="text-gray-600 dark:text-gray-400">{product.description || "No description"}</p>

            <div className="my-2 flex gap-2 text-sm text-white">
                <span className={`rounded-full px-3 py-1 ${product.isActive ? "bg-green-700" : "bg-gray-500"}`}>
                    {product.isActive ? "Active" : "Inactive"}
                </span>
                {product.stock < 10 && <span className="rounded-full bg-red-600 px-3 py-1">Low stock</span>}
            </div>

            <Link className="text-brand hover:underline dark:text-blue-400" href={`/products/${product.id}`}>View details</Link>
        </div>
    )
}