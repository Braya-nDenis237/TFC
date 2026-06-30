// import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
// import { Link, usePage } from "@inertiajs/react";
// import { useState } from "react";
// import {
//     Users,
//     Package,
//     Package2,
//     PackagePlus,
//     Smartphone,
//     Boxes,
//     ShoppingCart,
//     Wrench,
//     Store,
//     BarChart3,
//     ClipboardList,
//     Shield,
//     Settings,
//     ChevronDown,
//     Truck,
//     Layers3,
//     BoxesIcon,
//     GitBranch,
// } from "lucide-react";

// export default function VariantsIndex({ variants = [] }) {
//     const { auth } = usePage().props;
//     const permissions = auth.permissions || [];
//     const [search, setSearch] = useState("");

//     /*
//     |--------------------------------------------------------------------------
//     |  FILTER
//     |--------------------------------------------------------------------------
//     */

//     const filtered = variants.filter(
//         (v) =>
//             v.product?.brand?.toLowerCase().includes(search.toLowerCase()) ||
//             v.model?.toLowerCase().includes(search.toLowerCase()) ||
//             v.color?.toLowerCase().includes(search.toLowerCase()),
//     );

//     const canCreateProductVariant = permissions.includes(
//         "create_product_variant",
//     );

//     return (
//         <AuthenticatedLayout>
//             <div
//                 className="
//                     transition-colors
//                     duration-300
//                     p-6
//                     space-y-6
//                 "
//             >
//                 {/* HEADER */}
//                 <div
//                     className="
//                         flex
//                         flex-col
//                         md:flex-row
//                         justify-between
//                         md:items-center
//                         gap-4
//                     "
//                 >
//                     <div>
//                         <h1
//                             className="
//                                 text-3xl
//                                 font-bold
//                                 text-gray-800
//                                 dark:text-white
//                                 transition-colors
//                             "
//                         >
//                             <Layers3/> Variants
//                         </h1>

//                         <p
//                             className="
//                                 text-gray-500
//                                 dark:text-gray-400
//                                 mt-1
//                             "
//                         >
//                             Gestion des variantes produits
//                         </p>
//                     </div>

//                     {/* ADD BUTTON */}
//                     {canCreateProductVariant && (
//                         <Link
//                             href="/variants/create"
//                             className="
//                             bg-blue-600
//                             hover:bg-blue-700
//                             text-white
//                             px-5
//                             py-2.5
//                             rounded-2xl
//                             shadow-sm
//                             hover:shadow-lg
//                             transition-all
//                             duration-300
//                             hover:scale-105
//                             text-center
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
//                         placeholder="🔍 Rechercher (marque, modèle, couleur...)"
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
//                             outline-none
//                             focus:ring-2
//                             focus:ring-blue-500
//                             transition-all
//                             duration-300
//                         "
//                         value={search}
//                         onChange={(e) => setSearch(e.target.value)}
//                     />
//                 </div>

//                 {/* TABLE CARD */}
//                 <div
//                     className="
//                         bg-white
//                         dark:bg-gray-900
//                         border
//                         border-gray-200
//                         dark:border-gray-800
//                         rounded-3xl
//                         shadow-sm
//                         overflow-hidden
//                         transition-all
//                         duration-300
//                     "
//                 >
//                     <div className="overflow-x-auto">
//                         <table className="w-full text-sm">
//                             {/* HEADER */}
//                             <thead
//                                 className="
//                                     bg-gray-100
//                                     dark:bg-gray-800
//                                     text-left
//                                     transition-colors
//                                 "
//                             >
//                                 <tr>
//                                     <th className="p-4 dark:text-gray-300">
//                                         Marque
//                                     </th>

//                                     <th className="p-4 dark:text-gray-300">
//                                         Modèle
//                                     </th>

//                                     <th className="p-4 dark:text-gray-300">
//                                         Couleur
//                                     </th>

//                                     <th className="p-4 dark:text-gray-300">
//                                         Stockage
//                                     </th>
//                                 </tr>
//                             </thead>

//                             {/* BODY */}
//                             <tbody>
//                                 {filtered.map((v) => (
//                                     <tr
//                                         key={v.id}
//                                         className="
//                                             border-t
//                                             border-gray-100
//                                             dark:border-gray-800
//                                             hover:bg-gray-50
//                                             dark:hover:bg-gray-800/40
//                                             transition-all
//                                             duration-200
//                                         "
//                                     >
//                                         {/* BRAND */}
//                                         <td
//                                             className="
//                                                 p-4
//                                                 font-semibold
//                                                 text-gray-800
//                                                 dark:text-white
//                                             "
//                                         >
//                                             {v.product?.brand}
//                                         </td>

//                                         {/* MODEL */}
//                                         <td
//                                             className="
//                                                 p-4
//                                                 text-gray-700
//                                                 dark:text-gray-300
//                                             "
//                                         >
//                                             {v.model}
//                                         </td>

