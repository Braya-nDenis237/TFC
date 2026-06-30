export default function CartSummary({
    total,
}) {
    return (
        <div
            className="
                mt-6
                bg-blue-50
                dark:bg-blue-900/20
                border
                border-blue-200
                dark:border-blue-800
                rounded-3xl
                p-5
            "
        >
            <div
                className="
                    flex
                    justify-between
                    items-center
                "
            >
                <span
                    className="
                        text-lg
                        font-semibold
                        text-gray-800
                        dark:text-white
                    "
                >
                    Total
                </span>

                <span
                    className="
                        text-2xl
                        font-bold
                        text-blue-600
                        dark:text-blue-400
                    "
                >
                    {Number(total).toLocaleString()} FCFA
                </span>
            </div>
        </div>
    );
}