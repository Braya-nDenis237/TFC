import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import PageHeader from "@/Components/PageHeader";
import { router } from "@inertiajs/react";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function ShopsComparison({ shops = [], filters = {} }) {
    /*
    |--------------------------------------------------------------------------
    | 🔍 FILTER
    |--------------------------------------------------------------------------
    */

    function filter(period) {
        router.get(
            "/shops/comparison",

            {
                period,
            },

            {
                preserveState: true,
                replace: true,
            },
        );
    }

    /*
    |--------------------------------------------------------------------------
    | 📊 CHART DATA
    |--------------------------------------------------------------------------
    */

    const chartData = {
        labels: shops.map((s) => s.name),

        datasets: [
            {
                label: "Chiffre d'affaire",

                data: shops.map((s) => s.revenue),

                backgroundColor: "rgba(59,130,246,0.8)",

                borderRadius: 12,
            },

            {
                label: "Profit",

                data: shops.map((s) => s.profit),

                backgroundColor: "rgba(16,185,129,0.8)",

                borderRadius: 12,
            },
        ],
    };

    /*
    |--------------------------------------------------------------------------
    | 📈 STATS
    |--------------------------------------------------------------------------
    */

    const totalRevenue = shops.reduce(
        (sum, s) => sum + s.revenue,

        0,
    );

    const totalProfit = shops.reduce(
        (sum, s) => sum + s.profit,

        0,
    );

    const totalSales = shops.reduce(
        (sum, s) => sum + s.sales,

        0,
    );

    const bestShop = shops[0];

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
                    title="Comparaison des boutiques"
                    backUrl="/shops"
                    breadcrumbs={[
                        {
                            label: "Boutiques",
                            href: "/shops",
                        },
                        {
                            label: "Comparaison",
                        },
                    ]}
                />
                {/* HEADER */}
                <div
                    className="
                        flex
                        flex-col
                        md:flex-row
                        justify-between
                        md:items-center
                        gap-4
                    "
                >
                    <div>
                        {/* <h1
                            className="
                                text-3xl
                                font-bold
                                text-gray-800
                                dark:text-white
                            "
                        >
                            🏪 Comparaison Boutiques
                        </h1> */}

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-1
                            "
                        >
                            Analyse des performances des magasins
                        </p>
                    </div>

                    {/* BEST SHOP */}
                    {bestShop && (
                        <div
                            className="
                                bg-gradient-to-r
                                from-blue-600
                                to-indigo-700
                                text-white
                                rounded-3xl
                                px-6
                                py-5
                                shadow-lg
                                min-w-[280px]
                            "
                        >
                            <p className="text-sm opacity-90">
                                🥇 Meilleure boutique
                            </p>

                            <h2
                                className="
                                    text-2xl
                                    font-bold
                                    mt-2
                                "
                            >
                                {bestShop.name}
                            </h2>

                            <p className="mt-2 opacity-90">
                                {bestShop.revenue} FCFA
                            </p>
                        </div>
                    )}
                </div>

                {/* FILTERS */}
                <div className="flex gap-3 flex-wrap">
                    {[
                        {
                            key: "today",
                            label: "Aujourd’hui",
                        },

                        {
                            key: "week",
                            label: "Semaine",
                        },

                        {
                            key: "month",
                            label: "Mois",
                        },
                    ].map((p) => (
                        <button
                            key={p.key}
                            onClick={() => filter(p.key)}
                            className={`
                                px-5
                                py-3
                                rounded-2xl
                                font-medium
                                transition-all
                                duration-300
                                shadow-sm
                                ${
                                    filters.period === p.key
                                        ? `
                                            bg-green-600
                                            text-white
                                            shadow-lg
                                            scale-105
                                        `
                                        : `
                                            bg-white
                                            dark:bg-gray-900
                                            text-gray-700
                                            dark:text-gray-300
                                            border
                                            border-gray-200
                                            dark:border-gray-700
                                            hover:bg-gray-50
                                            dark:hover:bg-gray-800
                                        `
                                }
                            `}
                        >
                            {p.label}
                        </button>
                    ))}
                </div>

                {/* STATS */}
                <div
                    className="
                        grid
                        grid-cols-1
                        md:grid-cols-3
                        gap-4
                    "
                >
                    {/* REVENUE */}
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
                            Chiffre d’affaires
                        </p>

                        <h3
                            className="
                                text-3xl
                                font-bold
                                text-blue-600
                                dark:text-blue-400
                                mt-2
                            "
                        >
                            {totalRevenue} FCFA
                        </h3>
                    </div>

                    {/* SALES */}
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
                            Nombre ventes
                        </p>

                        <h3
                            className="
                                text-3xl
                                font-bold
                                text-purple-600
                                dark:text-purple-400
                                mt-2
                            "
                        >
                            {totalSales}
                        </h3>
                    </div>

                    {/* PROFIT */}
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
                            Profit total
                        </p>

                        <h3
                            className="
                                text-3xl
                                font-bold
                                text-green-600
                                dark:text-green-400
                                mt-2
                            "
                        >
                            {totalProfit} FCFA
                        </h3>
                    </div>
                </div>

                {/* CHART */}
                <div
                    className="
                        bg-white
                        dark:bg-gray-900
                        border
                        border-gray-200
                        dark:border-gray-800
                        rounded-3xl
                        shadow-sm
                        p-6
                    "
                >
                    <div
                        className="
                            flex
                            justify-between
                            items-center
                            mb-6
                        "
                    >
                        <div>
                            <h2
                                className="
                                    text-xl
                                    font-bold
                                    text-gray-800
                                    dark:text-white
                                "
                            >
                                📊 Performances
                            </h2>

                            <p
                                className="
                                    text-sm
                                    text-gray-500
                                    dark:text-gray-400
                                    mt-1
                                "
                            >
                                Comparaison CA et profits
                            </p>
                        </div>
                    </div>

                    <Bar
                        data={chartData}
                        options={{
                            responsive: true,

                            plugins: {
                                legend: {
                                    position: "top",
                                },
                            },

                            scales: {
                                y: {
                                    beginAtZero: true,
                                },
                            },
                        }}
                    />
                </div>

                {/* TABLE */}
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
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            {/* HEADER */}
                            <thead
                                className="
                                    bg-gray-100
                                    dark:bg-gray-800
                                "
                            >
                                <tr
                                    className="
                                        text-left
                                        text-gray-700
                                        dark:text-gray-300
                                    "
                                >
                                    <th className="p-5">Rang</th>

                                    <th className="p-5">Boutique</th>

                                    <th className="p-5">CA</th>

                                    <th className="p-5">Ventes</th>

                                    <th className="p-5">Profit</th>

                                    <th className="p-5">Performance</th>
                                </tr>
                            </thead>

                            {/* BODY */}
                            <tbody>
                                {shops.map((s, i) => {
                                    const margin =
                                        s.revenue > 0
                                            ? Math.round(
                                                  (s.profit / s.revenue) * 100,
                                              )
                                            : 0;

                                    return (
                                        <tr
                                            key={s.id}
                                            className="
                                                border-t
                                                border-gray-100
                                                dark:border-gray-800
                                                hover:bg-gray-50
                                                dark:hover:bg-gray-800/40
                                                transition-all
                                                duration-300
                                            "
                                        >
                                            {/* RANK */}
                                            <td className="p-5">
                                                <div
                                                    className="
                                                        font-bold
                                                        text-lg
                                                    "
                                                >
                                                    {i === 0 && "🥇"}

                                                    {i === 1 && "🥈"}

                                                    {i === 2 && "🥉"}

                                                    {i > 2 && (
                                                        <span
                                                            className="
                                                                    text-gray-700
                                                                    dark:text-gray-300
                                                                "
                                                        >
                                                            #{i + 1}
                                                        </span>
                                                    )}
                                                </div>
                                            </td>

                                            {/* SHOP */}
                                            <td className="p-5">
                                                <p
                                                    className="
                                                        font-semibold
                                                        text-gray-800
                                                        dark:text-white
                                                    "
                                                >
                                                    {s.name}
                                                </p>
                                            </td>

                                            {/* REVENUE */}
                                            <td
                                                className="
                                                    p-5
                                                    font-bold
                                                    text-blue-600
                                                    dark:text-blue-400
                                                "
                                            >
                                                {s.revenue} FCFA
                                            </td>

                                            {/* SALES */}
                                            <td
                                                className="
                                                    p-5
                                                    text-gray-700
                                                    dark:text-gray-300
                                                "
                                            >
                                                {s.sales}
                                            </td>

                                            {/* PROFIT */}
                                            <td
                                                className="
                                                    p-5
                                                    font-bold
                                                    text-green-600
                                                    dark:text-green-400
                                                "
                                            >
                                                {s.profit} FCFA
                                            </td>

                                            {/* PERFORMANCE */}
                                            <td className="p-5">
                                                <div className="space-y-2">
                                                    <div
                                                        className="
                                                            flex
                                                            justify-between
                                                            items-center
                                                        "
                                                    >
                                                        <span
                                                            className="
                                                                text-sm
                                                                font-semibold
                                                                text-gray-700
                                                                dark:text-gray-300
                                                            "
                                                        >
                                                            {margin}%
                                                        </span>
                                                    </div>

                                                    <div
                                                        className="
                                                            w-full
                                                            h-3
                                                            bg-gray-200
                                                            dark:bg-gray-700
                                                            rounded-full
                                                            overflow-hidden
                                                        "
                                                    >
                                                        <div
                                                            className="
                                                                h-3
                                                                bg-green-500
                                                                rounded-full
                                                                transition-all
                                                                duration-700
                                                            "
                                                            style={{
                                                                width: `${Math.min(
                                                                    margin,
                                                                    100,
                                                                )}%`,
                                                            }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {/* EMPTY */}
                    {shops.length === 0 && (
                        <div
                            className="
                                p-12
                                text-center
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            <div className="text-6xl mb-4">🏪</div>

                            <h3 className="text-xl font-bold">
                                Aucune boutique
                            </h3>

                            <p className="text-sm mt-2">
                                Les statistiques apparaîtront ici.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