//                                         {/* COLOR */}
//                                         <td className="p-4">
//                                             <span
//                                                 className="
//                                                     px-3
//                                                     py-1
//                                                     bg-gray-100
//                                                     dark:bg-gray-800
//                                                     dark:text-gray-300
//                                                     rounded-full
//                                                     text-xs
//                                                     font-medium
//                                                     transition-colors
//                                                 "
//                                             >
//                                                 {v.color}
//                                             </span>
//                                         </td>

//                                         {/* STORAGE */}
//                                         <td className="p-4">
//                                             <span
//                                                 className="
//                                                     px-3
//                                                     py-1
//                                                     bg-blue-100
//                                                     text-blue-700
//                                                     dark:bg-blue-900/30
//                                                     dark:text-blue-400
//                                                     rounded-full
//                                                     text-xs
//                                                     font-semibold
//                                                     transition-colors
//                                                 "
//                                             >
//                                                 {v.storage} GB
//                                             </span>
//                                         </td>
//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     </div>

//                     {/* EMPTY STATE */}
//                     {filtered.length === 0 && (
//                         <div
//                             className="
//                                 p-10
//                                 text-center
//                                 text-gray-500
//                                 dark:text-gray-400
//                                 transition-colors
//                             "
//                         >
//                             <div className="text-5xl mb-3">📱</div>

//                             <p className="text-lg font-medium">
//                                 Aucun variant trouvé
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

import { Layers3, Smartphone, Palette, HardDrive } from "lucide-react";

import PageHeader from "@/Components/DataDisplay/PageHeader";
import SearchInput from "@/Components/DataDisplay/SearchInput";
import StatCard from "@/Components/StatCard";

import DataTable from "@/Components/DataDisplay/DataTable";
import EmptyState from "@/Components/DataDisplay/DataTable/EmptyState";

import MobileCard from "@/Components/DataDisplay/MobileCard";

import ButtonGroup from "@/Components/Buttons/ButtonGroup";

import EditButton from "@/Components/Buttons/EditButton";
import DeleteButton from "@/Components/Buttons/DeleteButton";

import useSearch from "@/hooks/useSearch";

import { useConfirm } from "@/Components/UI/ConfirmDialog";

