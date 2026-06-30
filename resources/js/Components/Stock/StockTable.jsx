import DataTable from "@/Components/DataDisplay/DataTable";
import EmptyState from "@/Components/DataDisplay/DataTable/EmptyState";
import MobileCard from "@/Components/DataDisplay/MobileCard";

import ButtonGroup from "@/Components/Buttons/ButtonGroup";

import SuccessButton from "@/Components/Buttons/SuccessButton";
import DangerButton from "@/Components/Buttons/DangerButton";
import WarningButton from "@/Components/Buttons/WarningButton";
import OrangeButton from "@/Components/Buttons/OrangeButton";

import StockStatusBadge from "./StockStatusBadge";

import { PackageOpen, Plus, Minus, Activity, UserStar } from "lucide-react";

export default function StockTable({
    variants = [],

    onAdd,
    onRemove,
    onAdjust,
    onDemarchage,
}) {
    return (
        <DataTable
            columns={[
                {
                    key: "product",
                    label: "Produit",
                    width: "35%",
                },
                {
                    key: "category",
                    label: "Catégorie",
                    width: "20%",
                },
                {
                    key: "stock",
                    label: "Stock",
                    width: "10%",
                },
                {
                    key: "status",
                    label: "Statut",
                    width: "15%",
                },
                {
                    key: "actions",
                    label: "Actions",
                    width: "20%",
                    align: "right",
                },
            ]}
            data={variants}
            renderRow={(v) => {
                const qty = v.stock?.quantity || 0;
                const min = v.stock?.min_stock || 5;

                return (
                    <tr
                        key={v.id}
                        className="
                            border-b
                            border-gray-200
                            dark:border-gray-800

                            hover:bg-gray-50
                            dark:hover:bg-gray-800/40

                            transition-colors
                        "
                    >
                        {/* Produit */}

                        <td
                            className="
                                p-5

                                font-semibold

                                text-gray-800
                                dark:text-white
                            "
                        >
                            <div>
                                <p>{v.product.brand}</p>

                                <p
                                    className="
                                        text-sm
                                        font-normal

                                        text-gray-500
                                        dark:text-gray-400
                                    "
                                >
                                    {v.model}
                                </p>
                            </div>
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
                                {v.product.category.name}
                            </span>
                        </td>

                        {/* Stock */}

                        <td
                            className={`
                                p-5
                                font-bold

                                ${
                                    qty <= min
                                        ? "text-red-600 dark:text-red-400"
                                        : "text-green-600 dark:text-green-400"
                                }
                            `}
                        >
                            {qty}
                        </td>

                        {/* Statut */}

                        <td className="p-5">
                            <StockStatusBadge quantity={qty} minStock={min} />
                        </td>

                        {/* Actions */}

                        <td className="p-5">
                            <ButtonGroup>
                                <SuccessButton
                                    responsive
                                    icon={Plus}
                                    onClick={() => onAdd(v)}
                                >
                                    Ajouter
                                </SuccessButton>

                                <DangerButton
                                    responsive
                                    icon={Minus}
                                    onClick={() => onRemove(v)}
                                >
                                    Retirer
                                </DangerButton>

                                <WarningButton
                                    responsive
                                    icon={Activity}
                                    onClick={() => onAdjust(v)}
                                >
                                    Inventaire
                                </WarningButton>

                                <OrangeButton
                                    responsive
                                    icon={UserStar}
                                    onClick={() => onDemarchage(v)}
                                >
                                    Démarcheur
                                </OrangeButton>
                            </ButtonGroup>
                        </td>
                    </tr>
                );
            }}
            renderMobile={(v) => {
                const qty = v.stock?.quantity || 0;
                const min = v.stock?.min_stock || 5;

                return (
                    <MobileCard
                        key={v.id}
                        icon={PackageOpen}
                        title={`${v.product.brand} ${v.model}`}
                        subtitle={v.product.category.name}
                        badge={
                            <div className="space-y-3">
                                <StockStatusBadge
                                    quantity={qty}
                                    minStock={min}
                                />

                                <div
                                    className="
                                        flex
                                        items-center
                                        justify-between

                                        rounded-xl

                                        bg-gray-100
                                        dark:bg-gray-800

                                        px-4
                                        py-3
                                    "
                                >
                                    <span
                                        className="
                                            text-sm
                                            text-gray-500
                                            dark:text-gray-400
                                        "
                                    >
                                        Stock disponible
                                    </span>

                                    <span
                                        className={`
                                            font-bold

                                            ${
                                                qty <= min
                                                    ? "text-red-600 dark:text-red-400"
                                                    : "text-green-600 dark:text-green-400"
                                            }
                                        `}
                                    >
                                        {qty}
                                    </span>
                                </div>
                            </div>
                        }
                        actions={[
                            <ButtonGroup key="actions">
                                <SuccessButton
                                    responsive
                                    icon={Plus}
                                    onClick={() => onAdd(v)}
                                >
                                    Ajouter
                                </SuccessButton>

                                <DangerButton
                                    responsive
                                    icon={Minus}
                                    onClick={() => onRemove(v)}
                                >
                                    Retirer
                                </DangerButton>

                                <WarningButton
                                    responsive
                                    icon={Activity}
                                    onClick={() => onAdjust(v)}
                                >
                                    Inventaire
                                </WarningButton>

                                <OrangeButton
                                    responsive
                                    icon={UserStar}
                                    onClick={() => onDemarchage(v)}
                                >
                                    Démarcheur
                                </OrangeButton>
                            </ButtonGroup>,
                        ]}
                    />
                );
            }}
            emptyState={
                <EmptyState
                    icon={PackageOpen}
                    title="Aucun stock"
                    description="Aucun produit n'est disponible dans le stock."
                />
            }
        />
    );
}
