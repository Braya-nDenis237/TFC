// import { useForm } from "@inertiajs/react";

// export default function CreateCategory() {
//     const { data, setData, post } = useForm({
//         name: "",
//         is_serialized: false,
//     });

//     function submit(e) {
//         e.preventDefault();

//         post("/categories");
//     }

//     return (
//         <form onSubmit={submit} className="p-6">
//             <input
//                 placeholder="Category name"
//                 value={data.name}
//                 onChange={(e) => setData("name", e.target.value)}
//             />

//             <label>
//                 <input
//                     type="checkbox"
//                     checked={data.is_serialized}
//                     onChange={(e) => setData("is_serialized", e.target.checked)}
//                 />
//                 Serialized product (IMEI)
//             </label>

//             <button>Create Category</button>
//         </form>
//     );
// }

import { useForm } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function CreateCategory() {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        is_serialized: false,
    });

    function submit(e) {
        e.preventDefault();
        post("/categories");
    }

    return (
        <AuthenticatedLayout>
            <div className="p-6 max-w-xl mx-auto">
                {/* HEADER */}
                <h1 className="text-2xl font-bold mb-6">
                    🏷 Ajouter une catégorie
                </h1>

                <form onSubmit={submit} className="space-y-4">
                    {/* NAME */}
                    <div>
                        <label className="block text-sm font-medium">
                            Nom de la catégorie
                        </label>

                        <input
                            className="w-full border rounded p-2 mt-1"
                            placeholder="Ex: Téléphones, Accessoires..."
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
                                    Exemple : Téléphones, tablettes → chaque
                                    unité est unique
                                </p>
                            </div>
                        </label>

                        {!data.is_serialized && (
                            <p className="text-sm text-gray-400 mt-2">
                                Exemple : Accessoires → gestion par quantité
                            </p>
                        )}
                    </div>

                    {/* BUTTON */}
                    <button
                        disabled={processing}
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                    >
                        {processing ? "Création..." : "Créer catégorie"}
                    </button>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
