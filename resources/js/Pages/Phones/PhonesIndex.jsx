// import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
// import { Link, router, usePage } from "@inertiajs/react";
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

// export default function PhonesIndex({ phones = [], filters = {} }) {
//     const { auth } = usePage().props;
//     const permissions = auth.permissions || [];
//     const canCreatePhone = permissions.includes("create_Phone");

//     function search(e) {
//         router.get(
//             "/phones",
//             {
//                 search: e.target.value,
//             },
//             {
//                 preserveState: true,
//                 replace: true,
//             },
//         );
//     }

//     function statusBadge(status) {
//         const styles = {
//             in_stock:
//                 "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",

//             sold: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",

//             reserved:
//                 "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
//         };

//         return (
//             <span
//                 className={`
//                     px-3
//                     py-1
//                     rounded-full
//                     text-xs
//                     font-semibold
//                     transition-colors
//                     ${styles[status] || "bg-gray-100"}
//                 `}
//             >
//                 {status}
//             </span>
//         );
//     }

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
//                     flex
//                     flex-col
//                     md:flex-row
//                     justify-between
//                     md:items-center
//                     gap-4
//                 "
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
//                             <Smartphone /> Téléphones
//                         </h1>

//                         <p
//                             className="
//                                 text-gray-500
//                                 dark:text-gray-400
//                                 mt-1
//                             "
//                         >
//                             Gestion des téléphones sérialisés
//                         </p>
//                     </div>

//                     {canCreatePhone && (
//                         <Link
//                             href="/phones/create"
//                             className="
//                                 bg-blue-600
//                                 hover:bg-blue-700
//                                 text-white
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
//                         placeholder="🔍 Rechercher IMEI ou référence..."
//                         defaultValue={filters.search}
//                         onChange={search}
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

//                                     <th className="p-4 dark:text-gray-300">
//                                         IMEI
//                                     </th>

//                                     <th className="p-4 dark:text-gray-300">
//                                         Référence
//                                     </th>

//                                     <th className="p-4 dark:text-gray-300">
//                                         État
//                                     </th>

//                                     <th className="p-4 dark:text-gray-300">
//                                         Statut
//                                     </th>
//                                 </tr>
//                             </thead>

//                             {/* BODY */}
//                             <tbody>
//                                 {phones.map((phone) => (
//                                     <tr
//                                         key={phone.id}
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
//                                             {phone.variant?.product?.brand}
//                                         </td>

//                                         {/* MODEL */}
//                                         <td
//                                             className="
//                                                 p-4
//                                                 text-gray-700
//                                                 dark:text-gray-300
//                                             "
//                                         >
//                                             {phone.variant?.model}
//                                         </td>

//                                         {/* COLOR */}
//                                         <td
//                                             className="
//                                                 p-4
//                                                 text-gray-700
//                                                 dark:text-gray-300
//                                             "
//                                         >
//                                             {phone.variant?.color}
//                                         </td>

//                                         {/* STORAGE */}
//                                         <td
//                                             className="
//                                                 p-4
//                                                 text-gray-700
//                                                 dark:text-gray-300
//                                             "
//                                         >
//                                             {phone.variant?.storage} GB
//                                         </td>

//                                         {/* IMEI */}
//                                         <td
//                                             className="
//                                                 p-4
//                                                 font-mono
//                                                 text-xs
//                                                 text-gray-700
//                                                 dark:text-gray-300
//                                             "
//                                         >
//                                             <Link
//                                                 className="
//                                                                 bg-blue-100
//                                                                 text-blue-700
//                                                                 dark:bg-blue-900/30
//                                                                 dark:text-blue-400
//                                                                 px-3
//                                                                 py-1
//                                                                 rounded-full
//                                                                 text-xs
//                                                             "
//                                                 href={`/phones/${phone.id}`}
//                                             >
//                                                 {phone.imei}
//                                             </Link>
//                                         </td>

//                                         {/* REF */}
//                                         <td
//                                             className="
//                                                 p-4
//                                                 text-gray-700
//                                                 dark:text-gray-300
//                                             "
//                                         >
//                                             {phone.reference_code}
//                                         </td>

