import axios from "axios";
import type { Product } from "@/types/product";
import ErrorBox from "@/custom_components/ErrorBox";
import RenderInfo from "@/custom_components/RenderInfo";

export const dynamic = "force-dynamic";

export default async function SSR() {
    let products: Product[] = [];
    let error = "";

    try {
        const response = await axios.get("http://localhost:4000/products");
        products = response.data.data;
    }
    catch {
        error = "Could not load products";
    }

    return (
        <>
            <h1 className="mb-4 text-3xl font-bold">SSR</h1>
            <RenderInfo label="Server made this page at"></RenderInfo>
            <ErrorBox errors={error ? [error] : []}></ErrorBox>
            {products.map((product) => (
                <p key={product.id}>{product.name}</p>
            ))}
        </>
    )
}