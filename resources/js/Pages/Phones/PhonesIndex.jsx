import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Link, router, usePage } from "@inertiajs/react";
import {
    Users,
    Package,
    Package2,
    PackagePlus,
    Smartphone,
    Boxes,
    ShoppingCart,
    Wrench,
    Store,
    BarChart3,
    ClipboardList,
    Shield,
    Settings,
    ChevronDown,
    Truck,
    Layers3,
    BoxesIcon,
    GitBranch,
} from "lucide-react";

export default function PhonesIndex({ phones = [], filters = {} }) {
    const { auth } = usePage().props;
    const permissions = auth.permissions || [];
    const canCreatePhone = permissions.includes("create_Phone");

    function search(e) {
        router.get(
            "/phones",
            {
                search: e.target.value,
            },
            {
                preserveState: true,
                replace: true,
            },
        );
    }

    function statusBadge(status) {
        const styles = {
            in_stock:
                "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",

            sold: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",

            reserved:
                "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
        };

        return (
            <span
                className={`
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-semibold
                    transition-colors
                    ${styles[status] || "bg-gray-100"}
                `}
            >
                {status}
            </span>
        );
    }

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
                                transition-colors
                            "
                        >
                            <Smartphone /> Téléphones
                        </h1>

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-1
                            "
                        >
                            Gestion des téléphones sérialisés
                        </p>
                    </div>

                    {canCreatePhone && (
                        <Link
                            href="/phones/create"
                            className="
                                bg-blue-600
                                hover:bg-blue-700
                                text-white
                            px-5
                            py-2.5
                            rounded-2xl
                            shadow-sm
                            hover:shadow-lg
                            transition-all
                            duration-300
                            hover:scale-105
                            text-center
                        "
                        >
                            + Ajouter
                        </Link>
                    )}
                </div>

                {/* SEARCH */}
                <div className="relative">
                    <input
                        type="text"
                        placeholder="🔍 Rechercher IMEI ou référence..."
                        defaultValue={filters.search}
                        onChange={search}
                        className="
                            w-full
                            border
                            border-gray-300
                            dark:border-gray-700
                            bg-white
                            dark:bg-gray-900
                            dark:text-white
                            rounded-2xl
                            p-3
                            shadow-sm
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                            transition-all
                            duration-300
                        "
                    />
                </div>

                {/* TABLE CARD */}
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
                        transition-all
                        duration-300
                    "
                >
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            {/* HEADER */}
                            <thead
                                className="
                                    bg-gray-100
                                    dark:bg-gray-800
                                    text-left
                                    transition-colors
                                "
                            >
                                <tr>
                                    <th className="p-4 dark:text-gray-300">
                                        Marque
                                    </th>

                                    <th className="p-4 dark:text-gray-300">
                                        Modèle
                                    </th>

                                    <th className="p-4 dark:text-gray-300">
                                        Couleur
                                    </th>

                                    <th className="p-4 dark:text-gray-300">
                                        Stockage
                                    </th>

                                    <th className="p-4 dark:text-gray-300">
                                        IMEI
                                    </th>

                                    <th className="p-4 dark:text-gray-300">
                                        Référence
                                    </th>

                                    <th className="p-4 dark:text-gray-300">
                                        État
                                    </th>

                                    <th className="p-4 dark:text-gray-300">
                                        Statut
                                    </th>
                                </tr>
                            </thead>

                            {/* BODY */}
                            <tbody>
                                {phones.map((phone) => (
                                    <tr
                                        key={phone.id}
                                        className="
                                            border-t
                                            border-gray-100
                                            dark:border-gray-800
                                            hover:bg-gray-50
                                            dark:hover:bg-gray-800/40
                                            transition-all
                                            duration-200
                                        "
                                    >
                                        {/* BRAND */}
                                        <td
                                            className="
                                                p-4
                                                font-semibold
                                                text-gray-800
                                                dark:text-white
                                            "
                                        >
                                            {phone.variant?.product?.brand}
                                        </td>

                                        {/* MODEL */}
                                        <td
                                            className="
                                                p-4
                                                text-gray-700
                                                dark:text-gray-300
                                            "
                                        >
                                            {phone.variant?.model}
                                        </td>

                                        {/* COLOR */}
                                        <td
                                            className="
                                                p-4
                                                text-gray-700
                                                dark:text-gray-300
                                            "
                                        >
                                            {phone.variant?.color}
                                        </td>

                                        {/* STORAGE */}
                                        <td
                                            className="
                                                p-4
                                                text-gray-700
                                                dark:text-gray-300
                                            "
                                        >
                                            {phone.variant?.storage} GB
                                        </td>

                                        {/* IMEI */}
                                        <td
                                            className="
                                                p-4
                                                font-mono
                                                text-xs
                                                text-gray-700
                                                dark:text-gray-300
                                            "
                                        >
                                            <Link
                                                className="
                                                                bg-blue-100
                                                                text-blue-700
                                                                dark:bg-blue-900/30
                                                                dark:text-blue-400
                                                                px-3
                                                                py-1
                                                                rounded-full
                                                                text-xs
                                                            "
                                                href={`/phones/${phone.id}`}
                                            >
                                                {phone.imei}
                                            </Link>
                                        </td>

                                        {/* REF */}
                                        <td
                                            className="
                                                p-4
                                                text-gray-700
                                                dark:text-gray-300
                                            "
                                        >
                                            {phone.reference_code}
                                        </td>

                                        {/* CONDITION */}
                                        <td className="p-4">
                                            <span
                                                className="
                                                    bg-gray-100
                                                    dark:bg-gray-800
                                                    dark:text-gray-300
                                                    px-3
                                                    py-1
                                                    rounded-full
                                                    text-xs
                                                    transition-colors
                                                "
                                            >
                                                {phone.condition}
                                            </span>
                                        </td>

                                        {/* STATUS */}
                                        <td className="p-4">
                                            {statusBadge(phone.status)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* EMPTY STATE */}
                    {phones.length === 0 && (
                        <div
                            className="
                                p-10
                                text-center
                                text-gray-500
                                dark:text-gray-400
                                transition-colors
                            "
                        >
                            <div className="text-5xl mb-3">📱</div>

                            <p className="text-lg font-medium">
                                Aucun téléphone trouvé
                            </p>

                            <p className="text-sm mt-1">
                                Essayez une autre recherche
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
