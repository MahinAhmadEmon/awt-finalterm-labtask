const colors = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600",
    danger: "bg-red-600 text-white hover:bg-red-700",
};

export default function Button({ color, type = "button", disabled = false, onClick, children }: {
    color: "primary" | "secondary" | "danger";
    type?: "button" | "submit";
    disabled?: boolean;
    onClick?: () => void;
    children: React.ReactNode;
}) {
    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`rounded px-4 py-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${colors[color]}`}
        >
            {children}
        </button>
    )
}