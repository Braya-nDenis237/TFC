import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import {
    Chart as ChartJS,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend,
    BarElement,
} from "chart.js";
import { router } from "@inertiajs/react";
import { Line, Bar } from "react-chartjs-2";

ChartJS.register(
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend,
    BarElement,
);

export default function StatsIndex({
    totalRevenue = 0,
    totalSales = 0,
    salesPerDay = [],
    salesByUser = [],
    filters = {},
}) {
    const labels = salesPerDay.map((item) => item.date);

    const today = salesPerDay[salesPerDay.length - 1];

    const bestSeller = salesByUser.length
        ? salesByUser.reduce((max, item) =>
              item.total > max.total ? item : max,
          )
        : null;

    const data = {
        labels,
        datasets: [
            {
                label: "CA",
                data: salesPerDay.map((item) => item.total),
            },
            {
                label: "Ventes",
                data: salesPerDay.map((item) => item.count),
            },
        ],
    };

    const userData = {
        labels: salesByUser.map((item) => item.user?.name || "N/A"),
        datasets: [
            {
                label: "CA vendeur",
                data: salesByUser.map((item) => item.total),
            },
        ],
    };

    function filter(period) {
        router.get("/stats", { period }, { preserveState: true });
    }

    const current = filters.period;

    return (
        <AuthenticatedLayout>
            <div className="p-6 space-y-6">
                <h2 className="text-2xl font-bold">
                    📊 Dashboard Statistiques
                </h2>

                {/* 🔥 FILTRES */}
                <div className="space-x-2">
                    {["today", "week", "month"].map((p) => (
                        <button
                            key={p}
                            onClick={() => filter(p)}
                            className={`px-3 py-1 rounded text-white ${
                                current === p ? "bg-green-600" : "bg-blue-500"
                            }`}
                        >
                            {p}
                        </button>
                    ))}
                </div>

                {/* 🔥 KPI */}
                <div className="grid md:grid-cols-4 gap-4">
                    <div className="bg-green-100 p-4 rounded shadow">
                        <p>CA</p>
                        <h3 className="text-xl font-bold">{totalRevenue}</h3>
                    </div>

                    <div className="bg-blue-100 p-4 rounded shadow">
                        <p>Ventes</p>
                        <h3 className="text-xl font-bold">{totalSales}</h3>
                    </div>

                    <div className="bg-yellow-100 p-4 rounded shadow">
                        <p>Aujourd’hui</p>
                        <h3>{today?.total || 0}</h3>
                    </div>

                    <div className="bg-purple-100 p-4 rounded shadow">
                        <p>Top vendeur</p>
                        <h3>{bestSeller?.user?.name || "-"}</h3>
                    </div>
                </div>

                {/* 📈 GRAPH */}
                <div className="bg-white p-4 rounded shadow">
                    <h3 className="font-bold mb-2">📈 Évolution</h3>
                    <Line data={data} />
                </div>

                {/* 📊 VENDEURS */}
                <div className="bg-white p-4 rounded shadow">
                    <h3 className="font-bold mb-2">👤 Performance vendeurs</h3>
                    <Bar data={userData} />
                </div>

                {/* 📋 TABLE */}
                <div className="bg-white p-4 rounded shadow">
                    <h3 className="font-bold mb-2">📋 Détails vendeurs</h3>
                    <table className="w-full">
                        <thead>
                            <tr>
                                <th>Nom</th>
                                <th>Ventes</th>
                                <th>Total</th>
                            </tr>
                        </thead>

                        <tbody>
                            {salesByUser.map((item) => (
                                <tr key={item.user_id}>
                                    <td>{item.user?.name}</td>
                                    <td>{item.count}</td>
                                    <td>{item.total}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
