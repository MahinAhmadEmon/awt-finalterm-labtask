import { products } from "@/data/products";
import ProductCard from "@/custom_components/ProductCard";

export default function Products() {
    return (
        <>
            <h1>Products</h1>
            <div className="grid grid-cols-3 gap-4">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product}></ProductCard>
                ))}
            </div>
        </>
    )
}