//                                         {/* CONDITION */}
//                                         <td className="p-4">
//                                             <span
//                                                 className="
//                                                     bg-gray-100
//                                                     dark:bg-gray-800
//                                                     dark:text-gray-300
//                                                     px-3
//                                                     py-1
//                                                     rounded-full
//                                                     text-xs
//                                                     transition-colors
//                                                 "
//                                             >
//                                                 {phone.condition}
//                                             </span>
//                                         </td>

//                                         {/* STATUS */}
//                                         <td className="p-4">
//                                             {statusBadge(phone.status)}
//                                         </td>
//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     </div>

//                     {/* EMPTY STATE */}
//                     {phones.length === 0 && (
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
//                                 Aucun téléphone trouvé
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

import { Smartphone, PackageSearch, Hash, ShieldCheck, Wrench } from "lucide-react";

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

export default function PhonesIndex({ phones = [] }) {
    /*
    |--------------------------------------------------------------------------
    | Permissions
    |--------------------------------------------------------------------------
    */

    const { auth } = usePage().props;

    const permissions = auth.permissions || [];

    const canCreatePhone = permissions.includes("create_phone");

    const canViewPhone = permissions.includes("view_phone");

    const canEditPhone = permissions.includes("edit_phone");

    const canDeletePhone = permissions.includes("delete_phone");

    /*
    |--------------------------------------------------------------------------
    | Hooks
    |--------------------------------------------------------------------------
    */

    const confirm = useConfirm();

    const { search, setSearch, clearSearch, filtered } = useSearch(phones, [
        "imei",
        "reference_code",
        "variant.product.brand",
        "variant.model",
    ]);

    /*
    |--------------------------------------------------------------------------
    | Delete
    |--------------------------------------------------------------------------
    */

    async function deletePhone(id) {
        const ok = await confirm({
            title: "Supprimer le téléphone ?",
            message: "Cette action est irréversible. Voulez-vous continuer ?",
            confirmText: "Supprimer",
            cancelText: "Annuler",
            variant: "danger",
        });

        if (!ok) return;

        router.delete(`/phones/${id}`);
    }

    /*
    |--------------------------------------------------------------------------
    | Status Badge
    |--------------------------------------------------------------------------
    */

    function StatusBadge({ status }) {
        const styles = {
            in_stock: `
                bg-green-100
                text-green-700
                dark:bg-green-900/30
                dark:text-green-400
            `,

            sold: `
                bg-red-100
                text-red-700
                dark:bg-red-900/30
                dark:text-red-400
            `,

            reserved: `
                bg-yellow-100
                text-yellow-700
                dark:bg-yellow-900/30
                dark:text-yellow-400
            `,

            repair: `
                bg-orange-100
                text-orange-700
                dark:bg-orange-900/30
                dark:text-orange-400
            `,
        };

        const labels = {
            in_stock: "En stock",
            sold: "Vendu",
            reserved: "Réservé",
            repair: "En réparation",
        };

        return (
            <span
                className={`
                    inline-flex
                    items-center

                    rounded-full

                    px-3
                    py-1

                    text-xs
                    font-semibold

                    ${styles[status]}
                `}
            >
                {labels[status] ?? status}
            </span>
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Statistics
    |--------------------------------------------------------------------------
    */

    const soldPhones = phones.filter((phone) => phone.status === "sold");

    const stockPhones = phones.filter((phone) => phone.status === "in_stock");

    const reservedPhones = phones.filter(
        (phone) => phone.status === "reserved",
    );

    const repairPhones = phones.filter((phone) => phone.status === "repair");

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
                    icon={Smartphone}
                    title="Téléphones"
                    description="Gestion des téléphones sérialisés"
                    buttonText="+ Ajouter"
                    buttonHref="/phones/create"
                    showButton={canCreatePhone}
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
                        title="Téléphones"
                        value={phones.length}
                        icon={Smartphone}
                        color="blue"
                    />


                    <StatCard
                        title="En stock"
                        value={stockPhones.length}
                        icon={PackageSearch}
                        color="green"
                    />

                    <StatCard
                        title="Réservés"
                        value={reservedPhones.length}
                        icon={Hash}
                        color="yellow"
                    />

                    <StatCard
                        title="En réparation"
                        value={repairPhones.length}
                        icon={Wrench}
                        color="orange"
                    />

                    <StatCard
                        title="Vendus"
                        value={soldPhones.length}
                        icon={ShieldCheck}
                        color="red"
                    />
                </div>
                <div className="max-w-xl">
                    <SearchInput
                        value={search}
                        onChange={setSearch}
                        onClear={clearSearch}
                        placeholder="Rechercher un IMEI, une référence ou un modèle..."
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
                                width: "18%",
                            },
                            {
                                key: "model",
                                label: "Modèle",
                                width: "16%",
                            },
                            {
                                key: "imei",
                                label: "IMEI",
                                width: "22%",
                            },
                            {
                                key: "reference",
                                label: "Référence",
                                width: "16%",
                            },
                            {
                                key: "status",
                                label: "Statut",
                                width: "13%",
                            },
                            {
                                key: "actions",
                                label: "Actions",
                                width: "15%",
                                align: "right",
                            },
                        ]}
                        data={filtered}
                        renderRow={(phone) => (
                            <tr
                                key={phone.id}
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
                                    {phone.variant?.product?.brand}
                                </td>

                                {/* Modèle */}

                                <td className="p-5">{phone.variant?.model}</td>

                                {/* IMEI */}

                                <td className="p-5">
                                    <span
                                        className="
                                            font-mono
                                            text-xs

                                            rounded-full

                                            bg-blue-100
                                            dark:bg-blue-900/30

                                            px-3
                                            py-1

                                            text-blue-700
                                            dark:text-blue-400
                                        "
                                    >
                                        {phone.imei}
                                    </span>
                                </td>

                                {/* Référence */}

                                <td className="p-5">{phone.reference_code}</td>

                                {/* Statut */}

                                <td className="p-5">
                                    <StatusBadge status={phone.status} />
                                </td>

                                {/* Actions */}

                                <td className="p-5">
                                    <ButtonGroup>
                                        {canViewPhone && (
                                            <ViewButton
                                                href={`/phones/${phone.id}`}
                                                responsive
                                            />
                                        )}

                                        {canEditPhone && (
                                            <EditButton
                                                href={`/phones/${phone.id}/edit`}
                                                responsive
                                            />
                                        )}

                                        {canDeletePhone && (
                                            <DeleteButton
                                                responsive
                                                onClick={() =>
                                                    deletePhone(phone.id)
                                                }
                                            />
                                        )}
                                    </ButtonGroup>
                                </td>
                            </tr>
                        )}
                        renderMobile={(phone) => (
                            <MobileCard
                                key={phone.id}
                                icon={Smartphone}
                                title={phone.variant?.product?.brand}
                                subtitle={phone.variant?.model}
                                badge={<StatusBadge status={phone.status} />}
                                details={[
                                    {
                                        label: "IMEI",
                                        value: phone.imei,
                                    },
                                    {
                                        label: "Référence",
                                        value: phone.reference_code,
                                    },
                                    {
                                        label: "Couleur",
                                        value: phone.variant?.color ?? "-",
                                    },
                                    {
                                        label: "Stockage",
                                        value: phone.variant?.storage
                                            ? `${phone.variant.storage} Go`
                                            : "-",
                                    },
                                    {
                                        label: "État",
                                        value: phone.condition ?? "-",
                                    },
                                ]}
                                actions={[
                                    <ButtonGroup
                                        key="actions"
                                        className="justify-start"
                                    >
                                        {canViewPhone && (
                                            <ViewButton
                                                key="view"
                                                href={`/phones/${phone.id}`}
                                                compact
                                            />
                                        )}

                                        {canEditPhone && (
                                            <EditButton
                                                key="edit"
                                                href={`/phones/${phone.id}/edit`}
                                                compact
                                            />
                                        )}

                                        {canDeletePhone && (
                                            <DeleteButton
                                                key="delete"
                                                compact
                                                onClick={() =>
                                                    deletePhone(phone.id)
                                                }
                                            />
                                        )}
                                    </ButtonGroup>,
                                ]}
                            />
                        )}
                        emptyState={
                            <EmptyState
                                icon={Smartphone}
                                title="Aucun téléphone"
                                description="Aucun téléphone ne correspond à votre recherche."
                                actionText={
                                    canCreatePhone
                                        ? "Ajouter un téléphone"
                                        : undefined
                                }
                                actionHref={
                                    canCreatePhone
                                        ? "/phones/create"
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
