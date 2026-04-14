// import { useForm } from "@inertiajs/react";

// export default function CreateProduct({ categories }) {
//     const { data, setData, post } = useForm({
//         brand: "",
//         category_id: "",
//     });

//     function submit(e) {
//         e.preventDefault();

//         post("/products");
//     }

//     return (
//         <form onSubmit={submit} className="p-6">

//             <input
//                 placeholder="Brand"
//                 value={data.brand}
//                 onChange={(e) => setData("brand", e.target.value)}
//             />

//             <select
//                 value={data.category_id}
//                 onChange={(e) => setData("category_id", e.target.value)}
//             >
//                 <option>Select category</option>

//                 {categories.map((category) => (
//                     <option key={category.id} value={category.id}>
//                         {category.name}
//                     </option>
//                 ))}
//             </select>

//             <button>Create Product</button>
//         </form>
//     );
// }

import { useForm } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function CreateProduct({ categories = [] }) {
    const { data, setData, post, processing, errors } = useForm({
        brand: "",
        category_id: "",
    });

    function submit(e) {
        e.preventDefault();
        post("/products");
    }

    return (
        <AuthenticatedLayout>
            <div className="p-6 max-w-xl mx-auto">
                {/* HEADER */}
                <h1 className="text-2xl font-bold mb-6">
                    📦 Ajouter un produit
                </h1>

                <form onSubmit={submit} className="space-y-4">
                    {/* BRAND */}
                    <div>
                        <label className="block text-sm font-medium">
                            Marque
                        </label>
                        <input
                            className="w-full border rounded p-2 mt-1"
                            placeholder="Ex: Samsung, Apple..."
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
                        {processing ? "Création..." : "Créer produit"}
                    </button>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
