import { BarChart3, BadgeCent, Clock3, TrendingUp } from "lucide-react";

export default function AnalyticsView({
    rotationRate,
    mostProfitable = [],
    deadStock = [],
}) {
    return (
        <div className="space-y-6">
            {/* Rotation */}

            <div
                className="
                    rounded-3xl

                    bg-gradient-to-r
                    from-blue-600
                    to-blue-500

                    text-white

                    p-8

                    shadow-lg
                "
            >
                <div className="flex items-center gap-3">
                    <BarChart3 size={30} />

                    <h2 className="text-2xl font-bold">Rotation du stock</h2>
                </div>

                <div className="mt-8">
                    <p className="text-6xl font-black">{rotationRate}%</p>

                    <p className="mt-2 text-blue-100">
                        Pourcentage du stock vendu
                    </p>
                </div>

                <div className="mt-8">
                    <div className="h-3 rounded-full bg-blue-400/40">
                        <div
                            className="h-full rounded-full bg-white"
                            style={{
                                width: `${Math.min(rotationRate, 100)}%`,
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* Deux colonnes */}

            <div
                className="
                    grid
                    grid-cols-1
                    xl:grid-cols-2

                    gap-6
                "
            >
                {/* Rentabilité */}

                <div
                    className="
                        rounded-3xl

                        bg-white
                        dark:bg-gray-900

                        shadow-sm

                        p-6
                    "
                >
                    <div className="flex items-center gap-3 mb-6">
                        <TrendingUp className="text-green-600" size={24} />

                        <h2
                            className="
                                text-xl
                                font-bold

                                text-gray-900
                                dark:text-white
                            "
                        >
                            Modèles les plus rentables
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {mostProfitable.length === 0 ? (
                            <p className="text-gray-500 dark:text-gray-400">
                                Aucune donnée.
                            </p>
                        ) : (
                            mostProfitable.map((item, index) => (
                                <div
                                    key={index}
                                    className="
                                        flex
                                        justify-between
                                        items-center

                                        rounded-2xl

                                        bg-green-50
                                        dark:bg-green-900/20

                                        p-4
                                    "
                                >
                                    <span
                                        className="
                                            font-medium

                                            text-gray-900
                                            dark:text-white
                                        "
                                    >
                                        {item.name}
                                    </span>

                                    <span
                                        className="
                                            font-bold

                                            text-green-600
                                        "
                                    >
                                        {item.profit.toLocaleString()} FCFA
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Stock dormant */}

                <div
                    className="
                        rounded-3xl

                        bg-white
                        dark:bg-gray-900

                        shadow-sm

                        p-6
                    "
                >
                    <div className="flex items-center gap-3 mb-6">
                        <Clock3 className="text-orange-500" size={24} />

                        <h2
                            className="
                                text-xl
                                font-bold

                                text-gray-900
                                dark:text-white
                            "
                        >
                            Stock dormant
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {deadStock.length === 0 ? (
                            <div
                                className="
                                    rounded-2xl

                                    bg-green-50
                                    dark:bg-green-900/20

                                    p-5

                                    text-center

                                    text-green-600
                                    font-semibold
                                "
                            >
                                Aucun téléphone dormant.
                            </div>
                        ) : (
                            deadStock.map((phone) => (
                                <div
                                    key={phone.id}
                                    className="
                                        flex
                                        justify-between
                                        items-center

                                        rounded-2xl

                                        border
                                        border-gray-200
                                        dark:border-gray-800

                                        p-4
                                    "
                                >
                                    <div>
                                        <p
                                            className="
                                                font-semibold

                                                text-gray-900
                                                dark:text-white
                                            "
                                        >
                                            {phone.variant.product.brand}
                                        </p>

                                        <p
                                            className="
                                                text-sm

                                                text-gray-500
                                                dark:text-gray-400
                                            "
                                        >
                                            {phone.variant.model}
                                        </p>
                                    </div>

                                    <span
                                        className="
                                            rounded-full

                                            bg-orange-100
                                            dark:bg-orange-900/30

                                            px-3
                                            py-1

                                            text-sm
                                            font-semibold

                                            text-orange-600
                                        "
                                    >
                                        {phone.created_at}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
