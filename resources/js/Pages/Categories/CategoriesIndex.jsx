// import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
// import { Link } from "@inertiajs/react";

// export default function CategoriesIndex({ categories }) {
//     return (
//         <AuthenticatedLayout>
//             <div className="p-6">
//                 <Link
//                     href="/categories/create"
//                     className="bg-blue-500 text-white px-4 py-2 rounded"
//                 >
//                     Add Category
//                 </Link>

//                 <table className="mt-6 w-full">
//                     <thead>
//                         <tr>
//                             <th>Name</th>
//                             <th>Serialized</th>
//                             <th>Actions</th>
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {categories.map((category) => (
//                             <tr key={category.id}>
//                                 <td>{category.name}</td>

//                                 <td>
//                                     {category.is_serialized ? "Oui" : "Non"}
//                                 </td>

//                                 <td>
//                                     <Link
//                                         href={`/categories/${category.id}/edit`}
//                                         className="text-blue-500"
//                                     >
//                                         Edit
//                                     </Link>

//                                     <Link
//                                         method="delete"
//                                         href={`/categories/${category.id}`}
//                                         as="button"
//                                         className="text-red-500 ml-4"
//                                     >
//                                         Delete
//                                     </Link>
//                                 </td>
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
import { useState } from "react";

export default function CategoriesIndex({ categories = [] }) {
    const [search, setSearch] = useState("");

    const filtered = categories.filter((cat) =>
        cat.name.toLowerCase().includes(search.toLowerCase()),
    );

    function deleteCategory(id) {
        if (confirm("Supprimer cette catégorie ?")) {
            router.delete(`/categories/${id}`);
        }
    }

    function badge(serialized) {
        return serialized ? (
            <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
                ✔ IMEI
            </span>
        ) : (
            <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                Standard
            </span>
        );
    }

    return (
        <AuthenticatedLayout>
            <div className="p-6 space-y-4">
                {/* HEADER */}
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">🏷 Catégories</h1>

                    <Link
                        href="/categories/create"
                        className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
                    >
                        + Ajouter
                    </Link>
                </div>

                {/* SEARCH */}
                <input
                    type="text"
                    placeholder="Rechercher une catégorie..."
                    className="w-full border rounded p-2"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                {/* TABLE */}
                <div className="bg-white shadow rounded-lg overflow-hidden">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-100 text-left">
                            <tr>
                                <th className="p-3">Nom</th>
                                <th className="p-3">Type</th>
                                <th className="p-3 text-right">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filtered.map((category) => (
                                <tr
                                    key={category.id}
                                    className="border-t hover:bg-gray-50"
                                >
                                    <td className="p-3 font-medium">
                                        {category.name}
                                    </td>

                                    <td className="p-3">
                                        {badge(category.is_serialized)}
                                    </td>

                                    <td className="p-3 text-right space-x-2">
                                        <Link
                                            href={`/categories/${category.id}/edit`}
                                            className="px-3 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            onClick={() =>
                                                deleteCategory(category.id)
                                            }
                                            className="px-3 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* EMPTY STATE */}
                    {filtered.length === 0 && (
                        <div className="p-4 text-center text-gray-500">
                            Aucune catégorie trouvée
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
