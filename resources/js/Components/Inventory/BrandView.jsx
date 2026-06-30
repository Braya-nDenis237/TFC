export default function BrandView({ brands = [] }) {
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
            <div
                className="
                    grid
                    grid-cols-1
                    md:grid-cols-3
                    xl:grid-cols-4

                    gap-4
                "
            >
                {brands.map((brand, index) => (
                    <div
                        key={index}
                        className="
                            rounded-2xl

                            border
                            border-gray-200
                            dark:border-gray-800

                            p-5

                            transition
                            hover:shadow-md
                        "
                    >
                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            Marque
                        </p>

                        <h2
                            className="
                                mt-2

                                text-xl
                                font-bold

                                text-gray-900
                                dark:text-white
                            "
                        >
                            {brand.brand}
                        </h2>

                        <p
                            className="
                                mt-4

                                text-3xl
                                font-bold

                                text-blue-600
                            "
                        >
                            {brand.quantity}
                        </p>

                        <p
                            className="
                                text-sm

                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            téléphone(s)
                        </p>
                    </div>
                ))}
            </div>

            {brands.length === 0 && (
                <div
                    className="
                        py-16

                        text-center

                        text-gray-500
                        dark:text-gray-400
                    "
                >
                    Aucune marque trouvée.
                </div>
            )}
        </div>
    );
}
