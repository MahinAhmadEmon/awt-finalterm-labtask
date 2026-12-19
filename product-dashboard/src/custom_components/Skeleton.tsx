export default function Skeleton() {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((number) => (
                <div key={number} className="h-48 animate-pulse rounded-lg bg-gray-300 dark:bg-gray-700"></div>
            ))}
        </div>
    )
}
