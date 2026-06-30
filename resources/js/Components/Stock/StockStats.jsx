import StatCard from "@/Components/StatCard";

import {
    Boxes,
    CheckCircle2,
    TriangleAlert,
    XCircle,
    BadgeDollarSign,
} from "lucide-react";

export default function StockStats({ variants = [] }) {
    const totalVariants = variants.length;

    const available = variants.filter(
        (v) => (v.stock?.quantity || 0) > (v.stock?.min_stock || 5),
    ).length;

    const lowStock = variants.filter((v) => {
        const qty = v.stock?.quantity || 0;
        const min = v.stock?.min_stock || 5;

        return qty > 0 && qty <= min;
    }).length;

    const outOfStock = variants.filter(
        (v) => (v.stock?.quantity || 0) === 0,
    ).length;

    const stockValue = variants.reduce((sum, v) => {
        const qty = v.stock?.quantity || 0;
        const price = Number(v.purchase_price || 0);

        return sum + qty * price;
    }, 0);

    return (
        <div
            className="
                grid
                grid-cols-1
                md:grid-cols-2
                lg:grid-cols-3
                gap-4
            "
        >
            <StatCard
                title="Variants"
                value={totalVariants}
                icon={Boxes}
                color="blue"
            />

            <StatCard
                title="Disponible"
                value={available}
                icon={CheckCircle2}
                color="green"
            />

            <StatCard
                title="Stock faible"
                value={lowStock}
                icon={TriangleAlert}
                color="yellow"
            />

            <StatCard
                title="Rupture"
                value={outOfStock}
                icon={XCircle}
                color="red"
            />

            <StatCard
                title="Valeur stock"
                value={stockValue}
                formatValue={(v) => `${v.toLocaleString()} FCFA`}
                icon={BadgeDollarSign}
                color="orange"
            />
        </div>
    );
}
