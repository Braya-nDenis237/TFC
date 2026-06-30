// import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
// import { Link, router, usePage } from "@inertiajs/react";
// import { useState } from "react";
// import {
//     DollarSign,
//     Wrench,
//     Package,
//     Package2,
//     Store,
//     ShieldCheck,
//     ShoppingCart,
//     Smartphone,
//     Truck,
//     Tags,
//     BarChart3,
// } from "lucide-react";

// export default function ProductsIndex({ products }) {
//     const { auth } = usePage().props;
//     const permissions = auth.permissions || [];
//     const [search, setSearch] = useState("");

//     const filteredProducts = products.filter(
//         (product) =>
//             product.brand.toLowerCase().includes(search.toLowerCase()) ||
//             product.category?.name
//                 ?.toLowerCase()
//                 .includes(search.toLowerCase()),
//     );

//     function deleteProduct(id) {
//         if (confirm("Supprimer ce produit ?")) {
//             router.delete(`/products/${id}`);
//         }
//     }

//     const canCreateProduct = permissions.includes("create_product");

//     const canEditProduct = permissions.includes("edit_product");

//     const canDeleteProduct = permissions.includes("delete_product");

//     return (
//         <AuthenticatedLayout>
//             <div
//                 className="
//                     p-6
//                     space-y-6
//                     transition-colors
//                     duration-300
//                 "
//             >
//                 {/* HEADER */}
//                 <div className="flex justify-between items-center">
//                     <div>
//                         <h1
//                             className="
//                             text-3xl
//                             font-bold
//                             text-gray-800
//                             dark:text-white
//                             transition-colors
//                         "
//                         >
//                             <Package2 />
//                             Produits
//                         </h1>

//                         <p
//                             className="
//                             text-gray-500
//                             dark:text-gray-400
//                             mt-1
//                         "
//                         >
//                             Gestion des produits et catégories
//                         </p>
//                     </div>

//                     {canCreateProduct && (
//                         <Link
//                             href="/products/create"
//                             className="
//                                 bg-blue-600
//                                 hover:bg-blue-700
//                                 text-white
//                             px-5
//                             py-2.5
//                             rounded-xl
//                             shadow-sm
//                             hover:shadow-lg
//                             transition-all
//                             duration-300
//                             hover:scale-105
//                         "
//                         >
//                             + Ajouter
//                         </Link>
//                     )}
//                 </div>

//                 {/* SEARCH */}
//                 <div className="relative">
//                     <input
//                         type="text"
//                         placeholder="🔍 Rechercher un produit..."
//                         className="
//                             w-full
//                             border
//                             border-gray-300
//                             dark:border-gray-700
//                             bg-white
//                             dark:bg-gray-900
//                             dark:text-white
//                             rounded-2xl
//                             p-3
//                             shadow-sm
//                             focus:ring-2
//                             focus:ring-blue-500
//                             outline-none
//                             transition
//                         "
//                         value={search}
//                         onChange={(e) => setSearch(e.target.value)}
//                     />
//                 </div>

//                 {/* TABLE */}
//                 <div
//                     className="
//                         bg-white
//                         dark:bg-gray-900
//                         shadow-sm
//                         rounded-2xl
//                         overflow-hidden
//                         border
//                         border-gray-200
//                         dark:border-gray-800
//                         transition
//                     "
//                 >
//                     <table className="w-full text-sm">
//                         <thead
//                             className="
//                                 bg-gray-100
//                                 dark:bg-gray-800
//                                 text-left
//                                 transition-colors
//                             "
//                         >
//                             <tr>
//                                 <th className="p-4 dark:text-gray-300">
//                                     Marque
//                                 </th>

//                                 <th className="p-4 dark:text-gray-300">
//                                     Catégorie
//                                 </th>

//                                 <th className="p-4 text-right dark:text-gray-300">
//                                     Actions
//                                 </th>
//                             </tr>
//                         </thead>

//                         <tbody>
//                             {filteredProducts.map((product) => (
//                                 <tr
//                                     key={product.id}
//                                     className="
//                                         border-t
//                                         border-gray-100
//                                         dark:border-gray-800
//                                         hover:bg-gray-50
//                                         dark:hover:bg-gray-800/50
//                                         transition-all
//                                         duration-200
//                                     "
//                                 >
//                                     {/* BRAND */}
//                                     <td
//                                         className="
//                                         p-4
//                                         font-medium
//                                         text-gray-800
//                                         dark:text-white
//                                     "
//                                     >
//                                         {product.brand}
//                                     </td>

