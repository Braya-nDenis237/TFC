import { TriangleAlert, Package } from "lucide-react";

export default function LowStockView({ lowStock = [] }) {
    return (
        <div
            className="
                bg-white
                dark:bg-gray-900

                rounded-3xl

                p-6

                shadow-sm
            "
        >
            {lowStock.length === 0 ? (
                <div
                    className="
                        py-16

                        flex
                        flex-col
                        items-center

                        text-center
                    "
                >
                    <Package
                        size={50}
                        className="text-green-500 mb-4"
                    />

                    <h2
                        className="
                            text-xl
                            font-semibold

                            text-gray-900
                            dark:text-white
                        "
                    >
                        Aucun stock critique
                    </h2>

                    <p
                        className="
                            mt-2

                            text-gray-500
                            dark:text-gray-400
                        "
                    >
                        Tous les produits disposent d'un stock suffisant.
                    </p>
                </div>
            ) : (
                <div
                    className="
                        grid
                        grid-cols-1
                        md:grid-cols-2
                        xl:grid-cols-3

                        gap-5
                    "
                >
                    {lowStock.map((item, index) => (
                        <div
                            key={index}
                            className="
                                rounded-2xl

                                border
                                border-red-200
                                dark:border-red-900

                                bg-red-50
                                dark:bg-red-900/20

                                p-5

                                transition-all

                                hover:shadow-lg
                                hover:-translate-y-1
                            "
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className="
                                        h-12
                                        w-12

                                        rounded-xl

                                        bg-red-100
                                        dark:bg-red-900/30

                                        flex
                                        items-center
                                        justify-center
                                    "
                                >
                                    <TriangleAlert
                                        size={24}
                                        className="text-red-600"
                                    />
                                </div>

                                <div>
                                    <h3
                                        className="
                                            font-semibold

                                            text-gray-900
                                            dark:text-white
                                        "
                                    >
                                        {item.label}
                                    </h3>

                                    <p
                                        className="
                                            text-sm

                                            text-red-600
                                        "
                                    >
                                        Stock critique
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6">
                                <span
                                    className="
                                        inline-flex
                                        items-center

                                        rounded-full

                                        bg-red-600

                                        px-4
                                        py-2

                                        text-white
                                        font-bold
                                    "
                                >
                                    {item.quantity} restant(s)
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}