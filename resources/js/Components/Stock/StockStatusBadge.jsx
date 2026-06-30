export default function StockStatusBadge({ quantity = 0, minStock = 5 }) {
    if (quantity <= 0) {
        return (
            <span
                className="
                    inline-flex
                    items-center

                    rounded-full

                    bg-red-100
                    dark:bg-red-900/30

                    text-red-700
                    dark:text-red-400

                    px-3
                    py-1

                    text-xs
                    font-semibold
                "
            >
                ❌ Rupture
            </span>
        );
    }

    if (quantity <= minStock) {
        return (
            <span
                className="
                    inline-flex
                    items-center

                    rounded-full

                    bg-yellow-100
                    dark:bg-yellow-900/30

                    text-yellow-700
                    dark:text-yellow-400

                    px-3
                    py-1

                    text-xs
                    font-semibold
                "
            >
                ⚠ Stock faible
            </span>
        );
    }

    return (
        <span
            className="
                inline-flex
                items-center

                rounded-full

                bg-green-100
                dark:bg-green-900/30

                text-green-700
                dark:text-green-400

                px-3
                py-1

                text-xs
                font-semibold
            "
        >
            ✔ Disponible
        </span>
    );
}
