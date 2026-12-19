export default function ErrorBox({ errors }: { errors: string[] }) {
    if (errors.length === 0) {
        return null;
    }

    return (
        <div className="my-4 rounded border border-red-500 bg-red-100 p-3 text-red-700 dark:bg-red-950 dark:text-red-300">
            {errors.map((error) => (
                <p key={error}>{error}</p>
            ))}
        </div>
    )
}
