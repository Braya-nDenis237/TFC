import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Tooltip,
    Legend,
} from "chart.js";

import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Tooltip,
    Legend,
);

export default function StockDashboard({
    lowStock = [],
    topProducts = [],
    unsoldProducts = [],
    suggestions = [],
}) {
    // 🔥 TOP PRODUITS BAR
    const topData = {
        labels: topProducts.map((p) => p.variant?.model || "N/A"),
        datasets: [
            {
                label: "Ventes",
                data: topProducts.map((p) => p.sales_count),
                backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"],
            },
        ],
    };

    // 🔥 STOCK FAIBLE DOUGHNUT
    const lowStockData = {
        labels: lowStock.map((i) => i.variant?.model),
        datasets: [
            {
                label: "Stock",
                data: lowStock.map((i) => i.quantity),
                backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"],
            },
        ],
    };
    return (
        <AuthenticatedLayout>
            <div className="p-6">
                <h2 className="text-xl font-bold mb-4">
                    Dashboard Stock Intelligent
                </h2>

                {/* STOCK FAIBLE */}
                <div className="mb-6">
                    <h3 className="font-bold text-red-500">
                        Produits en rupture
                    </h3>

                    {lowStock.map((item) => (
                        <div key={item.id}>
                            {item.variant.product.brand} {item.variant.model} -{" "}
                            {item.quantity}
                        </div>
                    ))}
                </div>

                {/* TOP PRODUITS */}
                <div className="mb-6">
                    <h3 className="font-bold">Top produits vendus</h3>

                    {topProducts.map((item) => (
                        <div key={item.variant_id}>
                            Produit ID: {item.variant_id} - Ventes: {item.total}
                        </div>
                    ))}
                </div>

                {/* PRODUITS NON VENDUS */}
                <div>
                    <h3 className="font-bold text-yellow-500">
                        Produits jamais vendus
                    </h3>

                    {unsoldProducts.map((p) => (
                        <div key={p.id}>{p.model}</div>
                    ))}
                </div>
            </div>
            <div className="p-6">
                <h2 className="font-bold text-xl mb-4">
                    Suggestions de commande
                </h2>

                {suggestions.map((s, i) => (
                    <div key={i} className="border p-3 mb-2">
                        <p>{s.product}</p>
                        <p>Stock actuel: {s.current}</p>
                        <p>Ventes: {s.sold}</p>

                        <p className="text-green-600">
                            Commander: {s.suggested}
                        </p>
                    </div>
                ))}
            </div>
            <div className="grid md:grid-cols-2 gap-6">
                {/* 📊 TOP PRODUITS */}
                <div className="bg-white p-4 rounded shadow">
                    <h3 className="font-bold mb-3">🔥 Top ventes</h3>
                    <Bar data={topData} />
                </div>

                {/* 🔴 STOCK FAIBLE */}
                <div className="bg-white p-4 rounded shadow">
                    <h3 className="font-bold mb-3">⚠ Stock critique</h3>
                    <Doughnut data={lowStockData} />
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
