import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { router, Link } from "@inertiajs/react";
import { useMemo, useState } from "react";

export default function Shops({ shops = [] }) {
    /*
    |--------------------------------------------------------------------------
    | STATES
    |--------------------------------------------------------------------------
    */

    const [search, setSearch] = useState("");

    /*
    |--------------------------------------------------------------------------
    | FILTERED SHOPS
    |--------------------------------------------------------------------------
    */

    const filteredShops = useMemo(() => {
        return shops.filter((shop) =>
            shop.name?.toLowerCase().includes(search.toLowerCase()),
        );
    }, [shops, search]);

    /*
    |--------------------------------------------------------------------------
    | CREATE SHOP
    |--------------------------------------------------------------------------
    */

    function create() {
        const name = prompt("Nom de la boutique");

        if (!name) return;

        router.post("/shops", {
            name,
        });
    }

    /*
    |--------------------------------------------------------------------------
    | UPDATE SHOP
    |--------------------------------------------------------------------------
    */

    function update(shop) {
        const name = prompt("Modifier le nom", shop.name);

        if (!name) return;

        router.put(`/shops/${shop.id}`, {
            name,
        });
    }

    /*
    |--------------------------------------------------------------------------
    | DELETE SHOP
    |--------------------------------------------------------------------------
    */

    function destroy(id) {
        if (confirm("Supprimer cette boutique ?")) {
            router.delete(`/shops/${id}`);
        }
    }

    return (
        <AuthenticatedLayout>
            <div
                className="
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
                            🏪 Boutiques
                        </h1>

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-1
                            "
                        >
                            Gestion des boutiques et magasins
                        </p>
                    </div>

                    <div
                        className="                        flex
                        flex-col
                        md:flex-row
                        justify-between
                        md:items-center
                        gap-4"
                    >
                        <button
                            onClick={create}
                            className="
                            bg-green-600
                            hover:bg-green-700
                            text-white
                            px-5
                            py-3
                            rounded-2xl
                            shadow-sm
                            hover:shadow-lg
                            transition-all
                            duration-300
                            hover:scale-105
                        "
                        >
                            + Ajouter boutique
                        </button>
                        <div className="flex gap-3">
                            <Link
                                href="/shops/comparison"
                                className="
            bg-blue-600
            text-white
            px-5
            py-3
            rounded-2xl
            font-semibold
        "
                            >
                                 Comparer les boutiques
                            </Link>
                        </div>
                    </div>
                </div>

                {/* KPI */}
                <div
                    className="
                        grid
                        grid-cols-1
                        md:grid-cols-3
                        gap-5
                    "
                >
                    {/* TOTAL */}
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
                            🏪 Total boutiques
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
                            {shops.length}
                        </h2>
                    </div>

                    {/* ACTIVE */}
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
                            📈 Boutiques actives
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
                            {shops.length}
                        </h2>
                    </div>

                    {/* SEARCH RESULT */}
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
                            🔍 Résultats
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
                            {filteredShops.length}
                        </h2>
                    </div>
                </div>

                {/* SEARCH */}
                <div
                    className="
                        bg-white
                        dark:bg-gray-900
                        border
                        border-gray-200
                        dark:border-gray-800
                        rounded-3xl
                        p-4
                        shadow-sm
                    "
                >
                    <div className="relative">
                        <span
                            className="
                                absolute
                                left-4
                                top-3.5
                                text-gray-400
                            "
                        >
                            🔍
                        </span>

                        <input
                            type="text"
                            placeholder="Rechercher une boutique..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="
                                w-full
                                pl-11
                                pr-4
                                py-3
                                rounded-2xl
                                border
                                border-gray-300
                                dark:border-gray-700
                                bg-white
                                dark:bg-gray-800
                                dark:text-white
                                outline-none
                                focus:ring-2
                                focus:ring-blue-500
                                transition-all
                            "
                        />
                    </div>
                </div>

                {/* SHOPS GRID */}
                <div
                    className="
                        grid
                        grid-cols-1
                        md:grid-cols-2
                        xl:grid-cols-3
                        gap-6
                    "
                >
                    {filteredShops.map((shop) => (
                        <div
                            key={shop.id}
                            className="
                                    bg-white
                                    dark:bg-gray-900
                                    border
                                    border-gray-200
                                    dark:border-gray-800
                                    rounded-3xl
                                    shadow-sm
                                    hover:shadow-xl
                                    transition-all
                                    duration-300
                                    hover:-translate-y-1
                                    overflow-hidden
                                "
                        >
                            {/* TOP */}
                            <div
                                className="
                                        bg-gradient-to-r
                                        from-blue-600
                                        to-indigo-700
                                        p-6
                                        text-white
                                    "
                            >
                                <div
                                    className="
                                            h-16
                                            w-16
                                            rounded-2xl
                                            bg-white/20
                                            flex
                                            items-center
                                            justify-center
                                            text-3xl
                                            mb-4
                                        "
                                >
                                    🏪
                                </div>

                                <h2
                                    className="
                                            text-2xl
                                            font-bold
                                        "
                                >
                                    {shop.name}
                                </h2>

                                <p className="opacity-80 mt-2">Boutique TCF</p>
                            </div>

                            {/* BODY */}
                            <div className="p-6">
                                <div
                                    className="
                                            flex
                                            items-center
                                            justify-between
                                            mb-6
                                        "
                                >
                                    <div>
                                        <p
                                            className="
                                                    text-sm
                                                    text-gray-500
                                                    dark:text-gray-400
                                                "
                                        >
                                            Boutique
                                        </p>

                                        <h3
                                            className="
                                                    text-xl
                                                    font-bold
                                                    text-gray-800
                                                    dark:text-white
                                                "
                                        >
                                            #{shop.id}
                                        </h3>
                                    </div>

                                    <span
                                        className="
                                                bg-green-100
                                                dark:bg-green-900/30
                                                text-green-700
                                                dark:text-green-400
                                                px-3
                                                py-1
                                                rounded-full
                                                text-xs
                                                font-semibold
                                            "
                                    >
                                        ✔ Active
                                    </span>
                                </div>

                                {/* ACTIONS */}
                                <div
                                    className="
                                            flex
                                            gap-3
                                        "
                                >
                                    <button
                                        onClick={() => update(shop)}
                                        className="
                                                flex-1
                                                bg-blue-600
                                                hover:bg-blue-700
                                                text-white
                                                py-3
                                                rounded-2xl
                                                transition-all
                                                duration-300
                                                hover:scale-105
                                                font-medium
                                            "
                                    >
                                        ✏️ Modifier
                                    </button>

                                    <button
                                        onClick={() => destroy(shop.id)}
                                        className="
                                                flex-1
                                                bg-red-600
                                                hover:bg-red-700
                                                text-white
                                                py-3
                                                rounded-2xl
                                                transition-all
                                                duration-300
                                                hover:scale-105
                                                font-medium
                                            "
                                    >
                                        🗑 Supprimer
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* EMPTY STATE */}
                {filteredShops.length === 0 && (
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-16
                            text-center
                            shadow-sm
                        "
                    >
                        <div className="text-7xl mb-5">🏪</div>

                        <h2
                            className="
                                text-2xl
                                font-bold
                                text-gray-800
                                dark:text-white
                            "
                        >
                            Aucune boutique trouvée
                        </h2>

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-3
                            "
                        >
                            Essayez une autre recherche ou créez une boutique.
                        </p>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
