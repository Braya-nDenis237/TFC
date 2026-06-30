// import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
// import { Link } from "@inertiajs/react";
// import {
//     DollarSign,
//     Wrench,
//     Package,
//     Store,
//     ShieldCheck,
//     ShoppingCart,
//     Smartphone,
//     Truck,
//     Tags,
// } from "lucide-react";

// export default function Index({ arrivals }) {
//     return (
//         <AuthenticatedLayout>
//             <div className="p-6">
//                 <div className="flex justify-between items-center mb-6">
//                     <h1
//                         className="text-gray-800
//                                 dark:text-white
//                                 text-3xl font-bold"
//                     >
//                         <Package />
//                         Arrivages
//                     </h1>

//                     <Link
//                         href="/arrivals/create"
//                         className="
//                             bg-blue-600
//                             text-white
//                             px-5
//                             py-3
//                             rounded-2xl
//                         "
//                     >
//                         + Nouvel arrivage
//                     </Link>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
//                     <div
//                         className=" text-gray-800
//                                 dark:text-white rounded-2xl p-4"
//                     >
//                         <p>Total arrivages</p>
//                         <h2 className="text-2xl font-bold">
//                             {arrivals.length}
//                         </h2>
//                     </div>

//                     <div
//                         className="text-gray-800
//                                 dark:text-white rounded-2xl p-4"
//                     >
//                         <p>Téléphones reçus</p>
//                         <h2 className="text-2xl font-bold">
//                             {arrivals.reduce(
//                                 (sum, a) => sum + (a.phones_count || 0),
//                                 0,
//                             )}
//                         </h2>
//                     </div>
//                 </div>

//                 <div
//                     className="text-gray-800
//                                 dark:text-white rounded-3xl shadow-sm overflow-hidden"
//                 >
//                     <table className="w-full">
//                         <thead>
//                             <tr className="border-b">
//                                 <th className="p-4 text-left">Référence</th>

//                                 {/* <th className="p-4 text-left">Fournisseur</th> */}

//                                 <th className="p-4 text-left">Date</th>

//                                 <th className="p-4 text-left">Note</th>
//                             </tr>
//                         </thead>

//                         <tbody>
//                             {arrivals.map((arrival) => (
//                                 <tr key={arrival.id} className="border-b">
//                                     <td>
//                                         <Link
//                                             href={`/arrivals/${arrival.id}`}
//                                             className="
//             text-blue-600
//             font-semibold
//         "
//                                         >
//                                             {arrival.reference}
//                                         </Link>
//                                     </td>

//                                     {/* <td className="p-4">{arrival.supplier}</td> */}

//                                     <td className="p-4">
//                                         {arrival.arrival_date}
//                                     </td>

//                                     <td className="p-4">{arrival.notes}</td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//             </div>
//         </AuthenticatedLayout>
//     );
// }

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

import { router } from "@inertiajs/react";
import { Package } from "lucide-react";

import PageHeader from "@/Components/DataDisplay/PageHeader";
import SearchInput from "@/Components/DataDisplay/SearchInput";
import MobileCard from "@/Components/DataDisplay/MobileCard";

import DataTable from "@/Components/DataDisplay/DataTable";
import EmptyState from "@/Components/DataDisplay/DataTable/EmptyState";

import ViewButton from "@/Components/Buttons/ViewButton";
import EditButton from "@/Components/Buttons/EditButton";
import DeleteButton from "@/Components/Buttons/DeleteButton";
import ButtonGroup from "@/Components/Buttons/ButtonGroup";

import useSearch from "@/hooks/useSearch";

import { useConfirm } from "@/Components/UI/ConfirmDialog";

import StatCard from "@/Components/StatCard";

import { Smartphone, DollarSign, Truck } from "lucide-react";

