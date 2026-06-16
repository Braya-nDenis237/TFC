import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Link } from "@inertiajs/react";
import { Smartphone } from "lucide-react";

export default function Index({ movements }) {
    return (
        <AuthenticatedLayout>
            <div className="p-6">
                <h1 className="text-3xl font-bold mb-6">
                    <Smartphone /> Historique Téléphones
                </h1>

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

                                <th className="p-4 text-left">Téléphone</th>

                                <th className="p-4 text-left">IMEI</th>

                                <th className="p-4 text-left">Utilisateur</th>
                            </tr>
                        </thead>

                        <tbody>
                            {movements.data.map((movement) => (
                                <tr key={movement.id} className="border-b">
                                    <td className="p-4">
                                        {new Date(
                                            movement.created_at,
                                        ).toLocaleString()}
                                    </td>

                                    <td className="p-4">{movement.type}</td>

                                    <td className="p-4">
                                        {
                                            movement.phone?.variant?.product
                                                ?.brand
                                        }{" "}
                                        {movement.phone?.variant?.model}
                                    </td>

                                    <td className="p-4">
                                        {movement.phone?.imei}
                                        <Link
                                            href={`/phones/${movement.phone?.id}`}
                                        >
                                            {movement.phone?.imei}
                                        </Link>
                                    </td>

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
