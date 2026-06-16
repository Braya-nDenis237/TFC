import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import PageHeader from "@/Components/PageHeader";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Tooltip,
    Legend,
} from "chart.js";

import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Tooltip,
    Legend,
);

import {
    Users,
    UserStar,
    Package,
    Package2,
    PackagePlus,
    Smartphone,
    Boxes,
    ShoppingCart,
    Wrench,
    Store,
    BarChart3,
    FileBarChart2Icon,
    ClipboardList,
    Shield,
    Settings,
    ChevronDown,
    Truck,
    Layers3,
    BoxesIcon,
    GitBranch,
    Camera,
    ScanLine,
    History,
    Award,
    Trophy,
    TriangleAlert,
    Bookmark,
    Building2,
    BadgeCheck,
    HardDrive,
    BadgeCentIcon,
    BadgeCent,
    Clock3,
    BadgeDollarSign,
    LockKeyholeIcon,
    PackageOpenIcon,
    Plus,
    Minus,
    Activity,
    Clock4,
    SquareArrowUpRightIcon,
} from "lucide-react";

export default function StockDashboard({
    lowStock = [],
    topProducts = [],
    unsoldProducts = [],
    suggestions = [],
}) {
    /*
    |--------------------------------------------------------------------------
    |  TOP PRODUCTS
    |--------------------------------------------------------------------------
    */

    const topData = {
        labels: topProducts.map(
            (p) =>
                `${p.variant?.product?.brand || ""} ${p.variant?.model || ""}`,
        ),

        datasets: [
            {
                label: "Ventes",
                data: topProducts.map((p) => p.sales_count || p.total || 0),

                backgroundColor: [
                    "#3b82f6",
                    "#10b981",
                    "#f59e0b",
                    "#ef4444",
                    "#8b5cf6",
                ],

                borderRadius: 10,
            },
        ],
    };

    /*
    |--------------------------------------------------------------------------
    |  LOW STOCK
    |--------------------------------------------------------------------------
    */

    const lowStockData = {
        labels: lowStock.map(
            (i) =>
                `${i.variant?.product?.brand || ""} ${i.variant?.model || ""}`,
        ),

        datasets: [
            {
                label: "Stock",
                data: lowStock.map((i) => i.quantity),

                backgroundColor: [
                    "#ef4444",
                    "#f97316",
                    "#f59e0b",
                    "#eab308",
                    "#84cc16",
                ],
            },
        ],
    };

    return (
        <AuthenticatedLayout>
            <div
                className="
                    transition-colors
                    duration-300
                    p-6
                    space-y-6
                "
            >
                <PageHeader
                    title="Dashboard Stock Intelligent"
                    backUrl="/stock"
                    breadcrumbs={[
                        {
                            label: "Stock",
                            href: "/stock",
                        },
                        {
                            label: "Statistiques",
                        },
                    ]}
                />
                {/* HEADER */}
                <div>
                    {/* <h1
                        className="
                            text-3xl
                            font-bold
                            text-gray-800
                            dark:text-white
                        "
                    >
                        📦 Dashboard Stock Intelligent
                    </h1> */}

                    <p
                        className="
                            text-gray-500
                            dark:text-gray-400
                            mt-1
                        "
                    >
                        Analyse intelligente des stocks et ventes
                    </p>
                </div>

                {/* KPI */}
                <div
                    className="
                        grid
                        grid-cols-1
                        md:grid-cols-2
                        xl:grid-cols-4
                        gap-6
                    "
                >
                    {/* LOW STOCK */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-6
                            shadow-sm
                            transition-all
                            duration-300
                        "
                    >
                        <p
                            className="
                                text-sm
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            <TriangleAlert /> Produits critiques
                        </p>

                        <h3
                            className="
                                text-4xl
                                font-bold
                                text-red-500
                                mt-2
                            "
                        >
                            {lowStock.length}
                        </h3>
                    </div>

                    {/* TOP SALES */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-6
                            shadow-sm
                        "
                    >
                        <p
                            className="
                                text-sm
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            <Trophy /> Top produits
                        </p>

                        <h3
                            className="
                                text-4xl
                                font-bold
                                text-blue-500
                                mt-2
                            "
                        >
                            {topProducts.length}
                        </h3>
                    </div>

                    {/* UNSOLD */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-6
                            shadow-sm
                        "
                    >
                        <p
                            className="
                                text-sm
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            <Clock4 /> Produits dormants
                        </p>

                        <h3
                            className="
                                text-4xl
                                font-bold
                                text-yellow-500
                                mt-2
                            "
                        >
                            {unsoldProducts.length}
                        </h3>
                    </div>

                    {/* SUGGESTIONS */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-6
                            shadow-sm
                        "
                    >
                        <p
                            className="
                                text-sm
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            <SquareArrowUpRightIcon /> Suggestions
                        </p>

                        <h3
                            className="
                                text-4xl
                                font-bold
                                text-green-500
                                mt-2
                            "
                        >
                            {suggestions.length}
                        </h3>
                    </div>
                </div>

                {/* CHARTS */}
                <div
                    className="
                        grid
                        grid-cols-1
                        xl:grid-cols-2
                        gap-6
                    "
                >
                    {/* TOP SALES */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-6
                            shadow-sm
                            transition-all
                            duration-300
                        "
                    >
                        <h3
                            className="
                                text-xl
                                font-bold
                                text-gray-800
                                dark:text-white
                                mb-6
                            "
                        >
                            <Trophy /> Top ventes
                        </h3>

                        <Bar data={topData} />
                    </div>

                    {/* LOW STOCK */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-6
                            shadow-sm
                            transition-all
                            duration-300
                        "
                    >
                        <h3
                            className="
                                text-xl
                                font-bold
                                text-gray-800
                                dark:text-white
                                mb-6
                            "
                        >
                            <TriangleAlert /> Stock critique
                        </h3>

                        <Doughnut data={lowStockData} />
                    </div>
                </div>

                {/* LOW STOCK LIST */}
                <div
                    className="
                        bg-white
                        dark:bg-gray-900
                        border
                        border-gray-200
                        dark:border-gray-800
                        rounded-3xl
                        shadow-sm
                        overflow-hidden
                    "
                >
                    <div className="p-6 border-b border-gray-200 dark:border-gray-800">
                        <h3
                            className="
                                text-xl
                                font-bold
                                text-red-500
                            "
                        >
                            <TriangleAlert /> Produits en rupture
                        </h3>
                    </div>

                    <div className="divide-y divide-gray-100 dark:divide-gray-800">
                        {lowStock.map((item) => (
                            <div
                                key={item.id}
                                className="
                                    p-5
                                    flex
                                    justify-between
                                    items-center
                                    hover:bg-gray-50
                                    dark:hover:bg-gray-800/40
                                    transition-all
                                    duration-200
                                "
                            >
                                <div>
                                    <p
                                        className="
                                            font-semibold
                                            text-gray-800
                                            dark:text-white
                                        "
                                    >
                                        {item.variant?.product?.brand}{" "}
                                        {item.variant?.model}
                                    </p>

                                    <p
                                        className="
                                            text-sm
                                            text-gray-500
                                            dark:text-gray-400
                                            mt-1
                                        "
                                    >
                                        Stock faible détecté
                                    </p>
                                </div>

                                <span
                                    className="
                                        bg-red-100
                                        text-red-700
                                        dark:bg-red-900/30
                                        dark:text-red-400
                                        px-4
                                        py-2
                                        rounded-2xl
                                        text-sm
                                        font-bold
                                    "
                                >
                                    {item.quantity}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* UNSOLD PRODUCTS */}
                <div
                    className="
                        bg-white
                        dark:bg-gray-900
                        border
                        border-gray-200
                        dark:border-gray-800
                        rounded-3xl
                        shadow-sm
                        overflow-hidden
                    "
                >
                    <div className="p-6 border-b border-gray-200 dark:border-gray-800">
                        <h3
                            className="
                                text-xl
                                font-bold
                                text-yellow-500
                            "
                        >
                            <Clock4 /> Produits jamais vendus
                        </h3>
                    </div>

                    <div className="divide-y divide-gray-100 dark:divide-gray-800">
                        {unsoldProducts.map((p) => (
                            <div
                                key={p.id}
                                className="
                                    p-5
                                    hover:bg-gray-50
                                    dark:hover:bg-gray-800/40
                                    transition-all
                                    duration-200
                                "
                            >
                                <p
                                    className="
                                        font-semibold
                                        text-gray-800
                                        dark:text-white
                                    "
                                >
                                    {p.product?.brand} {p.model}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* SUGGESTIONS */}
                <div
                    className="
                        bg-white
                        dark:bg-gray-900
                        border
                        border-gray-200
                        dark:border-gray-800
                        rounded-3xl
                        shadow-sm
                        overflow-hidden
                    "
                >
                    <div className="p-6 border-b border-gray-200 dark:border-gray-800">
                        <h3
                            className="
                                text-xl
                                font-bold
                                text-green-500
                            "
                        >
                            <SquareArrowUpRightIcon /> Suggestions de commande
                        </h3>
                    </div>

                    <div className="divide-y divide-gray-100 dark:divide-gray-800">
                        {suggestions.map((s, i) => (
                            <div
                                key={i}
                                className="
                                    p-5
                                    hover:bg-gray-50
                                    dark:hover:bg-gray-800/40
                                    transition-all
                                    duration-200
                                "
                            >
                                <div
                                    className="
                                    flex
                                    justify-between
                                    items-start
                                    gap-4
                                "
                                >
                                    <div>
                                        <p
                                            className="
                                                font-semibold
                                                text-gray-800
                                                dark:text-white
                                            "
                                        >
                                            {s.product}
                                        </p>

                                        <div
                                            className="
                                                mt-2
                                                space-y-1
                                                text-sm
                                                text-gray-500
                                                dark:text-gray-400
                                            "
                                        >
                                            <p>
                                                Stock actuel :{" "}
                                                <span className="font-bold">
                                                    {s.current}
                                                </span>
                                            </p>

                                            <p>
                                                Ventes :{" "}
                                                <span className="font-bold">
                                                    {s.sold}
                                                </span>
                                            </p>
                                        </div>
                                    </div>

                                    <div
                                        className="
                                            bg-green-100
                                            text-green-700
                                            dark:bg-green-900/30
                                            dark:text-green-400
                                            px-4
                                            py-2
                                            rounded-2xl
                                            font-bold
                                            text-sm
                                        "
                                    >
                                        Commander : {s.suggested}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
