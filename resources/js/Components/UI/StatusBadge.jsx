export default function StatusBadge({ status }) {
    const styles = {
        out: "bg-orange-100 text-orange-700",

        partial: "bg-yellow-100 text-yellow-700",

        sold: "bg-green-100 text-green-700",

        returned: "bg-gray-200 text-gray-700",
    };

    const labels = {
        out: "En démarche",

        partial: "Paiement partiel",

        sold: "Vendu",

        returned: "Retourné",
    };

    return (
        <span
            className={`
                px-3
                py-1
                rounded-full
                text-sm
                font-semibold
                ${styles[status] || "bg-gray-100 text-gray-700"}
            `}
        >
            {labels[status] || status}
        </span>
    );
}
