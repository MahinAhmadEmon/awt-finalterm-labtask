import Link from "next/link";

export default function Rendering() {
    return (
        <>
            <h1 className="mb-4 text-3xl font-bold">Rendering</h1>
            <div className="flex gap-4">
                <Link className="text-brand hover:underline dark:text-blue-400" href="/rendering/csr">CSR</Link>
                <Link className="text-brand hover:underline dark:text-blue-400" href="/rendering/ssr">SSR</Link>
                <Link className="text-brand hover:underline dark:text-blue-400" href="/rendering/ssg">SSG</Link>
            </div>
        </>
    )
}