export default function VariantsIndex({ variants = [] }) {
    /*
    |--------------------------------------------------------------------------
    | Permissions
    |--------------------------------------------------------------------------
    */

    const { auth } = usePage().props;

    const permissions = auth.permissions || [];

    const canCreateVariant = permissions.includes("create_product_variant");

    const canEditVariant = permissions.includes("edit_product_variant");

    const canDeleteVariant = permissions.includes("delete_product_variant");

    /*
    |--------------------------------------------------------------------------
    | Hooks
    |--------------------------------------------------------------------------
    */

    const confirm = useConfirm();

    const { search, setSearch, clearSearch, filtered } = useSearch(variants, [
        "product.brand",
        "model",
        "color",
    ]);

    /*
    |--------------------------------------------------------------------------
    | Delete
    |--------------------------------------------------------------------------
    */

    async function deleteVariant(id) {
        const ok = await confirm({
            title: "Supprimer le variant ?",
            message: "Cette action est irréversible. Voulez-vous continuer ?",
            confirmText: "Supprimer",
            cancelText: "Annuler",
            variant: "danger",
        });

        if (!ok) return;

        router.delete(`/variants/${id}`);
    }

    /*
    |--------------------------------------------------------------------------
    | Statistics
    |--------------------------------------------------------------------------
    */

    const brands = new Set(
        variants.map((v) => v.product?.brand).filter(Boolean),
    );

    const colors = new Set(variants.map((v) => v.color).filter(Boolean));

    const storages = new Set(variants.map((v) => v.storage).filter(Boolean));

    function TypeBadge({ serialized }) {
        return serialized ? (
            <span
                className="
                inline-flex
                items-center

                rounded-full

                bg-green-100
                dark:bg-green-900/30

                px-3
                py-1

                text-xs
                font-semibold

                text-green-700
                dark:text-green-400
            "
            >
                ✔ IMEI
            </span>
        ) : (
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
                font-semibold

                text-gray-700
                dark:text-gray-300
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
                    space-y-6

                    p-4
                    sm:p-6
                    lg:p-8
                "
            >
                <PageHeader
                    icon={Layers3}
                    title="Variants"
                    description="Gestion des variantes produits"
                    buttonText="+ Ajouter"
                    buttonHref="/variants/create"
                    showButton={canCreateVariant}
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
                        title="Variants"
                        value={variants.length}
                        icon={Layers3}
                        color="blue"
                    />

                    <StatCard
                        title="Marques"
                        value={brands.size}
                        icon={Smartphone}
                        color="green"
                    />

                    <StatCard
                        title="Couleurs"
                        value={colors.size}
                        icon={Palette}
                        color="orange"
                    />

                    <StatCard
                        title="Stockages"
                        value={storages.size}
                        icon={HardDrive}
                        color="yellow"
                    />
                </div>
                <div className="max-w-xl">
                    <SearchInput
                        value={search}
                        onChange={setSearch}
                        onClear={clearSearch}
                        placeholder="Rechercher un variant..."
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
                                width: "25%",
                            },
                            {
                                key: "type",
                                label: "Type",
                                width: "15%",
                            },
                            {
                                key: "model",
                                label: "Modèle",
                                width: "25%",
                            },
                            {
                                key: "color",
                                label: "Couleur",
                                width: "20%",
                            },
                            {
                                key: "storage",
                                label: "Stockage",
                                width: "15%",
                            },
                            {
                                key: "actions",
                                label: "Actions",
                                width: "15%",
                                align: "right",
                            },
                        ]}
                        data={filtered}
                        renderRow={(variant) => (
                            <tr
                                key={variant.id}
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
                                    {variant.product?.brand}
                                </td>

                                {/* type */}

                                <td className="p-5">
                                    <TypeBadge
                                        serialized={
                                            variant.product?.category
                                                ?.is_serialized
                                        }
                                    />
                                </td>

                                {/* Modèle */}

                                <td className="p-5">{variant.model}</td>

                                {/* Couleur */}

                                <td className="p-5">
                                    {variant.color ? (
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
                                            {variant.color}
                                        </span>
                                    ) : (
                                        "-"
                                    )}
                                </td>

                                {/* Stockage */}

                                <td className="p-5">
                                    {variant.storage ? (
                                        <span
                                            className="
                                                inline-flex
                                                items-center

                                                rounded-full

                                                bg-blue-100
                                                dark:bg-blue-900/30

                                                px-3
                                                py-1

                                                text-xs
                                                font-semibold

                                                text-blue-700
                                                dark:text-blue-400
                                            "
                                        >
                                            {variant.storage} Go
                                        </span>
                                    ) : (
                                        "-"
                                    )}
                                </td>

                                {/* Actions */}

                                <td className="p-5">
                                    <ButtonGroup>
                                        {canEditVariant && (
                                            <EditButton
                                                href={`/variants/${variant.id}/edit`}
                                                responsive
                                            />
                                        )}

                                        {canDeleteVariant && (
                                            <DeleteButton
                                                responsive
                                                onClick={() =>
                                                    deleteVariant(variant.id)
                                                }
                                            />
                                        )}
                                    </ButtonGroup>
                                </td>
                            </tr>
                        )}
                        renderMobile={(variant) => (
                            <MobileCard
                                key={variant.id}
                                icon={Layers3}
                                title={variant.model}
                                subtitle={variant.product?.brand}
                                // badge={
                                //     variant.storage ? (
                                //         <span
                                //             className="
                                //                 inline-flex
                                //                 items-center

                                //                 rounded-full

                                //                 bg-blue-100
                                //                 dark:bg-blue-900/30

                                //                 px-3
                                //                 py-1

                                //                 text-xs
                                //                 font-semibold

                                //                 text-blue-700
                                //                 dark:text-blue-400
                                //             "
                                //         >
                                //             {variant.storage} Go
                                //         </span>
                                //     ) : null
                                // }
                                // details={[
                                //     {
                                //         label: "Couleur",
                                //         value: variant.color ?? "-",
                                //     },
                                // ]}
                                badge={
                                    <TypeBadge
                                        serialized={
                                            variant.product?.category
                                                ?.is_serialized
                                        }
                                    />
                                }
                                details={[
                                    {
                                        label: "Couleur",
                                        value: variant.color ?? "-",
                                    },
                                    {
                                        label: "Stockage",
                                        value: variant.storage
                                            ? `${variant.storage} Go`
                                            : "-",
                                    },
                                ]}
                                actions={[
                                    <ButtonGroup
                                        key="actions"
                                        className="justify-start"
                                    >
                                        {canEditVariant && (
                                            <EditButton
                                                key="edit"
                                                href={`/variants/${variant.id}/edit`}
                                                compact
                                            />
                                        )}

                                        {canDeleteVariant && (
                                            <DeleteButton
                                                key="delete"
                                                compact
                                                onClick={() =>
                                                    deleteVariant(variant.id)
                                                }
                                            />
                                        )}
                                    </ButtonGroup>,
                                ]}
                            />
                        )}
                        emptyState={
                            <EmptyState
                                icon={Layers3}
                                title="Aucun variant"
                                description="Aucun variant ne correspond à votre recherche."
                                actionText={
                                    canCreateVariant
                                        ? "Créer un variant"
                                        : undefined
                                }
                                actionHref={
                                    canCreateVariant
                                        ? "/variants/create"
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
