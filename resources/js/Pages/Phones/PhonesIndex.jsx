// import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
// import { Link } from "@inertiajs/react";
// import { router } from "@inertiajs/react";

// export default function PhonesIndex({ phones, filters }) {
//     function search(e) {
//         router.get(
//             "/phones",
//             {
//                 search: e.target.value,
//             },
//             {
//                 preserveState: true,
//             },
//         );
//     }
//     return (
//         <AuthenticatedLayout>
//             <div className="p-6">
//                 <h2 className="text-lg font-bold mb-4">Phones Stock</h2>

//                 <Link
//                     href="/phones/create"
//                     className="bg-blue-500 text-white px-4 py-2 rounded"
//                 >
//                     Add Phone
//                 </Link>

//                 <input
//                     type="text"
//                     placeholder="Search IMEI or reference..."
//                     defaultValue={filters.search}
//                     onChange={search}
//                     className="border p-2 mb-4"
//                 />

//                 <table className="mt-6 w-full">
//                     <thead>
//                         <tr>
//                             <th>Brand</th>
//                             <th>Model</th>
//                             <th>Color</th>
//                             <th>Storage</th>
//                             <th>IMEI</th>
//                             <th>Reference</th>
//                             <th>Condition</th>
//                             <th>Status</th>
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {phones.map((phone) => (
//                             <tr key={phone.id}>
//                                 <td>{phone.variant.product.brand}</td>

//                                 <td>{phone.variant.model}</td>

//                                 <td>{phone.variant.color}</td>

//                                 <td>{phone.variant.storage}</td>

//                                 <td>{phone.imei}</td>

//                                 <td>{phone.reference_code}</td>

//                                 <td>{phone.condition}</td>

//                                 <td>{phone.status}</td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </AuthenticatedLayout>
//     );
// }

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Link, router } from "@inertiajs/react";

export default function PhonesIndex({ phones = [], filters = {} }) {
    function search(e) {
        router.get(
            "/phones",
            { search: e.target.value },
            { preserveState: true, replace: true },
        );
    }

    function statusBadge(status) {
        const styles = {
            in_stock: "bg-green-100 text-green-700",
            sold: "bg-red-100 text-red-700",
            reserved: "bg-yellow-100 text-yellow-700",
        };

        return (
            <span
                className={`px-2 py-1 rounded text-xs font-semibold ${styles[status] || "bg-gray-100"}`}
            >
                {status}
            </span>
        );
    }

    return (
        <AuthenticatedLayout>
            <div className="p-6 space-y-4">
                {/* HEADER */}
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">📱 Téléphones</h1>

                    <Link
                        href="/phones/create"
                        className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
                    >
                        + Ajouter
                    </Link>
                </div>

                {/* SEARCH */}
                <input
                    type="text"
                    placeholder="Rechercher IMEI ou référence..."
                    defaultValue={filters.search}
                    onChange={search}
                    className="w-full border rounded p-2"
                />

                {/* TABLE */}
                <div className="bg-white shadow rounded-lg overflow-hidden">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-100 text-left">
                            <tr>
                                <th className="p-3">Marque</th>
                                <th className="p-3">Modèle</th>
                                <th className="p-3">Couleur</th>
                                <th className="p-3">Stockage</th>
                                <th className="p-3">IMEI</th>
                                <th className="p-3">Référence</th>
                                <th className="p-3">État</th>
                                <th className="p-3">Statut</th>
                            </tr>
                        </thead>

                        <tbody>
                            {phones.map((phone) => (
                                <tr
                                    key={phone.id}
                                    className="border-t hover:bg-gray-50"
                                >
                                    <td className="p-3 font-medium">
                                        {phone.variant?.product?.brand}
                                    </td>

                                    <td className="p-3">
                                        {phone.variant?.model}
                                    </td>

                                    <td className="p-3">
                                        {phone.variant?.color}
                                    </td>

                                    <td className="p-3">
                                        {phone.variant?.storage} GB
                                    </td>

                                    <td className="p-3 font-mono text-xs">
                                        {phone.imei}
                                    </td>

                                    <td className="p-3">
                                        {phone.reference_code}
                                    </td>

                                    <td className="p-3">
                                        <span className="bg-gray-100 px-2 py-1 rounded text-xs">
                                            {phone.condition}
                                        </span>
                                    </td>

                                    <td className="p-3">
                                        {statusBadge(phone.status)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* EMPTY STATE */}
                    {phones.length === 0 && (
                        <div className="p-4 text-center text-gray-500">
                            Aucun téléphone trouvé
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
