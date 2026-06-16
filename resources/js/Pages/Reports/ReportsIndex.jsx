import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { useState } from "react";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    BarElement,
    CategoryScale,
    LinearScale,
} from "chart.js";

import { Doughnut, Bar } from "react-chartjs-2";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend,
    BarElement,
    CategoryScale,
    LinearScale,
);

export default function ReportsIndex({
    salesTotal = 0,
    repairsTotal = 0,
    todaySales = 0,
    todayRepairs = 0,
    // salesCount,
    // repairsCount,
    // clientsCount,
    // clients,

    todayPhonesSold,
    todayAccessoriesSold,
    todayDemarchages,

    demarchageSummary,

    inventoryReport,

    arrivals,
    stockByModel,
    arrivalsReport,
    repairSummary = {},
    repairs = [],
}) {
    /*
    |--------------------------------------------------------------------------
    | TOTALS
    |--------------------------------------------------------------------------
    */

    const globalRevenue = Number(salesTotal) + Number(repairsTotal);

    const todayRevenue = Number(todaySales) + Number(todayRepairs);

    /*
    |--------------------------------------------------------------------------
    | CHARTS
    |--------------------------------------------------------------------------
    */

    const revenueData = {
        labels: ["Ventes", "Réparations"],

        datasets: [
            {
                data: [salesTotal, repairsTotal],

                backgroundColor: ["#3B82F6", "#10B981"],

                borderWidth: 0,
            },
        ],
    };

    const todayData = {
        labels: ["Ventes aujourd’hui", "Réparations aujourd’hui"],

        datasets: [
            {
                label: "Montant",

                data: [todaySales, todayRepairs],

                backgroundColor: ["#6366F1", "#F59E0B"],

                borderRadius: 12,
            },
        ],
    };

    const [tab, setTab] = useState("financial");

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
                            📊 Rapports financiers
                        </h1>

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-1
                            "
                        >
                            Vue globale des ventes et réparations
                        </p>
                    </div>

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
                        "
                    >
                        <p className="opacity-90">💰 Revenu global</p>

                        <h2
                            className="
                                text-3xl
                                font-bold
                                mt-2
                            "
                        >
                            {globalRevenue.toLocaleString()} FCFA
                        </h2>
                    </div>
                </div>

                <div className="flex flex-wrap gap-3 mt-6">
                    <button
                        onClick={() => setTab("financial")}
                        className={`
            px-4 py-2 rounded-2xl font-semibold
            ${
                tab === "financial"
                    ? "bg-blue-600 text-white"
                    : "bg-white dark:bg-gray-900"
            }
        `}
                    >
                        💰 Finance
                    </button>

                    <button
                        onClick={() => setTab("daily")}
                        className={`
            px-4 py-2 rounded-2xl font-semibold
            ${
                tab === "daily"
                    ? "bg-blue-600 text-white"
                    : "bg-white dark:bg-gray-900"
            }
        `}
                    >
                        📅 Journalier
                    </button>

                    <button
                        onClick={() => setTab("demarchage")}
                        className={`
            px-4 py-2 rounded-2xl font-semibold
            ${
                tab === "demarchage"
                    ? "bg-blue-600 text-white"
                    : "bg-white dark:bg-gray-900"
            }
        `}
                    >
                        🚶 Démarcheurs
                    </button>

                    <button
                        onClick={() => setTab("inventory")}
                        className={`
            px-4 py-2 rounded-2xl font-semibold
            ${
                tab === "inventory"
                    ? "bg-blue-600 text-white"
                    : "bg-white dark:bg-gray-900"
            }
        `}
                    >
                        📱 Inventaire
                    </button>

                    <button
                        onClick={() => setTab("repairs")}
                        className={`
            px-4 py-2 rounded-2xl font-semibold
            ${
                tab === "repairs"
                    ? "bg-blue-600 text-white"
                    : "bg-white dark:bg-gray-900"
            }
        `}
                    >
                        Réparations
                    </button>

                    <button
                        onClick={() => setTab("arrivals")}
                        className={`
            px-4 py-2 rounded-2xl font-semibold
            ${
                tab === "arrivals"
                    ? "bg-blue-600 text-white"
                    : "bg-white dark:bg-gray-900"
            }
        `}
                    >
                        📦 Arrivages
                    </button>
                </div>

                {tab === "financial" && (
                    <>
                        {" "}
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
                            {/* TOTAL SALES */}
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
                            hover:shadow-lg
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
                                    💰 Total ventes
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
                                    {Number(salesTotal).toLocaleString()}
                                </h2>

                                <p
                                    className="
                                text-sm
                                mt-2
                                text-gray-400
                            "
                                >
                                    FCFA
                                </p>
                            </div>

                            {/* REPAIRS */}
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
                            hover:shadow-lg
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
                                    🔧 Réparations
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
                                    {Number(repairsTotal).toLocaleString()}
                                </h2>

                                <p
                                    className="
                                text-sm
                                mt-2
                                text-gray-400
                            "
                                >
                                    FCFA
                                </p>
                            </div>

                            {/* TODAY SALES */}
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
                            hover:shadow-lg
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
                                    📅 Ventes aujourd’hui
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
                                    {Number(todaySales).toLocaleString()}
                                </h2>

                                <p
                                    className="
                                text-sm
                                mt-2
                                text-gray-400
                            "
                                >
                                    FCFA
                                </p>
                            </div>

                            {/* TODAY REPAIRS */}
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
                            hover:shadow-lg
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
                                    🛠 Réparations aujourd’hui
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
                                    {Number(todayRepairs).toLocaleString()}
                                </h2>

                                <p
                                    className="
                                text-sm
                                mt-2
                                text-gray-400
                            "
                                >
                                    FCFA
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
                            {/* DOUGHNUT */}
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
                                <div
                                    className="
                                flex
                                items-center
                                justify-between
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
                                            📊 Répartition revenus
                                        </h2>

                                        <p
                                            className="
                                        text-sm
                                        text-gray-500
                                        dark:text-gray-400
                                        mt-1
                                    "
                                        >
                                            Comparaison ventes / réparations
                                        </p>
                                    </div>
                                </div>

                                <div className="h-[320px] flex items-center justify-center">
                                    <Doughnut data={revenueData} />
                                </div>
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
                                <div
                                    className="
                                flex
                                items-center
                                justify-between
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
                                            📈 Activité du jour
                                        </h2>

                                        <p
                                            className="
                                        text-sm
                                        text-gray-500
                                        dark:text-gray-400
                                        mt-1
                                    "
                                        >
                                            Revenus générés aujourd’hui
                                        </p>
                                    </div>
                                </div>

                                <div className="h-[320px]">
                                    <Bar data={todayData} />
                                </div>
                            </div>
                        </div>
                        {/* SUMMARY */}
                        <div
                            className="
                        bg-gradient-to-r
                        from-gray-900
                        to-black
                        text-white
                        rounded-3xl
                        p-8
                        shadow-xl
                    "
                        >
                            <div
                                className="
                            flex
                            flex-col
                            md:flex-row
                            justify-between
                            md:items-center
                            gap-6
                        "
                            >
                                <div>
                                    <p className="opacity-80">
                                        📌 Résumé financier
                                    </p>

                                    <h2
                                        className="
                                    text-3xl
                                    font-bold
                                    mt-3
                                "
                                    >
                                        {todayRevenue.toLocaleString()} FCFA
                                    </h2>

                                    <p className="opacity-70 mt-2">
                                        Revenu généré aujourd’hui
                                    </p>
                                </div>

                                <div
                                    className="
                                flex
                                gap-4
                                flex-wrap
                            "
                                >
                                    <div
                                        className="
                                    bg-white/10
                                    px-5
                                    py-4
                                    rounded-2xl
                                "
                                    >
                                        <p className="text-sm opacity-80">
                                            💰 Ventes
                                        </p>

                                        <h3
                                            className="
                                        text-2xl
                                        font-bold
                                        mt-1
                                    "
                                        >
                                            {salesTotal}
                                        </h3>
                                    </div>

                                    <div
                                        className="
                                    bg-white/10
                                    px-5
                                    py-4
                                    rounded-2xl
                                "
                                    >
                                        <p className="text-sm opacity-80">
                                            🔧 Réparations
                                        </p>

                                        <h3
                                            className="
                                        text-2xl
                                        font-bold
                                        mt-1
                                    "
                                        >
                                            {repairsTotal}
                                        </h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                )}

                {tab === "daily" && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
                        <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl">
                            <p className="text-gray-500">
                                📱 Téléphones vendus
                            </p>

                            <h2 className="text-3xl font-bold">
                                {todayPhonesSold}
                            </h2>
                        </div>

                        <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl">
                            <p className="text-gray-500">
                                📦 Accessoires vendus
                            </p>

                            <h2 className="text-3xl font-bold">
                                {todayAccessoriesSold}
                            </h2>
                        </div>

                        <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl">
                            <p className="text-gray-500">
                                🚶 Sorties démarcheurs
                            </p>

                            <h2 className="text-3xl font-bold">
                                {todayDemarchages}
                            </h2>
                        </div>

                        <a
                            href={route("reports.daily.export")}
                            className="
        bg-green-600
        hover:bg-green-700
        text-white
        px-5
        py-3
        rounded-2xl
        font-semibold
    "
                        >
                            📥 Export CSV
                        </a>
                    </div>
                )}

                {tab === "demarchage" && (
                    <div className="mt-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold">
                                🚶 Rapport Démarcheurs
                            </h2>

                            <a
                                href={route("reports.demarchage.export")}
                                className="
                    bg-green-600
                    hover:bg-green-700
                    text-white
                    px-5
                    py-3
                    rounded-2xl
                    font-semibold
                "
                            >
                                📥 Export Démarcheurs
                            </a>
                        </div>

                        <div className="space-y-5">
                            {demarchageSummary.map((d, index) => (
                                <div
                                    key={index}
                                    className="
                        bg-white
                        dark:bg-gray-900
                        rounded-3xl
                        p-6
                        shadow-sm
                    "
                                >
                                    <div className="flex justify-between mb-4">
                                        <div>
                                            <h2 className="text-2xl font-bold">
                                                {d.name}
                                            </h2>

                                            <p className="text-gray-500">
                                                📞 {d.phone_number}
                                            </p>

                                            <p className="text-gray-500">
                                                {d.phones_count} téléphone(s)
                                            </p>
                                        </div>

                                        <div className="text-right">
                                            <p>
                                                Attendu :{" "}
                                                {Number(
                                                    d.expected,
                                                ).toLocaleString()}{" "}
                                                FCFA
                                            </p>

                                            <p>
                                                Reçu :{" "}
                                                {Number(
                                                    d.received,
                                                ).toLocaleString()}{" "}
                                                FCFA
                                            </p>

                                            <p className="font-bold text-red-500">
                                                Reste :{" "}
                                                {Number(
                                                    d.remaining,
                                                ).toLocaleString()}{" "}
                                                FCFA
                                            </p>
                                        </div>
                                    </div>

                                    <div className="overflow-x-auto">
                                        <table className="w-full">
                                            <thead>
                                                <tr className="border-b">
                                                    <th className="p-2 text-left">
                                                        Modèle
                                                    </th>

                                                    <th className="p-2 text-left">
                                                        IMEI
                                                    </th>

                                                    <th className="p-2 text-left">
                                                        Statut
                                                    </th>

                                                    <th className="p-2 text-left">
                                                        Attendu
                                                    </th>

                                                    <th className="p-2 text-left">
                                                        Reçu
                                                    </th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {d.phones.map((phone, i) => (
                                                    <tr
                                                        key={i}
                                                        className="border-b"
                                                    >
                                                        <td className="p-2">
                                                            {phone.brand}{" "}
                                                            {phone.model}
                                                        </td>

                                                        <td className="p-2">
                                                            {phone.imei}
                                                        </td>

                                                        <td className="p-2">
                                                            {phone.status}
                                                        </td>

                                                        <td className="p-2">
                                                            {Number(
                                                                phone.expected,
                                                            ).toLocaleString()}{" "}
                                                            FCFA
                                                        </td>

                                                        <td className="p-2">
                                                            {Number(
                                                                phone.received,
                                                            ).toLocaleString()}{" "}
                                                            FCFA
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            ))}

                            {demarchageSummary.length === 0 && (
                                <div
                                    className="
                        bg-white
                        dark:bg-gray-900
                        rounded-3xl
                        p-10
                        text-center
                        text-gray-500
                    "
                                >
                                    Aucun démarcheur trouvé.
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {tab === "inventory" && (
                    <div
                        className="
        bg-white
        dark:bg-gray-900
        rounded-3xl
        p-6
        mt-6
        overflow-x-auto
    "
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-bold">
                                📱 Inventaire Téléphones
                            </h2>

                            <a
                                href={route("reports.inventory.export")}
                                className="
            bg-green-600
            hover:bg-green-700
            text-white
            px-5
            py-3
            rounded-2xl
            font-semibold
        "
                            >
                                📥 Export Inventaire
                            </a>
                        </div>

                        <table className="w-full">
                            <thead>
                                <tr className="border-b">
                                    <th className="p-3 text-left">Marque</th>

                                    <th className="p-3 text-left">Modèle</th>

                                    <th className="p-3 text-left">Capacité</th>

                                    <th className="p-3 text-center">Stock</th>

                                    <th className="p-3 text-center">Vendus</th>

                                    <th className="p-3 text-center">
                                        Réservés
                                    </th>

                                    <th className="p-3 text-center">
                                        Réparation
                                    </th>

                                    <th className="p-3 text-center">Total</th>
                                </tr>
                            </thead>

                            <tbody>
                                {stockByModel.map((item, index) => (
                                    <tr key={index} className="border-b">
                                        <td className="p-3">{item.brand}</td>

                                        <td className="p-3">{item.model}</td>

                                        <td className="p-3">
                                            {item.storage} Go
                                        </td>

                                        <td className="p-3 text-center font-bold text-green-600">
                                            {item.stock}
                                        </td>

                                        <td className="p-3 text-center text-blue-600">
                                            {item.sold}
                                        </td>

                                        <td className="p-3 text-center text-yellow-600">
                                            {item.reserved}
                                        </td>

                                        <td className="p-3 text-center text-red-600">
                                            {item.repair}
                                        </td>

                                        <td className="p-3 text-center font-bold">
                                            {item.total}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {tab === "arrivals" && (
                    <div
                        className="
        bg-white
        dark:bg-gray-900
        rounded-3xl
        p-6
        mt-6
        overflow-x-auto
    "
                    >
                        <div className="flex justify-between mb-6">
                            <h2 className="text-2xl font-bold">
                                📦 Rapport Arrivages
                            </h2>

                            <a
                                href={route("reports.arrival.export")}
                                className="
        bg-green-600
        text-white
        px-5
        py-3
        rounded-2xl
    "
                            >
                                📥 Export Arrivages
                            </a>
                        </div>

                        <table className="w-full">
                            <thead>
                                <tr className="border-b">
                                    <th className="p-3">Référence</th>

                                    <th className="p-3">Date</th>

                                    <th className="p-3">Téléphones</th>

                                    <th className="p-3">Vendus</th>

                                    <th className="p-3">Stock</th>

                                    <th className="p-3">Démarchage</th>

                                    <th className="p-3">Valeur Achat</th>

                                    <th className="p-3">Valeur Vente</th>
                                </tr>
                            </thead>

                            <tbody>
                                {arrivalsReport.map((a, index) => (
                                    <tr key={index} className="border-b">
                                        <td className="p-3">{a.reference}</td>

                                        <td className="p-3">{a.date}</td>

                                        <td className="p-3">
                                            {a.total_phones}
                                        </td>

                                        <td className="p-3 text-blue-600">
                                            {a.sold}
                                        </td>

                                        <td className="p-3 text-green-600">
                                            {a.stock}
                                        </td>

                                        <td className="p-3 text-orange-600">
                                            {a.demarchage}
                                        </td>

                                        <td className="p-3">
                                            {Number(
                                                a.purchase_value,
                                            ).toLocaleString()}
                                            FCFA
                                        </td>

                                        <td className="p-3 font-bold">
                                            {Number(
                                                a.sale_value,
                                            ).toLocaleString()}
                                            FCFA
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                {tab === "repairs" && (
                    <div className="space-y-6">
                        <div className="flex justify-between mb-6">
                            <h2 className="text-2xl font-bold">
                                Rapport réparation
                            </h2>

                            <a
                                href={route("reports.repairs.export")}
                                className="
        bg-green-600
        text-white
        px-5
        py-3
        rounded-2xl
    "
                            >
                                Export CSV
                            </a>
                        </div>
                        <div
                            className="
            grid
            grid-cols-1
            md:grid-cols-3
            xl:grid-cols-5
            gap-4
        "
                        >
                            <div className="bg-white dark:bg-gray-900 rounded-3xl p-6">
                                <p>Total</p>
                                <h2 className="text-3xl font-bold">
                                    {repairSummary.total}
                                </h2>
                            </div>

                            <div className="bg-white dark:bg-gray-900 rounded-3xl p-6">
                                <p>En attente</p>
                                <h2 className="text-3xl font-bold text-yellow-600">
                                    {repairSummary.pending}
                                </h2>
                            </div>

                            <div className="bg-white dark:bg-gray-900 rounded-3xl p-6">
                                <p>En réparation</p>
                                <h2 className="text-3xl font-bold text-blue-600">
                                    {repairSummary.in_progress}
                                </h2>
                            </div>

                            <div className="bg-white dark:bg-gray-900 rounded-3xl p-6">
                                <p>Terminées</p>
                                <h2 className="text-3xl font-bold text-green-600">
                                    {repairSummary.done}
                                </h2>
                            </div>

                            <div className="bg-white dark:bg-gray-900 rounded-3xl p-6">
                                <p>CA SAV</p>
                                <h2 className="text-3xl font-bold text-purple-600">
                                    {Number(
                                        repairSummary.amount || 0,
                                    ).toLocaleString()}
                                    FCFA
                                </h2>
                            </div>
                        </div>
                        <div
                            className="
    grid
    grid-cols-1
    md:grid-cols-3
    gap-4
"
                        >
                            <div
                                className="
        bg-red-50
        rounded-3xl
        p-6
    "
                            >
                                <p>Défectueux arrivée</p>

                                <h2 className="text-3xl font-bold">
                                    {repairSummary.stock_defect}
                                </h2>
                            </div>

                            <div
                                className="
        bg-orange-50
        rounded-3xl
        p-6
    "
                            >
                                <p>SAV clients</p>

                                <h2 className="text-3xl font-bold">
                                    {repairSummary.stock_repair}
                                </h2>
                            </div>

                            <div
                                className="
        bg-blue-50
        rounded-3xl
        p-6
    "
                            >
                                <p>Clients externes</p>

                                <h2 className="text-3xl font-bold">
                                    {repairSummary.customer_repair}
                                </h2>
                            </div>
                        </div>
                        <div
                            className="
    bg-white
    dark:bg-gray-900
    rounded-3xl
    overflow-hidden
"
                        >
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b">
                                        <th className="p-3 text-left">Date</th>

                                        <th className="p-3 text-left">Type</th>

                                        <th className="p-3 text-left">
                                            Appareil
                                        </th>

                                        <th className="p-3 text-left">IMEI</th>

                                        <th className="p-3 text-left">Prix</th>

                                        <th className="p-3 text-left">
                                            Statut
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {repairs.map((r) => (
                                        <tr key={r.id} className="border-b">
                                            <td className="p-3">
                                                {new Date(
                                                    r.created_at,
                                                ).toLocaleDateString()}
                                            </td>

                                            <td className="p-3">{r.type}</td>

                                            <td className="p-3">{r.device}</td>

                                            <td className="p-3">
                                                {r.phone?.imei || "-"}
                                            </td>

                                            <td className="p-3">
                                                {Number(
                                                    r.price,
                                                ).toLocaleString()}
                                                FCFA
                                            </td>

                                            <td className="p-3">{r.status}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
