export default function RenderInfo({ label }: { label: string }) {
    return (
        <p className="mb-4">{label}: {new Date().toLocaleTimeString()}</p>
    )
}