//                                     {/* CATEGORY */}
//                                     <td className="p-4">
//                                         <span
//                                             className="
//                                                 bg-gray-100
//                                                 dark:bg-gray-800
//                                                 dark:text-gray-300
//                                                 px-3
//                                                 py-1
//                                                 rounded-full
//                                                 text-xs
//                                                 transition-colors
//                                             "
//                                         >
//                                             {product.category?.name}
//                                         </span>
//                                     </td>

//                                     {/* ACTIONS */}
//                                     <td className="p-4 text-right space-x-2">
//                                         {canEditProduct && (
//                                             <Link
//                                                 href={`/products/${product.id}/edit`}
//                                                 className="
//                                                     inline-block
//                                                     px-4
//                                                     py-2
//                                                 bg-blue-500
//                                                 hover:bg-blue-600
//                                                 text-white
//                                                 rounded-xl
//                                                 text-xs
//                                                 shadow-sm
//                                                 hover:shadow-md
//                                                 transition-all
//                                                 duration-300
//                                                 hover:scale-105
//                                             "
//                                             >
//                                                 Edit
//                                             </Link>
//                                         )}

//                                         {canDeleteProduct && (
//                                             <button
//                                                 onClick={() =>
//                                                     deleteProduct(product.id)
//                                                 }
//                                                 className="
//                                                     px-4
//                                                 py-2
//                                                 bg-red-500
//                                                 hover:bg-red-600
//                                                 text-white
//                                                 rounded-xl
//                                                 text-xs
//                                                 shadow-sm
//                                                 hover:shadow-md
//                                                 transition-all
//                                                 duration-300
//                                                 hover:scale-105
//                                             "
//                                             >
//                                                 Delete
//                                             </button>
//                                         )}
//                                     </td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>

//                     {/* EMPTY STATE */}
//                     {filteredProducts.length === 0 && (
//                         <div
//                             className="
//                                 p-10
//                                 text-center
//                                 text-gray-500
//                                 dark:text-gray-400
//                                 transition-colors
//                             "
//                         >
//                             <div className="text-5xl mb-3">📦</div>

//                             <p className="text-lg font-medium">
//                                 Aucun produit trouvé
//                             </p>

//                             <p className="text-sm mt-1">
//                                 Essayez une autre recherche
//                             </p>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </AuthenticatedLayout>
//     );
// }

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

import { router, usePage } from "@inertiajs/react";

import { Package2, Smartphone, Tags, BarChart3 } from "lucide-react";

import PageHeader from "@/Components/DataDisplay/PageHeader";
import SearchInput from "@/Components/DataDisplay/SearchInput";
import StatCard from "@/Components/StatCard";

import DataTable from "@/Components/DataDisplay/DataTable";
import EmptyState from "@/Components/DataDisplay/DataTable/EmptyState";

import MobileCard from "@/Components/DataDisplay/MobileCard";

import ButtonGroup from "@/Components/Buttons/ButtonGroup";

import ViewButton from "@/Components/Buttons/ViewButton";
import EditButton from "@/Components/Buttons/EditButton";
import DeleteButton from "@/Components/Buttons/DeleteButton";

import useSearch from "@/hooks/useSearch";

import { useConfirm } from "@/Components/UI/ConfirmDialog";

