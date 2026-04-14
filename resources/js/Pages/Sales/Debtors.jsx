import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Link } from "@inertiajs/react";

export default function Debtors({ clients }) {
    return (
        <AuthenticatedLayout>
            <div className="p-6">
                <h1 className="text-xl font-bold mb-4">💰 Clients débiteurs</h1>

                <table className="w-full bg-white shadow rounded">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="p-2">Nom</th>
                            <th>Téléphone</th>
                            <th>Dette</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {clients.map((c) => (
                            <tr key={c.id} className="border-t">
                                <td className="p-2">{c.name}</td>
                                <td>{c.phone}</td>

                                <td className="text-red-600 font-bold">
                                    {c.total_debt}
                                </td>

                                <td>
                                    <button
                                        onClick={() =>
                                            window.open(
                                                `/sales/${sale.id}/invoice`,
                                                "_blank",
                                            )
                                        }
                                        className="bg-blue-500 text-white px-3 py-1 rounded"
                                    >
                                        📄 Voir facture
                                    </button>
                                    <Link
                                        href={`/clients/${c.id}/debts`}
                                        className="text-blue-500"
                                    >
                                        Voir détails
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