export default function Index({ arrivals = [] }) {
    /*
    |--------------------------------------------------------------------------
    | Hooks
    |--------------------------------------------------------------------------
    */

    const confirm = useConfirm();

    const { search, setSearch, clearSearch, filtered } = useSearch(arrivals, [
        "reference",
        "notes",
    ]);

    /*
    |--------------------------------------------------------------------------
    | Delete
    |--------------------------------------------------------------------------
    */

    async function deleteArrival(id) {
        const ok = await confirm({
            title: "Supprimer l'arrivage ?",
            message: "Cette action est irréversible. Voulez-vous continuer ?",
            confirmText: "Supprimer",
            cancelText: "Annuler",
            variant: "danger",
        });

        if (!ok) return;

        router.delete(`/arrivals/${id}`);
    }

    return (
        <AuthenticatedLayout>
            <div className="space-y-6 p-4 sm:p-6 lg:p-8">
                <PageHeader
                    icon={Package}
                    title="Arrivages"
                    description="Gestion des arrivages de téléphones"
                    buttonText="+ Nouvel arrivage"
                    buttonHref="/arrivals/create"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                    <StatCard
                        title="Total arrivages"
                        value={arrivals.length}
                        icon={Package}
                        color="blue"
                    />

                    <StatCard
                        title="Téléphones reçus"
                        value={arrivals.reduce(
                            (sum, arrival) => sum + (arrival.phones_count || 0),
                            0,
                        )}
                        icon={Smartphone}
                        color="green"
                    />
                    {/* 
                    <StatCard
                        title="Valeur estimée"
                        value={arrivals.reduce(
                            (sum, arrival) => sum + (arrival.total_amount || 0),
                            0,
                        )}
                        icon={DollarSign}
                        color="orange"
                    /> */}

                    <StatCard
                        title="Arrivages du mois"
                        value={
                            arrivals.filter((arrival) => {
                                const date = new Date(arrival.arrival_date);

                                const now = new Date();

                                return (
                                    date.getMonth() === now.getMonth() &&
                                    date.getFullYear() === now.getFullYear()
                                );
                            }).length
                        }
                        icon={Truck}
                        color="yellow"
                    />
                </div>

                <div className="max-w-xl">
                    <SearchInput
                        value={search}
                        onChange={setSearch}
                        onClear={clearSearch}
                        placeholder="Rechercher un arrivage..."
                    />
                </div>

                <div className="rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm overflow-hidden">
                    <DataTable
                        columns={[
                            {
                                key: "reference",
                                label: "Référence",
                                width: "25%",
                            },
                            {
                                key: "arrival_date",
                                label: "Date",
                                width: "20%",
                            },
                            {
                                key: "phones",
                                label: "Téléphones",
                                width: "15%",
                            },
                            {
                                key: "notes",
                                label: "Note",
                                width: "20%",
                            },
                            {
                                key: "actions",
                                label: "Actions",
                                width: "20%",
                                align: "right",
                            },
                        ]}
                        data={filtered}
                        renderRow={(arrival) => (
                            <tr
                                key={arrival.id}
                                className="border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors"
                            >
                                <td className="p-5 font-semibold text-gray-800 dark:text-white">
                                    {arrival.reference}
                                </td>

                                <td className="p-5">{arrival.arrival_date}</td>

                                <td className="p-5">
                                    {arrival.phones_count ?? 0}
                                </td>

                                <td className="p-5">{arrival.notes || "-"}</td>

                                <td className="p-5">
                                    {/* <div className="flex justify-end items-center gap-2"> */}
                                    <ButtonGroup>
                                        <ViewButton
                                            href={`/arrivals/${arrival.id}`}
                                            responsive
                                        />

                                        <EditButton
                                            href={`/arrivals/${arrival.id}/edit`}
                                            responsive
                                        />

                                        <DeleteButton
                                            onClick={() =>
                                                deleteArrival(arrival.id)
                                            }
                                            responsive
                                        />
                                    </ButtonGroup>
                                    {/* </div> */}
                                </td>
                            </tr>
                        )}
                        renderMobile={(arrival) => (
                            <MobileCard
                                key={arrival.id}
                                icon={Package}
                                title={arrival.reference}
                                subtitle={arrival.arrival_date}
                                description={arrival.notes}
                                actions={[
                                    <ButtonGroup>
                                        <ViewButton
                                            key="view"
                                            href={`/arrivals/${arrival.id}`}
                                            compact
                                        />
                                        {/* , */}
                                        <EditButton
                                            key="edit"
                                            href={`/arrivals/${arrival.id}/edit`}
                                            compact
                                        />
                                        {/* , */}
                                        <DeleteButton
                                            key="delete"
                                            onClick={() =>
                                                deleteArrival(arrival.id)
                                            }
                                            compact
                                        />
                                        {/* , */}
                                    </ButtonGroup>,
                                ]}
                            />
                        )}
                        emptyState={
                            <EmptyState
                                icon={Package}
                                title="Aucun arrivage"
                                description="Aucun arrivage ne correspond à votre recherche."
                                actionText="Créer un arrivage"
                                actionHref="/arrivals/create"
                            />
                        }
                    />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
