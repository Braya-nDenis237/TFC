// import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
// import { Link } from "@inertiajs/react";

// export default function ProductsIndex({ products }) {
//     return (
//         <AuthenticatedLayout>
//             <div className="p-6">
//                 <Link
//                     href="/products/create"
//                     className="bg-blue-500 text-white px-4 py-2 rounded"
//                 >
//                     Add Product
//                 </Link>

//                 <table className="mt-6 w-full">
//                     <thead>
//                         <tr>
//                             <th>Brand</th>
//                             <th>Category</th>
//                             <th>Actions</th>
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {products.map((product) => (
//                             <tr key={product.id}>
//                                 <td>{product.brand}</td>
//                                 <td>{product.category.name}</td>

//                                 <td>
//                                     <Link
//                                         href={`/products/${product.id}/edit`}
//                                         className="text-blue-500"
//                                     >
//                                         Edit
//                                     </Link>

//                                     <Link
//                                         method="delete"
//                                         href={`/products/${product.id}`}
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

export default function ProductsIndex({ products }) {
    const [search, setSearch] = useState("");

    const filteredProducts = products.filter(
        (product) =>
            product.brand.toLowerCase().includes(search.toLowerCase()) ||
            product.category?.name
                ?.toLowerCase()
                .includes(search.toLowerCase()),
    );

    function deleteProduct(id) {
        if (confirm("Supprimer ce produit ?")) {
            router.delete(`/products/${id}`);
        }
    }

    return (
        <AuthenticatedLayout>
            <div className="p-6 space-y-4">
                {/* HEADER */}
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">📦 Produits</h1>

                    <Link
                        href="/products/create"
                        className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
                    >
                        + Ajouter
                    </Link>
                </div>

                {/* SEARCH */}
                <input
                    type="text"
                    placeholder="Rechercher un produit..."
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
                                <th className="p-3">Catégorie</th>
                                <th className="p-3 text-right">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredProducts.map((product) => (
                                <tr
                                    key={product.id}
                                    className="border-t hover:bg-gray-50"
                                >
                                    <td className="p-3 font-medium">
                                        {product.brand}
                                    </td>

                                    <td className="p-3">
                                        <span className="bg-gray-100 px-2 py-1 rounded text-xs">
                                            {product.category?.name}
                                        </span>
                                    </td>

                                    <td className="p-3 text-right space-x-2">
                                        <Link
                                            href={`/products/${product.id}/edit`}
                                            className="px-3 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            onClick={() =>
                                                deleteProduct(product.id)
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
                    {filteredProducts.length === 0 && (
                        <div className="p-4 text-center text-gray-500">
                            Aucun produit trouvé
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
