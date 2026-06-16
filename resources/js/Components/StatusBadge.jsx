export default function StatusBadge({ children, color = "blue" }) {
    const colors = {
        red: "bg-red-100 text-red-600",
        green: "bg-green-100 text-green-600",
        yellow: "bg-yellow-100 text-yellow-600",
        blue: "bg-blue-100 text-blue-600",
    };

    return (
        <span
            className={`
                px-3
                py-1
                rounded-full
                text-sm
                font-medium
                ${colors[color]}
            `}
        >
            {children}
        </span>
    );
}
