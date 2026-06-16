import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Link, router } from "@inertiajs/react";
import { useState } from "react";
import {
    DollarSign,
    Wrench,
    Package,
    Store,
    ShieldCheck,
    ShoppingCart,
    Smartphone,
    Truck,
    Tags,
} from "lucide-react";

export default function CategoriesIndex({ categories = [] }) {
    const [search, setSearch] = useState("");

    /*
    |--------------------------------------------------------------------------
    |  FILTER
    |--------------------------------------------------------------------------
    */

    const filtered = categories.filter((cat) =>
        cat.name.toLowerCase().includes(search.toLowerCase()),
    );

    /*
    |--------------------------------------------------------------------------
    |  DELETE
    |--------------------------------------------------------------------------
    */

    function deleteCategory(id) {
        if (confirm("Supprimer cette catégorie ?")) {
            router.delete(`/categories/${id}`);
        }
    }

    /*
    |--------------------------------------------------------------------------
    |  BADGE
    |--------------------------------------------------------------------------
    */

    function badge(serialized) {
        return serialized ? (
            <span
                className="
                    bg-green-100
                    text-green-700
                    dark:bg-green-900/30
                    dark:text-green-400
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-semibold
                    transition-colors
                "
            >
                ✔ IMEI
            </span>
        ) : (
            <span
                className="
                    bg-gray-100
                    text-gray-700
                    dark:bg-gray-800
                    dark:text-gray-300
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-semibold
                    transition-colors
                "
            >
                Standard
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
                            <Tags/>
                            Catégories
                        </h1>

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-1
                            "
                        >
                            Gestion des catégories produits
                        </p>
                    </div>

                    {/* ADD BUTTON */}
                    <Link
                        href="/categories/create"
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
                </div>

                {/* SEARCH */}
                <div className="relative">
                    <input
                        type="text"
                        placeholder="🔍 Rechercher une catégorie..."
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
                                        Nom
                                    </th>

                                    <th className="p-4 dark:text-gray-300">
                                        Type
                                    </th>

                                    <th className="p-4 text-right dark:text-gray-300">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            {/* BODY */}
                            <tbody>
                                {filtered.map((category) => (
                                    <tr
                                        key={category.id}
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
                                        {/* NAME */}
                                        <td
                                            className="
                                                p-4
                                                font-semibold
                                                text-gray-800
                                                dark:text-white
                                            "
                                        >
                                            {category.name}
                                        </td>

                                        {/* TYPE */}
                                        <td className="p-4">
                                            {badge(category.is_serialized)}
                                        </td>

                                        {/* ACTIONS */}
                                        <td className="p-4 text-right">
                                            <div
                                                className="
                                                    flex
                                                    justify-end
                                                    gap-2
                                                "
                                            >
                                                {/* EDIT */}
                                                <Link
                                                    href={`/categories/${category.id}/edit`}
                                                    className="
                                                        px-4
                                                        py-2
                                                        bg-blue-500
                                                        hover:bg-blue-600
                                                        text-white
                                                        rounded-xl
                                                        text-xs
                                                        shadow-sm
                                                        hover:shadow-md
                                                        transition-all
                                                        duration-300
                                                        hover:scale-105
                                                    "
                                                >
                                                    Edit
                                                </Link>

                                                {/* DELETE */}
                                                <button
                                                    onClick={() =>
                                                        deleteCategory(
                                                            category.id,
                                                        )
                                                    }
                                                    className="
                                                        px-4
                                                        py-2
                                                        bg-red-500
                                                        hover:bg-red-600
                                                        text-white
                                                        rounded-xl
                                                        text-xs
                                                        shadow-sm
                                                        hover:shadow-md
                                                        transition-all
                                                        duration-300
                                                        hover:scale-105
                                                    "
                                                >
                                                    Delete
                                                </button>
                                            </div>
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
                            <div className="text-5xl mb-3">🏷</div>

                            <p className="text-lg font-medium">
                                Aucune catégorie trouvée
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
