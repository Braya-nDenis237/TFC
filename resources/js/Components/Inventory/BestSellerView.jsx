import {
    Trophy,
    Medal,
    Award,
    ShoppingCart,
} from "lucide-react";

export default function BestSellerView({
    bestSellers = [],
}) {
    function RankIcon(index) {
        if (index === 0)
            return <Trophy className="text-yellow-500" size={24} />;

        if (index === 1)
            return <Medal className="text-gray-500" size={24} />;

        if (index === 2)
            return <Award className="text-orange-500" size={24} />;

        return (
            <span
                className="
                    w-8
                    h-8

                    rounded-full

                    bg-blue-100
                    dark:bg-blue-900/30

                    flex
                    items-center
                    justify-center

                    text-blue-600
                    font-bold
                "
            >
                {index + 1}
            </span>
        );
    }

    const max = Math.max(
        ...bestSellers.map((item) => item.quantity),
        1
    );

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
            {bestSellers.length === 0 ? (
                <div
                    className="
                        py-16

                        text-center

                        text-gray-500
                        dark:text-gray-400
                    "
                >
                    Aucune vente enregistrée.
                </div>
            ) : (
                <div className="space-y-5">
                    {bestSellers.map((item, index) => {
                        const percent =
                            (item.quantity / max) * 100;

                        return (
                            <div
                                key={index}
                                className="
                                    rounded-2xl

                                    border
                                    border-gray-200
                                    dark:border-gray-800

                                    p-5

                                    transition-all

                                    hover:shadow-lg
                                "
                            >
                                <div
                                    className="
                                        flex
                                        items-center
                                        justify-between
                                    "
                                >
                                    <div
                                        className="
                                            flex
                                            items-center
                                            gap-4
                                        "
                                    >
                                        {RankIcon(index)}

                                        <div>
                                            <h3
                                                className="
                                                    font-semibold

                                                    text-gray-900
                                                    dark:text-white
                                                "
                                            >
                                                {item.name}
                                            </h3>

                                            <p
                                                className="
                                                    text-sm

                                                    text-gray-500
                                                    dark:text-gray-400
                                                "
                                            >
                                                Meilleure vente
                                            </p>
                                        </div>
                                    </div>

                                    <div
                                        className="
                                            flex
                                            items-center
                                            gap-2

                                            text-green-600
                                            font-bold
                                        "
                                    >
                                        <ShoppingCart size={18} />

                                        {item.quantity}
                                    </div>
                                </div>

                                <div
                                    className="
                                        mt-5

                                        h-2

                                        rounded-full

                                        bg-gray-200
                                        dark:bg-gray-800
                                    "
                                >
                                    <div
                                        className="
                                            h-full

                                            rounded-full

                                            bg-green-600
                                        "
                                        style={{
                                            width: `${percent}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}