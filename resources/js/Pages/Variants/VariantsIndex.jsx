import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Link, usePage } from "@inertiajs/react";
import { useState } from "react";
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

export default function VariantsIndex({ variants = [] }) {
    const { auth } = usePage().props;
    const permissions = auth.permissions || [];
    const [search, setSearch] = useState("");

    /*
    |--------------------------------------------------------------------------
    | 🔍 FILTER
    |--------------------------------------------------------------------------
    */

    const filtered = variants.filter(
        (v) =>
            v.product?.brand?.toLowerCase().includes(search.toLowerCase()) ||
            v.model?.toLowerCase().includes(search.toLowerCase()) ||
            v.color?.toLowerCase().includes(search.toLowerCase()),
    );

    const canCreateProductVariant = permissions.includes(
        "create_product_variant",
    );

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
                            <Layers3/> Variants
                        </h1>

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-1
                            "
                        >
                            Gestion des variantes produits
                        </p>
                    </div>

                    {/* ADD BUTTON */}
                    {canCreateProductVariant && (
                        <Link
                            href="/variants/create"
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
                        placeholder="🔍 Rechercher (marque, modèle, couleur...)"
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
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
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
                                </tr>
                            </thead>

                            {/* BODY */}
                            <tbody>
                                {filtered.map((v) => (
                                    <tr
                                        key={v.id}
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
                                            {v.product?.brand}
                                        </td>

                                        {/* MODEL */}
                                        <td
                                            className="
                                                p-4
                                                text-gray-700
                                                dark:text-gray-300
                                            "
                                        >
                                            {v.model}
                                        </td>

                                        {/* COLOR */}
                                        <td className="p-4">
                                            <span
                                                className="
                                                    px-3
                                                    py-1
                                                    bg-gray-100
                                                    dark:bg-gray-800
                                                    dark:text-gray-300
                                                    rounded-full
                                                    text-xs
                                                    font-medium
                                                    transition-colors
                                                "
                                            >
                                                {v.color}
                                            </span>
                                        </td>

                                        {/* STORAGE */}
                                        <td className="p-4">
                                            <span
                                                className="
                                                    px-3
                                                    py-1
                                                    bg-blue-100
                                                    text-blue-700
                                                    dark:bg-blue-900/30
                                                    dark:text-blue-400
                                                    rounded-full
                                                    text-xs
                                                    font-semibold
                                                    transition-colors
                                                "
                                            >
                                                {v.storage} GB
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* EMPTY STATE */}
                    {filtered.length === 0 && (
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
                                Aucun variant trouvé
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
