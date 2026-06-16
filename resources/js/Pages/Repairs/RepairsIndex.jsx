import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { router } from "@inertiajs/react";
import { useState } from "react";
import { Wrench, Package, Clock3, CheckCircle, Plus } from "lucide-react";

export default function RepairsIndex({ repairs = [] }) {
    const [search, setSearch] = useState("");

    function searchRepairs(data) {
        return data.filter((r) => {
            const text = `
            ${r.client_name ?? ""}
            ${r.device ?? ""}
            ${r.problem ?? ""}
            ${r.phone?.imei ?? ""}
        `.toLowerCase();

            return text.includes(search.toLowerCase());
        });
    }

    /*
    |--------------------------------------------------------------------------
    | STATES
    |--------------------------------------------------------------------------
    */

    const [selectedRepair, setSelectedRepair] = useState(null);

    const [status, setStatus] = useState("");

    /*
    |--------------------------------------------------------------------------
    | OPEN MODAL
    |--------------------------------------------------------------------------
    */

    function openModal(repair) {
        setSelectedRepair(repair);
        setStatus(repair.status);
    }

    /*
    |--------------------------------------------------------------------------
    | CLOSE MODAL
    |--------------------------------------------------------------------------
    */

    function closeModal() {
        setSelectedRepair(null);
    }

    /*
    |--------------------------------------------------------------------------
    | UPDATE STATUS
    |--------------------------------------------------------------------------
    */

    function updateStatus() {
        if (!status) {
            alert("Choisir un statut");

            return;
        }

        router.put(
            `/repairs/${selectedRepair.id}`,

            {
                status,
            },

            {
                onSuccess: () => {
                    closeModal();
                },
            },
        );
    }

    /*
    |--------------------------------------------------------------------------
    | STATUS BADGE
    |--------------------------------------------------------------------------
    */

    function statusBadge(status) {
        const styles = {
            pending: `
                bg-yellow-100
                text-yellow-700
                dark:bg-yellow-900/30
                dark:text-yellow-400
            `,

            in_progress: `
                bg-blue-100
                text-blue-700
                dark:bg-blue-900/30
                dark:text-blue-400
            `,

            done: `
                bg-green-100
                text-green-700
                dark:bg-green-900/30
                dark:text-green-400
            `,

            delivered: `
                bg-gray-200
                text-gray-700
                dark:bg-gray-800
                dark:text-gray-300
            `,
        };

        const labels = {
            pending: "⏳ En attente",

            in_progress: "🔧 En réparation",

            done: "✅ Terminée",

            delivered: "📦 Livrée",
        };

        return (
            <span
                className={`
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-semibold
                    ${styles[status]}
                `}
            >
                {labels[status]}
            </span>
        );
    }

    /*
    |--------------------------------------------------------------------------
    | STATS
    |--------------------------------------------------------------------------
    */

    const pendingCount = repairs.filter((r) => r.status === "pending").length;

    const progressCount = repairs.filter(
        (r) => r.status === "in_progress",
    ).length;

    const doneCount = repairs.filter((r) => r.status === "done").length;

    const stockRepairs = repairs.filter((r) => r.phone_id);

    const customerRepairs = repairs.filter((r) => !r.phone_id);
    const [filter, setFilter] = useState("all");

    function applyFilter(data) {
        if (filter === "all") return data;

        return data.filter((r) => r.status === filter);
    }

    const filteredStock = searchRepairs(applyFilter(stockRepairs));

    const filteredCustomer = searchRepairs(applyFilter(customerRepairs));

    function typeBadge(type) {
        const config = {
            stock_defect: {
                label: "Défectueux arrivée",
                class: "bg-red-100 text-red-600",
            },

            stock_repair: {
                label: "Réparation stock",
                class: "bg-orange-100 text-orange-600",
            },

            customer_repair: {
                label: "Client",
                class: "bg-blue-100 text-blue-600",
            },
        };

        return (
            <span
                className={`
                px-3
                py-1
                rounded-full
                text-xs
                font-semibold
                ${config[type]?.class}
            `}
            >
                {config[type]?.label}
            </span>
        );
    }

    const stockCount = repairs.filter((r) => r.phone_id).length;

    const customerCount = repairs.filter((r) => !r.phone_id).length;

    function RepairCard(r) {
        return (
            <div
                key={r.id}
                className="
                bg-white
                dark:bg-gray-900
                border
                border-gray-200
                dark:border-gray-800
                rounded-3xl
                p-6
                shadow-sm
                hover:shadow-md
                transition-all
            "
            >
                <div
                    className="
                    flex
                    flex-col
                    lg:flex-row
                    justify-between
                    gap-6
                "
                >
                    <div className="flex-1">
                        <div
                            className="
                            flex
                            flex-wrap
                            items-center
                            gap-3
                            mb-4
                        "
                        >
                            <h2
                                className="
                                text-xl
                                font-bold
                            "
                            >
                                {r.phone
                                    ? `${r.phone.variant.product.brand} ${r.phone.variant.model}`
                                    : r.client_name}
                            </h2>

                            {typeBadge(r.type)}

                            {statusBadge(r.status)}
                        </div>

                        <div className="space-y-2">
                            <div>
                                <p className="text-sm text-gray-500">
                                    Appareil
                                </p>

                                <p className="font-medium">{r.device}</p>
                            </div>

                            {r.phone && (
                                <div>
                                    <p className="text-sm text-gray-500">
                                        IMEI
                                    </p>

                                    <p>{r.phone.imei}</p>
                                </div>
                            )}

                            <div>
                                <p className="text-sm text-gray-500">
                                    Problème
                                </p>

                                <p>{r.problem}</p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">Prix</p>

                                <p>
                                    {Number(r.price || 0).toLocaleString()} FCFA
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center">
                        {r.status === "delivered" ? (
                            <span
                                className="
            text-green-600
            font-semibold
        "
                            >
                                ✓ Clôturée
                            </span>
                        ) : (
                            <button
                                onClick={() => openModal(r)}
                                className="
            bg-blue-600
            hover:bg-blue-700
            text-white
            px-5
            py-3
            rounded-2xl
        "
                            >
                                Modifier
                            </button>
                        )}
                    </div>
                </div>
            </div>
        );
    }

    const nextStatuses = {
        pending: [
            {
                value: "in_progress",
                label: "🔧 En réparation",
            },
        ],

        in_progress: [
            {
                value: "done",
                label: "✅ Terminée",
            },
        ],

        done: [
            {
                value: "delivered",
                label: "📦 Livrée",
            },
        ],

        delivered: [],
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
                            <Wrench size={20} />
                            Réparations
                        </h1>

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-1
                            "
                        >
                            Gestion du SAV et des réparations
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={() => router.visit("/repairs/create")}
                            className="
        bg-green-600
        hover:bg-green-700
        text-white
        px-6
        py-4
        rounded-3xl
        shadow-lg
        flex
        items-center
        gap-2
    "
                        >
                            <Plus size={20} />
                            Nouvelle réparation
                        </button>

                        <button
                            onClick={() => router.visit("/phones")}
                            className="
        bg-orange-600
        hover:bg-orange-700
        text-white
        px-6
        py-4
        rounded-3xl
        shadow-lg
        flex
        items-center
        gap-2
    "
                        >
                            <Wrench size={20} />
                            Réparer un téléphone du stock
                        </button>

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
                            <Package size={20} />
                            <p className="opacity-90">Total réparations</p>

                            <h2
                                className="
                text-3xl
                font-bold
                mt-2
            "
                            >
                                {repairs.length}
                            </h2>
                        </div>
                    </div>
                </div>

                {/* KPI */}
                <div
                    className="
                        grid
                        grid-cols-1
                        md:grid-cols-5
                        gap-5
                    "
                >
                    {/* PENDING */}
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
                            ⏳ En attente
                        </p>

                        <h2
                            className="
                                text-3xl
                                font-bold
                                text-yellow-600
                                dark:text-yellow-400
                                mt-3
                            "
                        >
                            {pendingCount}
                        </h2>
                    </div>

                    {/* IN PROGRESS */}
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
                            🔧 En réparation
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
                            {progressCount}
                        </h2>
                    </div>

                    {/* DONE */}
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
                            ✅ Terminées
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
                            {doneCount}
                        </h2>
                    </div>

                    <div
                        className="
        bg-white
        dark:bg-gray-900
        border
        rounded-3xl
        p-6
    "
                    >
                        <p className="text-sm text-gray-500">
                            Téléphones du stock
                        </p>

                        <h2 className="text-3xl font-bold text-orange-600 mt-3">
                            {stockCount}
                        </h2>
                    </div>

                    <div
                        className="
        bg-white
        dark:bg-gray-900
        border
        rounded-3xl
        p-6
    "
                    >
                        <p className="text-sm text-gray-500">
                            Réparations clients
                        </p>

                        <h2 className="text-3xl font-bold text-blue-600 mt-3">
                            {customerCount}
                        </h2>
                    </div>
                </div>

                {/* LIST */}
                <div
                    className="
        bg-white
        dark:bg-gray-900
        border
        border-gray-200
        dark:border-gray-800
        rounded-3xl
        p-3
        flex
        flex-wrap
        gap-2
    "
                >
                    {[
                        {
                            key: "all",
                            label: "Toutes",
                        },
                        {
                            key: "pending",
                            label: "En attente",
                        },
                        {
                            key: "in_progress",
                            label: "En réparation",
                        },
                        {
                            key: "done",
                            label: "Terminées",
                        },
                        {
                            key: "delivered",
                            label: "Livrées",
                        },
                    ].map((item) => (
                        <button
                            key={item.key}
                            onClick={() => setFilter(item.key)}
                            className={`
                px-4
                py-2
                rounded-2xl
                transition-all

                ${
                    filter === item.key
                        ? `
                        bg-blue-600
                        text-white
                        shadow
                    `
                        : `
                        bg-gray-100
                        dark:bg-gray-800
                    `
                }
            `}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                <input
                    placeholder="
        Rechercher un IMEI,
        client ou appareil...
    "
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="
        w-full
        border
        border-gray-300
        dark:border-gray-700
        bg-white
        dark:bg-gray-900
        rounded-3xl
        p-4
        outline-none
        focus:ring-2
        focus:ring-blue-500
    "
                />

                {/* STOCK */}

                <div className="space-y-4">
                    <h2
                        className="
            text-2xl
            font-bold
            text-orange-600
        "
                    >
                        Téléphones du stock
                    </h2>

                    {stockRepairs.length > 0 ? (
                        filteredStock.map((r) => RepairCard(r))
                    ) : (
                        <div
                            className="
                bg-white
                dark:bg-gray-900
                rounded-3xl
                p-6
                text-gray-500
            "
                        >
                            Aucune réparation interne
                        </div>
                    )}
                </div>

                {/* CLIENTS */}

                <div className="space-y-4 mt-10">
                    <h2
                        className="
            text-2xl
            font-bold
            text-blue-600
        "
                    >
                        Réparations clients
                    </h2>

                    {customerRepairs.length > 0 ? (
                        filteredCustomer.map((r) => RepairCard(r))
                    ) : (
                        <div
                            className="
                bg-white
                dark:bg-gray-900
                rounded-3xl
                p-6
                text-gray-500
            "
                        >
                            Aucune réparation client
                        </div>
                    )}
                </div>

                {/* EMPTY */}
                {repairs.length === 0 && (
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-12
                            text-center
                            shadow-sm
                        "
                    >
                        <div className="text-6xl mb-4">🔧</div>

                        <h3
                            className="
                                text-xl
                                font-bold
                                text-gray-800
                                dark:text-white
                            "
                        >
                            Aucune réparation
                        </h3>

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-2
                            "
                        >
                            Les réparations apparaîtront ici.
                        </p>
                    </div>
                )}

                {/* MODAL */}
                {selectedRepair && (
                    <div
                        className="
                            fixed
                            inset-0
                            bg-black/50
                            backdrop-blur-sm
                            flex
                            items-center
                            justify-center
                            z-50
                            p-4
                        "
                    >
                        <div
                            className="
                                bg-white
                                dark:bg-gray-900
                                border
                                border-gray-200
                                dark:border-gray-800
                                rounded-3xl
                                shadow-2xl
                                w-full
                                max-w-md
                                p-6
                            "
                        >
                            {/* HEADER */}
                            <div className="mb-6">
                                <h2
                                    className="
                                        text-2xl
                                        font-bold
                                        text-gray-800
                                        dark:text-white
                                    "
                                >
                                    🔄 Changer statut
                                </h2>

                                <p
                                    className="
                                        text-gray-500
                                        dark:text-gray-400
                                        mt-1
                                    "
                                >
                                    {selectedRepair.phone
                                        ? `${selectedRepair.phone.variant.product.brand}
       ${selectedRepair.phone.variant.model}`
                                        : selectedRepair.client_name}
                                </p>
                            </div>

                            {/* SELECT */}
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                disabled={selectedRepair.status === "delivered"}
                                className="
        w-full
        border
        border-gray-300
        dark:border-gray-700
        bg-white
        dark:bg-gray-800
        dark:text-white
        rounded-2xl
        p-3
    "
                            >
                                <option value={selectedRepair.status}>
                                    Statut actuel : {selectedRepair.status}
                                </option>

                                {nextStatuses[selectedRepair.status]?.map(
                                    (item) => (
                                        <option
                                            key={item.value}
                                            value={item.value}
                                        >
                                            {item.label}
                                        </option>
                                    ),
                                )}
                            </select>

                            {/* ACTIONS */}
                            <div
                                className="
                                    flex
                                    justify-end
                                    gap-3
                                    mt-6
                                "
                            >
                                <button
                                    onClick={closeModal}
                                    className="
                                        px-5
                                        py-3
                                        rounded-2xl
                                        bg-gray-200
                                        dark:bg-gray-700
                                        dark:text-white
                                        hover:bg-gray-300
                                        dark:hover:bg-gray-600
                                        transition-all
                                    "
                                >
                                    Annuler
                                </button>

                                {/* {selectedRepair.phone_id &&
                                    status !== "done" && (
                                        <button
                                            onClick={() => setStatus("done")}
                                            className="
                bg-green-600
                text-white
                px-5
                py-3
                rounded-2xl
            "
                                        >
                                            Marquer terminée
                                        </button>
                                    )} */}

                                <button
                                    onClick={updateStatus}
                                    className="
                                        px-5
                                        py-3
                                        rounded-2xl
                                        bg-blue-600
                                        hover:bg-blue-700
                                        text-white
                                        shadow-sm
                                        hover:shadow-lg
                                        transition-all
                                        duration-300
                                    "
                                >
                                    ✅ Valider
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
