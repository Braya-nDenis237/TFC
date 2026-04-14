// import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
// import { Link } from "@inertiajs/react";

// export default function VariantsIndex({ variants }) {
//     return (
//         <AuthenticatedLayout>
//             <div className="p-6">
//                 <Link
//                     href="/variants/create"
//                     className="bg-blue-500 text-white px-4 py-2"
//                 >
//                     Add Variant
//                 </Link>

//                 <table className="mt-6 w-full">
//                     <thead>
//                         <tr>
//                             <th>Brand</th>
//                             <th>Model</th>
//                             <th>Color</th>
//                             <th>Storage</th>
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {variants.map((v) => (
//                             <tr key={v.id}>
//                                 <td>{v.product.brand}</td>
//                                 <td>{v.model}</td>
//                                 <td>{v.color}</td>
//                                 <td>{v.storage}</td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </AuthenticatedLayout>
//     );
// }

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Link } from "@inertiajs/react";
import { useState } from "react";

export default function VariantsIndex({ variants = [] }) {
    const [search, setSearch] = useState("");

    const filtered = variants.filter(
        (v) =>
            v.product?.brand?.toLowerCase().includes(search.toLowerCase()) ||
            v.model?.toLowerCase().includes(search.toLowerCase()) ||
            v.color?.toLowerCase().includes(search.toLowerCase()),
    );

    return (
        <AuthenticatedLayout>
            <div className="p-6 space-y-4">
                {/* HEADER */}
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">📱 Variants</h1>

                    <Link
                        href="/variants/create"
                        className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
                    >
                        + Ajouter
                    </Link>
                </div>

                {/* SEARCH */}
                <input
                    type="text"
                    placeholder="Rechercher (marque, modèle, couleur...)"
                    className="w-full border rounded p-2"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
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
                            </tr>
                        </thead>

                        <tbody>
                            {filtered.map((v) => (
                                <tr
                                    key={v.id}
                                    className="border-t hover:bg-gray-50"
                                >
                                    <td className="p-3 font-medium">
                                        {v.product?.brand}
                                    </td>

                                    <td className="p-3">{v.model}</td>

                                    <td className="p-3">
                                        <span className="px-2 py-1 bg-gray-100 rounded text-xs">
                                            {v.color}
                                        </span>
                                    </td>

                                    <td className="p-3">
                                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                                            {v.storage} GB
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* EMPTY STATE */}
                    {filtered.length === 0 && (
                        <div className="p-4 text-center text-gray-500">
                            Aucun variant trouvé
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
