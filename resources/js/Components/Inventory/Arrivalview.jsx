import { Link } from "@inertiajs/react";
import { PackagePlus, Calendar, Smartphone, ArrowRight } from "lucide-react";

export default function ArrivalView({ arrivals = [] }) {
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
            {arrivals.length === 0 ? (
                <div
                    className="
                        py-16
                        text-center
                        text-gray-500
                        dark:text-gray-400
                    "
                >
                    Aucun arrivage enregistré.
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
                    {arrivals.map((arrival) => (
                        <div
                            key={arrival.arrival_id}
                            className="
                                rounded-2xl

                                border
                                border-gray-200
                                dark:border-gray-800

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

                                        bg-blue-100
                                        dark:bg-blue-900/30

                                        flex
                                        items-center
                                        justify-center
                                    "
                                >
                                    <PackagePlus
                                        size={22}
                                        className="text-blue-600"
                                    />
                                </div>

                                <div>
                                    <p
                                        className="
                                            text-sm
                                            text-gray-500
                                            dark:text-gray-400
                                        "
                                    >
                                        Arrivage
                                    </p>

                                    <h3
                                        className="
                                            font-bold
                                            text-lg

                                            text-gray-900
                                            dark:text-white
                                        "
                                    >
                                        {arrival.arrival_number}
                                    </h3>
                                </div>
                            </div>

                            <div className="mt-5 space-y-3">
                                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                    <Calendar size={18} />
                                    <span>
                                        {arrival.arrival_date ??
                                            "Date inconnue"}
                                    </span>
                                </div>

                                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                                    <Smartphone size={18} />
                                    <span>{arrival.quantity} téléphone(s)</span>
                                </div>
                            </div>

                            <div className="mt-6">
                                <Link
                                    href={`/arrivals/${arrival.arrival_id}`}
                                    className="
                                        inline-flex
                                        items-center
                                        gap-2

                                        text-blue-600
                                        hover:text-blue-700

                                        font-semibold
                                    "
                                >
                                    Voir l'arrivage
                                    <ArrowRight size={18} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
