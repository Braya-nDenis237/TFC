import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Link } from "@inertiajs/react";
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
} from "lucide-react";

export default function Index({ arrivals }) {
    return (
        <AuthenticatedLayout>
            <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                    <h1
                        className="text-gray-800
                                dark:text-white
                                text-3xl font-bold"
                    >
                        <Package />
                        Arrivages
                    </h1>

                    <Link
                        href="/arrivals/create"
                        className="
                            bg-blue-600
                            text-white
                            px-5
                            py-3
                            rounded-2xl
                        "
                    >
                        + Nouvel arrivage
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div
                        className=" text-gray-800
                                dark:text-white rounded-2xl p-4"
                    >
                        <p>Total arrivages</p>
                        <h2 className="text-2xl font-bold">
                            {arrivals.length}
                        </h2>
                    </div>

                    <div
                        className="text-gray-800
                                dark:text-white rounded-2xl p-4"
                    >
                        <p>Téléphones reçus</p>
                        <h2 className="text-2xl font-bold">
                            {arrivals.reduce(
                                (sum, a) => sum + (a.phones_count || 0),
                                0,
                            )}
                        </h2>
                    </div>
                </div>

                <div
                    className="text-gray-800
                                dark:text-white rounded-3xl shadow-sm overflow-hidden"
                >
                    <table className="w-full">
                        <thead>
                            <tr className="border-b">
                                <th className="p-4 text-left">Référence</th>

                                {/* <th className="p-4 text-left">Fournisseur</th> */}

                                <th className="p-4 text-left">Date</th>

                                <th className="p-4 text-left">Note</th>
                            </tr>
                        </thead>

                        <tbody>
                            {arrivals.map((arrival) => (
                                <tr key={arrival.id} className="border-b">
                                    <td>
                                        <Link
                                            href={`/arrivals/${arrival.id}`}
                                            className="
            text-blue-600
            font-semibold
        "
                                        >
                                            {arrival.reference}
                                        </Link>
                                    </td>

                                    {/* <td className="p-4">{arrival.supplier}</td> */}

                                    <td className="p-4">
                                        {arrival.arrival_date}
                                    </td>

                                    <td className="p-4">{arrival.notes}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
