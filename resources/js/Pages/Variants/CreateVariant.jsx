// import { useForm } from "@inertiajs/react";

// export default function CreateVariant({ products }) {
//     const { data, setData, post } = useForm({
//         product_id: "",
//         model: "",
//         color: "",
//         storage: "",
//     });

//     function submit(e) {
//         e.preventDefault();

//         post("/variants");
//     }

//     return (
//         <form onSubmit={submit} className="p-6">
//             <select
//                 value={data.product_id}
//                 onChange={(e) => setData("product_id", e.target.value)}
//             >
//                 <option>Select product</option>

//                 {products.map((product) => (
//                     <option key={product.id} value={product.id}>
//                         {product.brand} - {product.category.name}
//                     </option>
//                 ))}
//             </select>

//             <input
//                 placeholder="Model"
//                 value={data.model}
//                 onChange={(e) => setData("model", e.target.value)}
//             />

//             <input
//                 placeholder="Color"
//                 value={data.color}
//                 onChange={(e) => setData("color", e.target.value)}
//             />

//             <input
//                 placeholder="Storage"
//                 value={data.storage}
//                 onChange={(e) => setData("storage", e.target.value)}
//             />

//             <button>Create Variant</button>
//         </form>
//     );
// }

import { useForm } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function CreateVariant({ products = [] }) {
    const { data, setData, post, processing, errors } = useForm({
        product_id: "",
        model: "",
        color: "",
        storage: "",
    });

    function submit(e) {
        e.preventDefault();
        post("/variants");
    }

    return (
        <AuthenticatedLayout>
            <div className="p-6 max-w-xl mx-auto">
                {/* HEADER */}
                <h1 className="text-2xl font-bold mb-6">
                    📱 Ajouter un variant
                </h1>

                <form onSubmit={submit} className="space-y-4">
                    {/* PRODUCT */}
                    <div>
                        <label className="block text-sm font-medium">
                            Produit
                        </label>

                        <select
                            className="w-full border rounded p-2 mt-1"
                            value={data.product_id}
                            onChange={(e) =>
                                setData("product_id", e.target.value)
                            }
                        >
                            <option value="">Choisir un produit</option>

                            {products.map((product) => (
                                <option key={product.id} value={product.id}>
                                    {product.brand} - {product.category?.name}
                                </option>
                            ))}
                        </select>

                        {errors.product_id && (
                            <p className="text-red-500 text-sm">
                                {errors.product_id}
                            </p>
                        )}
                    </div>

                    {/* MODEL */}
                    <div>
                        <label className="block text-sm font-medium">
                            Modèle
                        </label>

                        <input
                            className="w-full border rounded p-2 mt-1"
                            placeholder="Ex: iPhone 13, Galaxy S21..."
                            value={data.model}
                            onChange={(e) => setData("model", e.target.value)}
                        />

                        {errors.model && (
                            <p className="text-red-500 text-sm">
                                {errors.model}
                            </p>
                        )}
                    </div>

                    {/* COLOR */}
                    <div>
                        <label className="block text-sm font-medium">
                            Couleur
                        </label>

                        <input
                            className="w-full border rounded p-2 mt-1"
                            placeholder="Ex: Noir, Bleu..."
                            value={data.color}
                            onChange={(e) => setData("color", e.target.value)}
                        />

                        {errors.color && (
                            <p className="text-red-500 text-sm">
                                {errors.color}
                            </p>
                        )}
                    </div>

                    {/* STORAGE */}
                    <div>
                        <label className="block text-sm font-medium">
                            Stockage (GB)
                        </label>

                        <input
                            type="number"
                            className="w-full border rounded p-2 mt-1"
                            placeholder="Ex: 64, 128..."
                            value={data.storage}
                            onChange={(e) => setData("storage", e.target.value)}
                        />

                        {errors.storage && (
                            <p className="text-red-500 text-sm">
                                {errors.storage}
                            </p>
                        )}
                    </div>

                    {/* BUTTON */}
                    <button
                        disabled={processing}
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                    >
                        {processing ? "Création..." : "Créer variant"}
                    </button>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
