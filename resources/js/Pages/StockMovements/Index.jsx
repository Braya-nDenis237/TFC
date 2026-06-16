import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { useState } from "react";
import PageHeader from "@/Components/PageHeader";

export default function Index({ movements }) {
    const [search, setSearch] = useState("");

    const filtered = movements.data.filter(
        (movement) =>
            movement.variant?.product?.brand
                ?.toLowerCase()
                .includes(search.toLowerCase()) ||
            movement.variant?.model
                ?.toLowerCase()
                .includes(search.toLowerCase()),
    );

    return (
        <AuthenticatedLayout>
            <div className="p-6">
                <PageHeader
                    title="Historique de Stock Accessoires"
                    backUrl="/stock"
                    breadcrumbs={[
                        {
                            label: "Stock",
                            href: "/stock",
                        },
                        {
                            label: "Historique",
                        },
                    ]}
                />
                <div className="mb-6">
                    {/* <h1 className="text-3xl font-bold">📦 Historique Stock</h1> */}

                    <p className="text-gray-500 mt-1">
                        Entrées et sorties accessoires
                    </p>
                </div>

                <input
                    type="text"
                    placeholder="🔍 Rechercher..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="
                        w-full
                        mb-6
                        border
                        border-gray-300
                        dark:border-gray-700
                        rounded-2xl
                        p-3
                    "
                />

                <div
                    className="
                    bg-white
                    dark:bg-gray-900
                    rounded-3xl
                    shadow-sm
                    overflow-hidden
                "
                >
                    <table className="w-full">
                        <thead>
                            <tr className="border-b">
                                <th className="p-4 text-left">Date</th>

                                <th className="p-4 text-left">Type</th>

                                <th className="p-4 text-left">Produit</th>

                                <th className="p-4 text-left">Quantité</th>

                                <th className="p-4 text-left">Motif</th>

                                <th className="p-4 text-left">Utilisateur</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filtered.map((movement) => (
                                <tr key={movement.id} className="border-b">
                                    <td className="p-4">
                                        {new Date(
                                            movement.created_at,
                                        ).toLocaleString()}
                                    </td>

                                    <td className="p-4">
                                        {movement.type === "in" && (
                                            <span
                                                className="
                                                bg-green-100
                                                text-green-700
                                                px-3
                                                py-1
                                                rounded-full
                                            "
                                            >
                                                Entrée
                                            </span>
                                        )}

                                        {movement.type === "out" && (
                                            <span
                                                className="
                                                bg-red-100
                                                text-red-700
                                                px-3
                                                py-1
                                                rounded-full
                                            "
                                            >
                                                Sortie
                                            </span>
                                        )}
                                    </td>

                                    <td className="p-4">
                                        {movement.variant?.product?.brand}{" "}
                                        {movement.variant?.model}
                                    </td>

                                    <td className="p-4 font-bold">
                                        {movement.quantity}
                                    </td>

                                    <td className="p-4">{movement.reason}</td>

                                    <td className="p-4">
                                        {movement.user?.name}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
