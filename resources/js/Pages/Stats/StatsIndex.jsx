import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import {
    Chart as ChartJS,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend,
    BarElement,
    Filler,
} from "chart.js";

import { router } from "@inertiajs/react";

import { Line, Bar } from "react-chartjs-2";

ChartJS.register(
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend,
    BarElement,
    Filler,
);

export default function StatsIndex({
    totalRevenue = 0,
    totalSales = 0,
    totalProfit = 0,
    averageSale = 0,
    salesPerDay = [],
    salesByUser = [],
    filters = {},
}) {
    /*
    |--------------------------------------------------------------------------
    | 📅 DATA
    |--------------------------------------------------------------------------
    */

    const labels = salesPerDay.map((item) => item.date);

    const today = salesPerDay[salesPerDay.length - 1];

    const bestSeller = salesByUser.length
        ? salesByUser.reduce((max, item) =>
              item.total > max.total ? item : max,
          )
        : null;

    /*
    |--------------------------------------------------------------------------
    | 📈 LINE CHART
    |--------------------------------------------------------------------------
    */

    const revenueData = {
        labels,

        datasets: [
            {
                label: "Chiffre d’affaire",

                data: salesPerDay.map((item) => item.total),

                borderColor: "rgb(59,130,246)",

                backgroundColor: "rgba(59,130,246,0.1)",

                fill: true,

                tension: 0.4,

                pointRadius: 4,

                pointHoverRadius: 6,
            },

            {
                label: "Nombre ventes",

                data: salesPerDay.map((item) => item.count),

                borderColor: "rgb(16,185,129)",

                backgroundColor: "rgba(16,185,129,0.1)",

                fill: true,

                tension: 0.4,

                pointRadius: 4,

                pointHoverRadius: 6,
            },
        ],
    };

    /*
    |--------------------------------------------------------------------------
    | 👤 SELLERS CHART
    |--------------------------------------------------------------------------
    */

    const sellersData = {
        labels: salesByUser.map((item) => item.user?.name || "N/A"),

        datasets: [
            {
                label: "CA vendeur",

                data: salesByUser.map((item) => item.total),

                backgroundColor: "rgba(139,92,246,0.8)",

                borderRadius: 12,
            },
        ],
    };

    /*
    |--------------------------------------------------------------------------
    | 🔍 FILTER
    |--------------------------------------------------------------------------
    */

    function filter(period) {
        router.get(
            "/stats",

            {
                period,
            },

            {
                preserveState: true,
                replace: true,
            },
        );
    }

    const current = filters.period;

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
                        <h1
                            className="
                                text-3xl
                                font-bold
                                text-gray-800
                                dark:text-white
                            "
                        >
                            📊 Dashboard Statistiques
                        </h1>

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-1
                            "
                        >
                            Analyse financière et commerciale
                        </p>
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
                                        current === p.key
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
                </div>

                {/* KPI */}
                <div
                    className="
                        grid
                        grid-cols-1
                        md:grid-cols-2
                        xl:grid-cols-4
                        gap-5
                    "
                >
                    {/* CA */}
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
                            💰 Chiffre d’affaire
                        </p>

                        <h2
                            className="
                                text-3xl
                                font-bold
                                text-green-600
                                dark:text-green-400
                                mt-3
                            "
                        >
                            {totalRevenue} FCFA
                        </h2>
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
                            🛒 Nombre ventes
                        </p>

                        <h2
                            className="
                                text-3xl
                                font-bold
                                text-blue-600
                                dark:text-blue-400
                                mt-3
                            "
                        >
                            {totalSales}
                        </h2>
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
                            📈 Profit
                        </p>

                        <h2
                            className="
                                text-3xl
                                font-bold
                                text-purple-600
                                dark:text-purple-400
                                mt-3
                            "
                        >
                            {totalProfit} FCFA
                        </h2>
                    </div>

                    {/* AVG */}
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
                            📦 Panier moyen
                        </p>

                        <h2
                            className="
                                text-3xl
                                font-bold
                                text-orange-600
                                dark:text-orange-400
                                mt-3
                            "
                        >
                            {averageSale} FCFA
                        </h2>
                    </div>
                </div>

                {/* SECONDARY KPI */}
                <div
                    className="
                        grid
                        grid-cols-1
                        md:grid-cols-2
                        gap-5
                    "
                >
                    {/* TODAY */}
                    <div
                        className="
                            bg-gradient-to-r
                            from-blue-600
                            to-indigo-700
                            text-white
                            rounded-3xl
                            p-6
                            shadow-lg
                        "
                    >
                        <p className="opacity-80">📅 Aujourd’hui</p>

                        <h2
                            className="
                                text-4xl
                                font-bold
                                mt-3
                            "
                        >
                            {today?.total || 0} FCFA
                        </h2>
                    </div>

                    {/* BEST SELLER */}
                    <div
                        className="
                            bg-gradient-to-r
                            from-yellow-400
                            to-orange-500
                            text-white
                            rounded-3xl
                            p-6
                            shadow-lg
                        "
                    >
                        <p className="opacity-80">🏆 Top vendeur</p>

                        <h2
                            className="
                                text-3xl
                                font-bold
                                mt-3
                            "
                        >
                            {bestSeller?.user?.name || "-"}
                        </h2>

                        <p className="mt-2 opacity-90">
                            {bestSeller?.total || 0} FCFA
                        </p>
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
                    {/* LINE */}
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
                        <div className="mb-6">
                            <h2
                                className="
                                    text-xl
                                    font-bold
                                    text-gray-800
                                    dark:text-white
                                "
                            >
                                📈 Évolution des ventes
                            </h2>

                            <p
                                className="
                                    text-sm
                                    text-gray-500
                                    dark:text-gray-400
                                    mt-1
                                "
                            >
                                Performance journalière
                            </p>
                        </div>

                        <Line
                            data={revenueData}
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

                    {/* BAR */}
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
                        <div className="mb-6">
                            <h2
                                className="
                                    text-xl
                                    font-bold
                                    text-gray-800
                                    dark:text-white
                                "
                            >
                                👤 Performance vendeurs
                            </h2>

                            <p
                                className="
                                    text-sm
                                    text-gray-500
                                    dark:text-gray-400
                                    mt-1
                                "
                            >
                                Classement du chiffre d’affaire
                            </p>
                        </div>

                        <Bar
                            data={sellersData}
                            options={{
                                responsive: true,

                                plugins: {
                                    legend: {
                                        display: false,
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
                    {/* HEADER */}
                    <div
                        className="
                            p-6
                            border-b
                            border-gray-100
                            dark:border-gray-800
                        "
                    >
                        <h2
                            className="
                                text-xl
                                font-bold
                                text-gray-800
                                dark:text-white
                            "
                        >
                            📋 Détails vendeurs
                        </h2>
                    </div>

                    {/* TABLE */}
                    <div className="overflow-x-auto">
                        <table className="w-full">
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
                                    <th className="p-5">Vendeur</th>

                                    <th className="p-5">Ventes</th>

                                    <th className="p-5">Chiffre d’affaire</th>
                                </tr>
                            </thead>

                            <tbody>
                                {salesByUser.map((item) => (
                                    <tr
                                        key={item.user_id}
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
                                        <td className="p-5">
                                            <div
                                                className="
                                                        font-semibold
                                                        text-gray-800
                                                        dark:text-white
                                                    "
                                            >
                                                {item.user?.name}
                                            </div>
                                        </td>

                                        <td
                                            className="
                                                    p-5
                                                    text-gray-700
                                                    dark:text-gray-300
                                                "
                                        >
                                            {item.count}
                                        </td>

                                        <td
                                            className="
                                                    p-5
                                                    font-bold
                                                    text-green-600
                                                    dark:text-green-400
                                                "
                                        >
                                            {item.total} FCFA
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* EMPTY */}
                    {salesByUser.length === 0 && (
                        <div
                            className="
                                p-12
                                text-center
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            <div className="text-6xl mb-4">📉</div>

                            <h3 className="text-xl font-bold">Aucune donnée</h3>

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
