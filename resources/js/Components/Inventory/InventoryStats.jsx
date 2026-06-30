import {
    Smartphone,
    ShoppingCart,
    Bookmark,
    Wrench,
    DollarSign,
    TrendingUp,
} from "lucide-react";

import StatCard from "@/Components/StatCard";

export default function InventoryStats({
    totalPhones,
    soldPhones,
    reservedPhones,
    repairPhones,
    purchaseValue,
    saleValue,
    potentialProfit,
}) {
    return (
        <div
            className="
                grid
                grid-cols-1
                sm:grid-cols-2
                xl:grid-cols-3
                2xl:grid-cols-6

                gap-6
            "
        >
            <StatCard
                title="Téléphones"
                value={totalPhones}
                icon={Smartphone}
                color="blue"
            />

            <StatCard
                title="Vendus"
                value={soldPhones}
                icon={ShoppingCart}
                color="green"
            />

            <StatCard
                title="Réservés"
                value={reservedPhones}
                icon={Bookmark}
                color="yellow"
            />

            <StatCard
                title="En réparation"
                value={repairPhones}
                icon={Wrench}
                color="orange"
            />

            <StatCard
                title="Valeur achat"
                value={purchaseValue}
                icon={DollarSign}
                color="blue"
            />

            <StatCard
                title="Marge potentielle"
                value={potentialProfit}
                icon={TrendingUp}
                color="green"
            />
        </div>
    );
}
