// import { useForm } from "@inertiajs/react";

// export default function EditCategory({ category }) {
//     const { data, setData, put } = useForm({
//         name: category.name,
//         is_serialized: category.is_serialized,
//     });

//     function submit(e) {
//         e.preventDefault();

//         put(`/categories/${category.id}`);
//     }

//     return (
//         <form onSubmit={submit} className="p-6">
//             <input
//                 value={data.name}
//                 onChange={(e) => setData("name", e.target.value)}
//             />

//             <label>
//                 <input
//                     type="checkbox"
//                     checked={data.is_serialized}
//                     onChange={(e) => setData("is_serialized", e.target.checked)}
//                 />
//                 Serialized product
//             </label>

//             <button>Update</button>
//         </form>
//     );
// }

import { useForm } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function EditCategory({ category }) {
    const { data, setData, put, processing, errors } = useForm({
        name: category.name || "",
        is_serialized: category.is_serialized || false,
    });

    function submit(e) {
        e.preventDefault();
        put(`/categories/${category.id}`);
    }

    return (
        <AuthenticatedLayout>
            <div className="p-6 max-w-xl mx-auto">
                {/* HEADER */}
                <h1 className="text-2xl font-bold mb-6">
                    ✏️ Modifier catégorie
                </h1>

                <form onSubmit={submit} className="space-y-4">
                    {/* NAME */}
                    <div>
                        <label className="block text-sm font-medium">
                            Nom de la catégorie
                        </label>

                        <input
                            className="w-full border rounded p-2 mt-1"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                        />

                        {errors.name && (
                            <p className="text-red-500 text-sm">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    {/* SERIALIZED */}
                    <div className="bg-gray-50 p-4 rounded border">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={data.is_serialized}
                                onChange={(e) =>
                                    setData("is_serialized", e.target.checked)
                                }
                            />

                            <div>
                                <p className="font-medium">
                                    Produit avec IMEI (serialisé)
                                </p>

                                <p className="text-sm text-gray-500">
                                    Téléphones, tablettes → chaque unité est
                                    unique
                                </p>
                            </div>
                        </label>

                        {!data.is_serialized && (
                            <p className="text-sm text-gray-400 mt-2">
                                Accessoires → gestion par quantité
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
