import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Link, router } from "@inertiajs/react";

export default function SalesIndex({ sales, clients, filters }) {
    function filter(e) {
        router.get("/invoices", {
            client_id: e.target.value,
        });
    }

    return (
        <AuthenticatedLayout>
            <div className="p-6">
                <h1 className="text-xl font-bold mb-4">Historique Factures</h1>

                {/* 🔥 filtre client */}
                <select
                    onChange={filter}
                    defaultValue={filters.client_id || ""}
                    className="border p-2 mb-4"
                >
                    <option value="">Tous les clients</option>

                    {clients.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.name} ({c.phone})
                        </option>
                    ))}
                </select>

                {/* 🔥 table */}
                <table className="w-full bg-white shadow rounded">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="p-2">Client</th>
                            <th>Total</th>
                            <th>Date</th>
                            <th>Statut Payment</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {sales.map((sale) => (
                            <tr key={sale.id} className="border-t">
                                <td className="p-2">
                                    {sale.client?.name || "Anonyme"}
                                </td>

                                <td>{sale.total}</td>

                                <td>
                                    {new Date(sale.created_at).toLocaleString()}
                                </td>

                                <td>
                                    {sale.payment_status === "paid" &&
                                        "✅ Payé"}
                                    {sale.payment_status === "partial" &&
                                        "⚠️ Partiel"}
                                    {sale.payment_status === "unpaid" &&
                                        "❌ Impayé"}
                                </td>

                                <td>
                                    <Link
                                        href={`/invoices/${sale.id}`}
                                        className="text-blue-500"
                                    >
                                        Voir
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}
