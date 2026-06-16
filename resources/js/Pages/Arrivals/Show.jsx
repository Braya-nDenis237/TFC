import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Link } from "@inertiajs/react";
import { useState } from "react";
import PageHeader from "@/Components/PageHeader";
import {
    DollarSign,
    Wrench,
    Package,
    Store,
    ShieldCheck,
    ShoppingCart,
    Smartphone,
    Truck,
    Tags,
    BarChart3,
} from "lucide-react";

export default function Show({ arrival, summary = [] }) {
    const [search, setSearch] = useState("");

    const totalPhones = arrival.phones.length;

    const soldPhones = arrival.phones.filter((p) => p.status === "sold").length;

    const reservedPhones = arrival.phones.filter(
        (p) => p.status === "reserved",
    ).length;

    const stockPhones = arrival.phones.filter(
        (p) => p.status === "available",
    ).length;

    const purchaseValue = arrival.phones.reduce(
        (sum, p) => sum + Number(p.purchase_price || 0),
        0,
    );

    const saleValue = arrival.phones.reduce(
        (sum, p) => sum + Number(p.sale_price || 0),
        0,
    );

    const filteredPhones = arrival.phones.filter((phone) =>
        phone.imei?.toLowerCase().includes(search.toLowerCase()),
    );

    return (
        <AuthenticatedLayout>
            <div className="p-6">
                <PageHeader
                    title={arrival.reference}
                    backUrl="/arrivals"
                    breadcrumbs={[
                        {
                            label: "Arrivages",
                            href: "/arrivals",
                        },
                        {
                            label: "Détails",
                        },
                    ]}
                />
                {/* HEADER */}
                <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
                    <div>
                        {/* <h1 className="text-3xl font-bold">
                            📦 {arrival.reference}
                        </h1> */}

                        <p className="text-gray-500 dark:text-gray-400">
                            Fournisseur : {arrival.supplier}
                        </p>

                        <p className="text-gray-500 dark:text-gray-400">
                            Date : {arrival.arrival_date}
                        </p>
                    </div>

                    <div className="flex gap-3">
                        <Link
                            href={`/phones/create?arrival=${arrival.id}`}
                            className="
                                bg-blue-600
                                hover:bg-blue-700
                                text-white
                                px-5
                                py-3
                                rounded-2xl
                            "
                        >
                            + Ajouter téléphone
                        </Link>

                        <Link
                            href="/phone-inventory"
                            className="
                                bg-gray-700
                                hover:bg-gray-800
                                text-white
                                px-5
                                py-3
                                rounded-2xl
                            "
                        >
                            <BarChart3 />
                            Inventaire
                        </Link>
                    </div>
                </div>

                {/* KPI */}
                <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-6">
                    <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm">
                        <p>Total</p>

                        <h2 className="text-3xl font-bold">{totalPhones}</h2>
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm">
                        <p>En stock</p>

                        <h2 className="text-3xl font-bold text-blue-600">
                            {stockPhones}
                        </h2>
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm">
                        <p>Vendus</p>

                        <h2 className="text-3xl font-bold text-green-600">
                            {soldPhones}
                        </h2>
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm">
                        <p>Réservés</p>

                        <h2 className="text-3xl font-bold text-yellow-500">
                            {reservedPhones}
                        </h2>
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm">
                        <p>Valeur achat</p>

                        <h2 className="font-bold text-lg">
                            {purchaseValue.toLocaleString()} FCFA
                        </h2>
                    </div>

                    <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm">
                        <p>Valeur vente</p>

                        <h2 className="font-bold text-lg text-green-600">
                            {saleValue.toLocaleString()} FCFA
                        </h2>
                    </div>
                </div>

                {/* RESUME */}
                <div
                    className="
                        bg-white
                        dark:bg-gray-900
                        rounded-3xl
                        p-6
                        shadow-sm
                        mb-6
                    "
                >
                    <h2 className="text-xl font-bold mb-4">
                        <BarChart3 />
                        Résumé par modèle
                    </h2>

                    <div className="space-y-3">
                        {summary.map((item, index) => (
                            <div
                                key={index}
                                className="
                                    flex
                                    justify-between
                                    items-center
                                    border-b
                                    border-gray-200
                                    dark:border-gray-700
                                    py-2
                                "
                            >
                                <span>{item.label}</span>

                                <span
                                    className="
                                        bg-blue-600
                                        text-white
                                        px-3
                                        py-1
                                        rounded-full
                                        text-sm
                                    "
                                >
                                    {item.quantity}
                                </span>
                            </div>
                        ))}

                        {summary.length === 0 && (
                            <p className="text-gray-500">Aucun téléphone.</p>
                        )}
                    </div>
                </div>

                {/* TELEPHONES */}
                <div
                    className="
                        bg-white
                        dark:bg-gray-900
                        rounded-3xl
                        p-6
                        shadow-sm
                    "
                >
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="font-bold text-xl">
                            <Smartphone /> Téléphones
                        </h2>

                        <input
                            type="text"
                            placeholder="🔍 Rechercher IMEI..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="
                                border
                                border-gray-300
                                dark:border-gray-700
                                bg-white
                                dark:bg-gray-800
                                dark:text-white
                                rounded-2xl
                                px-4
                                py-2
                            "
                        />
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b">
                                    <th className="text-left p-3">Marque</th>

                                    <th className="text-left p-3">Modèle</th>

                                    <th className="text-left p-3">Couleur</th>

                                    <th className="text-left p-3">Stockage</th>

                                    <th className="text-left p-3">IMEI</th>

                                    <th className="text-left p-3">Statut</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredPhones.map((phone) => (
                                    <tr key={phone.id} className="border-t">
                                        <td className="p-3">
                                            {phone.variant?.product?.brand}
                                        </td>

                                        <td className="p-3">
                                            {phone.variant?.model}
                                        </td>

                                        <td className="p-3">
                                            {phone.variant?.color}
                                        </td>

                                        <td className="p-3">
                                            {phone.variant?.storage}
                                            GB
                                        </td>

                                        <td className="p-3 font-mono">
                                            <Link href={`/phones/${phone.id}`}>
                                                {phone.imei}
                                            </Link>
                                        </td>

                                        <td className="p-3">
                                            <span
                                                className={`
                                                    px-3
                                                    py-1
                                                    rounded-full
                                                    text-xs
                                                    font-semibold
                                                    ${
                                                        phone.status === "sold"
                                                            ? "bg-green-100 text-green-700"
                                                            : phone.status ===
                                                                "reserved"
                                                              ? "bg-yellow-100 text-yellow-700"
                                                              : "bg-blue-100 text-blue-700"
                                                    }
                                                `}
                                            >
                                                {phone.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {filteredPhones.length === 0 && (
                            <div className="text-center py-8 text-gray-500">
                                Aucun téléphone trouvé
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
