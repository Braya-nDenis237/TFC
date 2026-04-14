// import { useForm } from "@inertiajs/react";

// export default function EditProduct({ product, categories }) {
//     const { data, setData, put } = useForm({
//         brand: product.brand,
//         category_id: product.category_id,
//     });

//     function submit(e) {
//         e.preventDefault();

//         put(`/products/${product.id}`);
//     }

//     return (
//         <form onSubmit={submit} className="p-6">
//             <h2 className="text-lg font-bold mb-4">Edit Product</h2>

//             <input
//                 className="border p-2 mr-2"
//                 value={data.brand}
//                 onChange={(e) => setData("brand", e.target.value)}
//             />

//             <select
//                 className="border p-2"
//                 value={data.category_id}
//                 onChange={(e) => setData("category_id", e.target.value)}
//             >
//                 {categories.map((category) => (
//                     <option key={category.id} value={category.id}>
//                         {category.name}
//                     </option>
//                 ))}
//             </select>

//             <button className="ml-4 bg-blue-500 text-white px-4 py-2">
//                 Update
//             </button>
//         </form>
//     );
// }

import { useForm } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function EditProduct({ product, categories = [] }) {
    const { data, setData, put, processing, errors } = useForm({
        brand: product.brand || "",
        category_id: product.category_id || "",
    });

    function submit(e) {
        e.preventDefault();
        put(`/products/${product.id}`);
    }

    return (
        <AuthenticatedLayout>
            <div className="p-6 max-w-xl mx-auto">
                {/* HEADER */}
                <h1 className="text-2xl font-bold mb-6">✏️ Modifier produit</h1>

                <form onSubmit={submit} className="space-y-4">
                    {/* BRAND */}
                    <div>
                        <label className="block text-sm font-medium">
                            Marque
                        </label>

                        <input
                            className="w-full border rounded p-2 mt-1"
                            value={data.brand}
                            onChange={(e) => setData("brand", e.target.value)}
                        />

                        {errors.brand && (
                            <p className="text-red-500 text-sm">
                                {errors.brand}
                            </p>
                        )}
                    </div>

                    {/* CATEGORY */}
                    <div>
                        <label className="block text-sm font-medium">
                            Catégorie
                        </label>

                        <select
                            className="w-full border rounded p-2 mt-1"
                            value={data.category_id}
                            onChange={(e) =>
                                setData("category_id", e.target.value)
                            }
                        >
                            <option value="">Choisir une catégorie</option>

                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>

                        {errors.category_id && (
                            <p className="text-red-500 text-sm">
                                {errors.category_id}
                            </p>
                        )}
                    </div>

                    {/* BUTTON */}
                    <button
                        disabled={processing}
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                    >
                        {processing ? "Mise à jour..." : "Mettre à jour"}
                    </button>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
