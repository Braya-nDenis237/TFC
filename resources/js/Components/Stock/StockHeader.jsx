import { Link } from "@inertiajs/react";
import { PackageOpen, History, BarChart3 } from "lucide-react";

export default function StockHeader() {
    return (
        <div
            className="
                flex
                flex-col
                lg:flex-row
                justify-between
                lg:items-center
                gap-4
            "
        >
            <div>
                <h1
                    className="
                        flex
                        items-center
                        gap-3

                        text-3xl
                        font-bold

                        text-gray-800
                        dark:text-white
                    "
                >
                    <PackageOpen size={34} />
                    Gestion du stock
                </h1>

                <p
                    className="
                        mt-2

                        text-gray-500
                        dark:text-gray-400
                    "
                >
                    Gérez les mouvements de stock des accessoires.
                </p>
            </div>

            <div className="flex flex-wrap gap-3">
                <Link
                    href="/stock-movements"
                    className="
                        inline-flex
                        items-center
                        gap-2

                        bg-green-600
                        hover:bg-green-700

                        text-white

                        px-5
                        py-3

                        rounded-2xl

                        transition
                    "
                >
                    <History size={18} />
                    Historique
                </Link>

                <Link
                    href="/stock/dashboard"
                    className="
                        inline-flex
                        items-center
                        gap-2

                        bg-blue-600
                        hover:bg-blue-700

                        text-white

                        px-5
                        py-3

                        rounded-2xl

                        transition
                    "
                >
                    <BarChart3 size={18} />
                    Dashboard
                </Link>
            </div>
        </div>
    );
}
