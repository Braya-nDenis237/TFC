import { useConfirm } from "@/Components/UI/ConfirmDialog";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

import { Tags } from "lucide-react";

import PageHeader from "@/Components/DataDisplay/PageHeader";
import SearchInput from "@/Components/DataDisplay/SearchInput";
import MobileCard from "@/Components/DataDisplay/MobileCard";

import DataTable from "@/Components/DataDisplay/DataTable";
import EmptyState from "@/Components/DataDisplay/DataTable/EmptyState";

import EditButton from "@/Components/Buttons/EditButton";
import DeleteButton from "@/Components/Buttons/DeleteButton";
import ButtonGroup from "@/Components/Buttons/ButtonGroup";

import useSearch from "@/hooks/useSearch";
// import useDelete from "@/hooks/useDelete";
import { router } from "@inertiajs/react";

export default function CategoriesIndex({ categories = [] }) {
    /*
    |--------------------------------------------------------------------------
    | Hooks
    |--------------------------------------------------------------------------
    */
    const confirm = useConfirm();

    // console.log("confirm =", confirm);
    // console.log("CategoriesIndex chargé");
    // console.log("AuthenticatedLayout chargé");

    // const confirm = useConfirm();

    const { search, setSearch, clearSearch, filtered } = useSearch(categories, [
        "name",
    ]);

    async function deleteCategory(id) {
        const ok = await confirm({
            title: "Supprimer la catégorie ?",
            message: "Cette action est irréversible. Voulez-vous continuer ?",
            confirmText: "Supprimer",
            cancelText: "Annuler",
            variant: "danger",
        });

        if (!ok) return;

        router.delete(`/categories/${id}`);
    }
    /*
    |--------------------------------------------------------------------------
    | Badge
    |--------------------------------------------------------------------------
    */

    function CategoryBadge({ serialized }) {
        return serialized ? (
            <span
                className="
                    inline-flex
                    items-center
                    rounded-full

                    bg-green-100
                    dark:bg-green-900/30

                    text-green-700
                    dark:text-green-400

                    px-3
                    py-1

                    text-xs
                    font-semibold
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

                    text-gray-700
                    dark:text-gray-300

                    px-3
                    py-1

                    text-xs
                    font-semibold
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
                    icon={Tags}
                    title="Catégories"
                    description="Gestion des catégories produits"
                    buttonText="+ Ajouter"
                    buttonHref="/categories/create"
                />

                <div className="max-w-xl">
                    <SearchInput
                        value={search}
                        onChange={setSearch}
                        onClear={clearSearch}
                        placeholder="Rechercher une catégorie..."
                    />
                </div>
                {/* Data Table */}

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
                                key: "name",
                                label: "Nom",
                                width: "50%",
                            },
                            {
                                key: "type",
                                label: "Type",
                                width: "25%",
                            },
                            {
                                key: "actions",
                                label: "Actions",
                                width: "25%",
                                align: "right",
                            },
                        ]}
                        data={filtered}
                        renderRow={(category) => (
                            <tr
                                key={category.id}
                                className="
                                    border-b
                                    border-gray-200
                                    dark:border-gray-800

                                    hover:bg-gray-50
                                    dark:hover:bg-gray-800/40

                                    transition-colors
                                "
                            >
                                {/* Nom */}

                                <td
                                    className="
                                        p-5

                                        font-semibold

                                        text-gray-800
                                        dark:text-white
                                    "
                                >
                                    {category.name}
                                </td>

                                {/* Type */}

                                <td className="p-5">
                                    <CategoryBadge
                                        serialized={category.is_serialized}
                                    />
                                </td>

                                {/* Actions */}

                                <td className="p-5">
                                    {/* <div
                                        className="
                                            flex
                                            justify-end
                                            items-center

                                            flex-wrap

                                            gap-2
                                        "
                                    > */}
                                    <ButtonGroup>
                                        <EditButton
                                            href={`/categories/${category.id}/edit`}
                                            responsive
                                        />

                                        <DeleteButton
                                            onClick={() =>
                                                deleteCategory(category.id)
                                            }
                                            responsive
                                        />
                                    </ButtonGroup>
                                    {/* </div> */}
                                </td>
                            </tr>
                        )}
                        renderMobile={(category) => (
                            <MobileCard
                                key={category.id}
                                icon={Tags}
                                title={category.name}
                                badge={
                                    <CategoryBadge
                                        serialized={category.is_serialized}
                                    />
                                }
                                actions={[
                                    <ButtonGroup>
                                        <EditButton
                                            key="edit"
                                            href={`/categories/${category.id}/edit`}
                                            // className="w-full"
                                            compact
                                        />
                                        {/* , */}
                                        <DeleteButton
                                            onClick={() =>
                                                deleteCategory(category.id)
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
                                icon={Tags}
                                title="Aucune catégorie"
                                description="Aucune catégorie ne correspond à votre recherche."
                                actionText="Créer une catégorie"
                                actionHref="/categories/create"
                            />
                        }
                    />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
