// import { useForm, usePage } from "@inertiajs/react";

// export default function CreateUser({ shops = [] }) {
//     const { auth } = usePage().props;
//     const { data, setData, post } = useForm({
//         name: "",
//         email: "",
//         password: "",
//         role: "vendeur",
//         shop_id: ""

//     });

//     function submit(e) {
//         e.preventDefault();

//         post("/users");
//     }

//     return (
//         <form onSubmit={submit}>
//             <input
//                 placeholder="Name"
//                 value={data.name}
//                 onChange={(e) => setData("name", e.target.value)}
//             />

//             <input
//                 placeholder="Email"
//                 value={data.email}
//                 onChange={(e) => setData("email", e.target.value)}
//             />

//             <input
//                 type="password"
//                 placeholder="Password"
//                 value={data.password}
//                 onChange={(e) => setData("password", e.target.value)}
//             />

//             <select
//                 value={data.role}
//                 onChange={(e) => setData("role", e.target.value)}
//             >
//                 <option value="vendeur">Vendeur</option>
//                 <option value="technicien">Technicien</option>
//                 <option value="magasinier">Magasinier</option>
//                 <option value="caissiere">Caissière</option>
//             </select>

//             <select
//                 value={data.shop_id}
//                 onChange={(e) => setData("shop_id", e.target.value)}
//                 className="border p-2 w-full"
//             >
//                 <option value="">Choisir boutique</option>

//                 {shops.map((shop) => (
//                     <option key={shop.id} value={shop.id}>
//                         {shop.name}
//                     </option>
//                 ))}
//             </select>

//             {auth.user.permissions.includes("manage_users") && (
//                 <button>Créer utilisateur</button>
//             )}
//         </form>
//     );
// }

import { useForm, usePage } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function CreateUser({ shops = [] }) {
    const { auth } = usePage().props;

    const { data, setData, post, processing, errors } = useForm({
        name: "",
        email: "",
        password: "",
        role: "vendeur",
        shop_id: "",
    });

    function submit(e) {
        e.preventDefault();
        post("/users");
    }

    return (
        <AuthenticatedLayout>
            <div className="p-6 max-w-xl mx-auto">
                {/* HEADER */}
                <h1 className="text-2xl font-bold mb-6">
                    ➕ Créer un utilisateur
                </h1>

                <form onSubmit={submit} className="space-y-4">
                    {/* NAME */}
                    <div>
                        <label className="block text-sm font-medium">Nom</label>
                        <input
                            className="w-full border rounded p-2 mt-1"
                            placeholder="Nom"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    {/* EMAIL */}
                    <div>
                        <label className="block text-sm font-medium">
                            Email
                        </label>
                        <input
                            className="w-full border rounded p-2 mt-1"
                            placeholder="Email"
                            value={data.email}
                            onChange={(e) => setData("email", e.target.value)}
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    {/* PASSWORD */}
                    <div>
                        <label className="block text-sm font-medium">
                            Mot de passe
                        </label>
                        <input
                            type="password"
                            className="w-full border rounded p-2 mt-1"
                            placeholder="Mot de passe"
                            value={data.password}
                            onChange={(e) =>
                                setData("password", e.target.value)
                            }
                        />
                        {errors.password && (
                            <p className="text-red-500 text-sm">
                                {errors.password}
                            </p>
                        )}
                    </div>

                    {/* ROLE */}
                    <div>
                        <label className="block text-sm font-medium">
                            Rôle
                        </label>
                        <select
                            className="w-full border rounded p-2 mt-1"
                            value={data.role}
                            onChange={(e) => setData("role", e.target.value)}
                        >
                            <option value="vendeur">Vendeur</option>
                            <option value="technicien">Technicien</option>
                            <option value="magasinier">Magasinier</option>
                            <option value="caissiere">Caissière</option>
                        </select>
                    </div>

                    {/* SHOP */}
                    <div>
                        <label className="block text-sm font-medium">
                            Boutique
                        </label>
                        <select
                            className="w-full border rounded p-2 mt-1"
                            value={data.shop_id}
                            onChange={(e) => setData("shop_id", e.target.value)}
                        >
                            <option value="">Choisir une boutique</option>

                            {shops.map((shop) => (
                                <option key={shop.id} value={shop.id}>
                                    {shop.name}
                                </option>
                            ))}
                        </select>

                        {errors.shop_id && (
                            <p className="text-red-500 text-sm">
                                {errors.shop_id}
                            </p>
                        )}
                    </div>

                    {/* BUTTON */}
                    {auth.permissions.includes("manage_users") && (
                        <button
                            disabled={processing}
                            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                        >
                            {processing ? "Création..." : "Créer utilisateur"}
                        </button>
                    )}
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