export default function ProductsIndex({ products = [] }) {
    /*
    |--------------------------------------------------------------------------
    | Permissions
    |--------------------------------------------------------------------------
    */

    const { auth } = usePage().props;

    const permissions = auth.permissions || [];

    const canCreateProduct = permissions.includes("create_product");

    const canEditProduct = permissions.includes("edit_product");

    const canDeleteProduct = permissions.includes("delete_product");

    /*
    |--------------------------------------------------------------------------
    | Hooks
    |--------------------------------------------------------------------------
    */

    const confirm = useConfirm();

    const { search, setSearch, clearSearch, filtered } = useSearch(products, [
        "brand",
        "category.name",
    ]);

    /*
    |--------------------------------------------------------------------------
    | Delete
    |--------------------------------------------------------------------------
    */

    async function deleteProduct(id) {
        const ok = await confirm({
            title: "Supprimer le produit ?",
            message: "Cette action est irréversible. Voulez-vous continuer ?",
            confirmText: "Supprimer",
            cancelText: "Annuler",
            variant: "danger",
        });

        if (!ok) return;

        router.delete(`/products/${id}`);
    }

    /*
    |--------------------------------------------------------------------------
    | Statistics
    |--------------------------------------------------------------------------
    */

    const categories = new Set(
        products.map((product) => product.category?.name).filter(Boolean),
    );

    const serializedProducts = products.filter(
        (product) => product.category?.is_serialized,
    );

    const brands = new Set(products.map((product) => product.brand));

    return (
        <AuthenticatedLayout>
            <div
                className="
                    space-y-6

                    p-4
                    sm:p-6
                    lg:p-8
                "
            >
                <PageHeader
                    icon={Package2}
                    title="Produits"
                    description="Gestion des produits"
                    buttonText="+ Ajouter"
                    buttonHref="/products/create"
                    showButton={canCreateProduct}
                />
                <div
                    className="
                        grid
                        grid-cols-1
                        sm:grid-cols-2
                        xl:grid-cols-4
                        gap-6
                    "
                >
                    <StatCard
                        title="Produits"
                        value={products.length}
                        icon={Package2}
                        color="blue"
                    />

                    <StatCard
                        title="Catégories"
                        value={categories.size}
                        icon={Tags}
                        color="green"
                    />

                    <StatCard
                        title="Produits IMEI"
                        value={serializedProducts.length}
                        icon={Smartphone}
                        color="orange"
                    />

                    <StatCard
                        title="Marques"
                        value={brands.size}
                        icon={BarChart3}
                        color="yellow"
                    />
                </div>
                <div className="max-w-xl">
                    <SearchInput
                        value={search}
                        onChange={setSearch}
                        onClear={clearSearch}
                        placeholder="Rechercher un produit..."
                    />
                </div>{" "}
                <div
                    className="
                        rounded-3xl

                        border
                        border-gray-200
                        dark:border-gray-800

                        bg-white
                        dark:bg-gray-900

                        shadow-sm

                        overflow-hidden
                    "
                >
                    <DataTable
                        columns={[
                            {
                                key: "brand",
                                label: "Marque",
                                width: "40%",
                            },
                            {
                                key: "category",
                                label: "Catégorie",
                                width: "35%",
                            },
                            {
                                key: "actions",
                                label: "Actions",
                                width: "25%",
                                align: "right",
                            },
                        ]}
                        data={filtered}
                        renderRow={(product) => (
                            <tr
                                key={product.id}
                                className="
                                    border-b
                                    border-gray-200
                                    dark:border-gray-800

                                    hover:bg-gray-50
                                    dark:hover:bg-gray-800/40

                                    transition-colors
                                "
                            >
                                {/* Marque */}

                                <td
                                    className="
                                        p-5

                                        font-semibold

                                        text-gray-800
                                        dark:text-white
                                    "
                                >
                                    {product.brand}
                                </td>

                                {/* Catégorie */}

                                <td className="p-5">
                                    <span
                                        className="
                                            inline-flex
                                            items-center

                                            rounded-full

                                            bg-gray-100
                                            dark:bg-gray-800

                                            px-3
                                            py-1

                                            text-xs
                                            font-medium

                                            text-gray-700
                                            dark:text-gray-300
                                        "
                                    >
                                        {product.category?.name ?? "-"}
                                    </span>
                                </td>

                                {/* Actions */}

                                <td className="p-5">
                                    <ButtonGroup>
                                        {/* <ViewButton
                                            href={`/products/${product.id}`}
                                            responsive
                                        /> */}

                                        {canEditProduct && (
                                            <EditButton
                                                href={`/products/${product.id}/edit`}
                                                responsive
                                            />
                                        )}

                                        {canDeleteProduct && (
                                            <DeleteButton
                                                responsive
                                                onClick={() =>
                                                    deleteProduct(product.id)
                                                }
                                            />
                                        )}
                                    </ButtonGroup>
                                </td>
                            </tr>
                        )}
                        renderMobile={(product) => (
                            <MobileCard
                                key={product.id}
                                icon={Package2}
                                title={product.brand}
                                subtitle={
                                    product.category?.name ?? "Sans catégorie"
                                }
                                actions={[
                                    <ButtonGroup
                                        key="actions"
                                        className="justify-start"
                                    >
                                        {/* <ViewButton
                                            href={`/products/${product.id}`}
                                            compact
                                        /> */}

                                        {canEditProduct && (
                                            <EditButton
                                                key="edit"
                                                href={`/products/${product.id}/edit`}
                                                compact
                                            />
                                        )}

                                        {canDeleteProduct && (
                                            <DeleteButton
                                                key="delete"
                                                compact
                                                onClick={() =>
                                                    deleteProduct(product.id)
                                                }
                                            />
                                        )}
                                    </ButtonGroup>,
                                ]}
                            />
                        )}
                        emptyState={
                            <EmptyState
                                icon={Package2}
                                title="Aucun produit"
                                description="Aucun produit ne correspond à votre recherche."
                                actionText={
                                    canCreateProduct
                                        ? "Créer un produit"
                                        : undefined
                                }
                                actionHref={
                                    canCreateProduct
                                        ? "/products/create"
                                        : undefined
                                }
                            />
                        }
                    />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
