import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router, usePage } from "@inertiajs/react";
import StatCard from "@/Components/StatCard";

import {
    DollarSign,
    Wrench,
    Package,
    Store,
    ShieldCheck,
    ShoppingCart,
    Smartphone,
    Truck,
} from "lucide-react";
import { Clock3, Users, CheckCircle } from "lucide-react";

export default function Dashboard({ shops = [], activeShop, stats, roles }) {
    const { auth } = usePage().props;
    const permissions = usePage().props.auth.permissions || [];
    const can = (permission) => permissions.includes(permission);
    const user = auth.user;

    // ROLES
    const isAdmin = roles.includes("admin");

    function switchShop(id) {
        router.post(
            "/switch-shop",
            { shop_id: id },
            { onSuccess: () => router.reload() },
        );
    }

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div
                className="
                overflow-y-auto
            "
            >
                {/* 🎯 HEADER */}
                <div className="p-6 space-y-6">
                    {/* TOP HEADER */}
                    <div
                        className="
        bg-gradient-to-r
        from-blue-600
        to-indigo-700
        rounded-3xl
        p-8
        text-white
        shadow-lg
    "
                    >
                        <div className="flex flex-col lg:flex-row justify-between gap-6">
                            <div>
                                <h1 className="text-4xl font-bold">
                                    Bonjour {user.name} 👋
                                </h1>

                                <div className="flex items-center gap-2 mt-3">
                                    <ShieldCheck size={18} />
                                    <span>{roles.join(", ")}</span>
                                </div>

                                <div className="flex items-center gap-2 mt-2">
                                    <Store size={18} />
                                    <span>
                                        Boutique active :{" "}
                                        {activeShop?.name || "Aucune"}
                                    </span>
                                </div>
                            </div>

                            {isAdmin && (
                                <div>
                                    <select
                                        value={activeShop?.id || ""}
                                        onChange={(e) =>
                                            switchShop(e.target.value)
                                        }
                                        className="
                        bg-white/20
                        backdrop-blur
                        border
                        border-white/20
                        rounded-2xl
                        px-4
                        py-3
                        text-white
                        min-w-[250px]
                    "
                                    >
                                        <option value="" className="text-black">
                                            Sélectionner une boutique
                                        </option>

                                        {shops.map((shop) => (
                                            <option
                                                key={shop.id}
                                                value={shop.id}
                                                className="text-black"
                                            >
                                                {shop.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* 🏪 ACTIVE SHOP */}
                    {/* <div
                        className="
                        bg-white
                        dark:bg-gray-900
                        border
                        border-gray-200
                        dark:border-gray-800
                        p-6
                        rounded-2xl
                        shadow-sm
                        transition
                    "
                    >
                        <p
                            className="
                            text-sm
                            text-gray-500
                            dark:text-gray-400
                            transition
                        "
                        >
                            Boutique active
                        </p>

                        <p
                            className="
                            text-2xl
                            font-bold
                            text-blue-600
                            dark:text-blue-400
                            mt-2
                            transition
                        "
                        >
                            {activeShop?.name || "Aucune"}
                        </p>
                    </div> */}

                    {/* 📊 STATS */}

                    <div
                        className="
    bg-gradient-to-r
    from-green-600
    to-emerald-700
    rounded-3xl
    p-8
    text-white
"
                    >
                        <h2 className="text-2xl font-bold">
                            Performance du jour
                        </h2>

                        <div className="grid md:grid-cols-5 gap-6 mt-6">
                            <div>
                                <p className="opacity-80">Chiffre d'affaires</p>

                                <h3 className="text-3xl font-bold">
                                    {Number(stats.salesToday).toLocaleString()}{" "}
                                    FCFA
                                </h3>
                            </div>

                            <div>
                                <p className="opacity-80">Ventes</p>

                                <h3 className="text-3xl font-bold">
                                    {stats.salesTodayCount}
                                </h3>
                            </div>

                            <div>
                                <p className="opacity-80">Ticket moyen</p>

                                <h3 className="text-3xl font-bold">
                                    {Number(stats.averageSale).toLocaleString()}
                                </h3>
                            </div>

                            <div>
                                <p className="opacity-80">Réparations</p>

                                <h3 className="text-3xl font-bold">
                                    {stats.repairsPending}
                                </h3>
                            </div>

                            <div>
                                <p className="opacity-80">Stock faible</p>

                                <h3 className="text-3xl font-bold">
                                    {stats.lowStock}
                                </h3>
                            </div>
                        </div>
                    </div>

                    {/* <div
                        className="
        grid
        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-3
        gap-6
    "
                    >
                        <StatCard
                            title="Ventes aujourd'hui"
                            value={stats.salesToday}
                            icon={DollarSign}
                            color="green"
                        />

                        <StatCard
                            title="Réparations"
                            value={stats.repairsToday}
                            icon={Wrench}
                            color="yellow"
                        />

                        <StatCard
                            title="Stock faible"
                            value={stats.lowStock}
                            icon={Package}
                            color="red"
                        />
                    </div> */}

                    <div>
                        <h2 className="text-xl font-bold mb-4">Téléphones</h2>

                        <div className="grid md:grid-cols-4 gap-6">
                            <StatCard
                                title="Téléphones disponibles"
                                value={stats.phonesInStock}
                                icon={Smartphone}
                                color="green"
                            />

                            <StatCard
                                title="Téléphones réservés"
                                value={stats.phonesReserved}
                                icon={Clock3}
                                color="yellow"
                            />

                            <StatCard
                                title="Téléphones en réparation"
                                value={stats.phonesRepair}
                                icon={Wrench}
                                color="red"
                            />

                            <StatCard
                                title="Ventes à valider"
                                value={stats.salesPending}
                                icon={Clock3}
                                color="yellow"
                            />
                        </div>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold mb-4">SAV</h2>
                        <div className="grid md:grid-cols-4 gap-6">
                            <StatCard
                                title="En attente"
                                value={stats.repairsPending}
                                icon={Clock3}
                                color="yellow"
                            />

                            <StatCard
                                title="En cours"
                                value={stats.repairsProgress}
                                icon={Wrench}
                                color="blue"
                            />

                            <StatCard
                                title="Terminées"
                                value={stats.repairsDone}
                                icon={CheckCircle}
                                color="green"
                            />

                            <StatCard
                                title="À récupérer"
                                value={stats.repairsReady}
                                icon={Package}
                                color="orange"
                            />
                        </div>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold mb-4">démarchage</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            <StatCard
                                title="Chez démarcheurs"
                                value={stats.phonesOut}
                                icon={Users}
                                color="orange"
                            />

                            <StatCard
                                title="Retournés"
                                value={stats.phonesReturned}
                                icon={Package}
                                color="blue"
                            />

                            <StatCard
                                title="Vendus"
                                value={stats.phonesSoldByDemarchage}
                                icon={DollarSign}
                                color="green"
                            />
                        </div>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold mb-4">Entreprise</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            <StatCard
                                title="Produits"
                                value={stats.productsCount}
                                icon={Package}
                                color="green"
                            />

                            <StatCard
                                title="Employés"
                                value={stats.employeesCount}
                                icon={Users}
                                color="blue"
                            />
                        </div>
                    </div>

                    <div>
                        <h2 className="text-xl font-bold mb-4">
                            Actions rapides
                        </h2>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {can("create_sale") && (
                                <button
                                    onClick={() => router.visit("/pos")}
                                    className="
                bg-white
                dark:bg-gray-900
                rounded-3xl
                p-6
                shadow-sm
                hover:shadow-xl
                transition
            "
                                >
                                    <ShoppingCart className="mx-auto mb-3" />
                                    Vente
                                </button>
                            )}
                            {can("create_Phone") && (
                                <button
                                    onClick={() =>
                                        router.visit("/phones/create")
                                    }
                                    className="
                bg-white
                dark:bg-gray-900
                rounded-3xl
                p-6
                shadow-sm
                hover:shadow-xl
                transition
            "
                                >
                                    <Smartphone className="mx-auto mb-3" />
                                    Téléphone
                                </button>
                            )}
                            {can("arrivals.create") && (
                                <button
                                    onClick={() =>
                                        router.visit("/arrivals/create")
                                    }
                                    className="
                bg-white
                dark:bg-gray-900
                rounded-3xl
                p-6
                shadow-sm
                hover:shadow-xl
                transition
            "
                                >
                                    <Truck className="mx-auto mb-3" />
                                    Arrivage
                                </button>
                            )}
                            {can("repairs.create") && (
                                <button
                                    onClick={() =>
                                        router.visit("/repairs/create")
                                    }
                                    className="
                bg-white
                dark:bg-gray-900
                rounded-3xl
                p-6
                shadow-sm
                hover:shadow-xl
                transition
            "
                                >
                                    <Wrench className="mx-auto mb-3" />
                                    Réparation
                                </button>
                            )}
                        </div>
                    </div>
                    <div
                        className="
        bg-white
        dark:bg-gray-900
        rounded-3xl
        border
        border-gray-200
        dark:border-gray-800
        p-6
        shadow-sm
    "
                    >
                        <h2 className="text-xl font-bold mb-4">Alertes</h2>

                        <div className="space-y-3">
                            <div
                                className="
                flex
                items-center
                justify-between
                bg-red-50
                dark:bg-red-900/20
                rounded-2xl
                p-4
            "
                            >
                                <span>Produits en stock faible</span>

                                <span
                                    className="
                    px-3
                    py-1
                    rounded-full
                    bg-red-100
                    dark:bg-red-900
                    text-red-600
                    font-bold
                "
                                >
                                    {stats.lowStock || 0}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
