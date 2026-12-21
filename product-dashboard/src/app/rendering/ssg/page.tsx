import axios from "axios";
import type { Product } from "@/types/product";
import ErrorBox from "@/custom_components/ErrorBox";
import RenderInfo from "@/custom_components/RenderInfo";

export const dynamic = "force-static";

export default async function SSG() {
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
            <h1 className="mb-4 text-3xl font-bold">SSG</h1>
            <RenderInfo label="Page was built at"></RenderInfo>
            <ErrorBox errors={error ? [error] : []}></ErrorBox>
            {products.map((product) => (
                <p key={product.id}>{product.name}</p>
            ))}
        </>
    )
}