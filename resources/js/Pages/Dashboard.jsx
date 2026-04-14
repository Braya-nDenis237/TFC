// import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
// import { Head, Link, router } from "@inertiajs/react";
// import { usePage } from "@inertiajs/react";

// export default function Dashboard({ shops = [], activeShop, stats, roles = [] }) {
//     const { auth } = usePage().props;
//     const modules = [
//         { name: "Utilisateurs", link: "/users" },
//         { name: "Produits", link: "/products" },
//         { name: "Telephones", link: "/phones" },
//         { name: "Produits Variants", link: "/variants" },
//         { name: "Stock", link: "/stock" },
//         { name: "Ventes (POS)", link: "/pos" },
//         // { name: "Clients", link: "/clients" },
//         { name: "Réparations", link: "/repairs" },
//         { name: "Boutiques", link: "/shops" },
//         { name: "Rapports", link: "/reports" },
//         { name: "Catégories", link: "/categories" },
//         { name: "Historique ventes", link: "/sales" },
//         { name: "Statistiques", link: "/stats" },
//         { name: "Dashboard Stock", link: "/stock/dashboard" },
//         { name: "Logs", link: "/logs" },
//     ];

//     function switchShop(id) {
//         router.post(
//             "/switch-shop",
//             {
//                 shop_id: id,
//             },
//             {
//                 onSuccess: () => {
//                     router.reload(); // recharge les données
//                 },
//             },
//         );
//     }
//     // console.log(shops);
//     const isAdmin = roles.includes("admin");
//     const isCaissiere = roles.includes("caissiere");
//     const isVendeur = roles.includes("vendeur");
//     const isMagasinier = roles.includes("magasinier");
//     const isTechnicien = roles.includes("technicien");

//     return (
//         <AuthenticatedLayout
//             header={
//                 <h2 className="text-xl font-semibold leading-tight text-gray-800">
//                     Dashboard
//                 </h2>
//             }
//         >
//             <Head title="Dashboard" />
//             <p>Connecté en tant que : {roles.join(", ")}</p>
//             {auth.user.role === "admin" && (
//                 <>
//                     <select onChange={(e) => switchShop(e.target.value)}>
//                         {shops?.map((shop) => (
//                             <option key={shop.id} value={shop.id}>
//                                 {shop.name}
//                             </option>
//                         ))}
//                     </select>
//                     <button
//                         onClick={() =>
//                             router.post(
//                                 "/switch-back",
//                                 {},
//                                 {
//                                     onSuccess: () => router.reload(),
//                                 },
//                             )
//                         }
//                         className="bg-gray-500 text-white px-2 py-1 ml-2"
//                     >
//                         Revenir à ma boutique
//                     </button>
//                 </>
//             )}

//             {/* <select
//                 onChange={(e) =>
//                     router.post("/switch-shop", { shop_id: e.target.value })
//                 }
//             ></select> */}
//             <div className="bg-blue-100 p-3 rounded mb-4">
//                 <span className="font-semibold">🏪 Boutique actuelle :</span>

//                 <span className="ml-2 text-blue-700 font-bold">
//                     {activeShop?.name || "Aucune"}
//                 </span>
//             </div>
//             <p>💰 CA aujourd’hui : {stats.salesToday || 0}</p>
//             <p>🔧 Réparations aujourd’hui : {stats.repairsToday || 0}</p>

//             <div className="py-12">
//                 <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                         {modules.map((module, index) => (
//                             <Link
//                                 key={index}
//                                 href={module.link}
//                                 className="bg-white shadow-sm rounded-lg p-6 hover:bg-gray-100 transition"
//                             >
//                                 <h3 className="text-lg font-semibold text-gray-800">
//                                     {module.name}
//                                 </h3>
//                             </Link>
//                         ))}
//                     </div>
//                 </div>
//             </div>
//         </AuthenticatedLayout>
//     );
// }

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link, router, usePage } from "@inertiajs/react";

export default function Dashboard({ shops = [], activeShop, stats, roles }) {
    const { auth } = usePage().props;

    // 🎯 ROLES
    const isAdmin = roles.includes("admin");
    const isCaissiere = roles.includes("caissiere");
    const isVendeur = roles.includes("vendeur");
    const isMagasinier = roles.includes("magasinier");
    const isTechnicien = roles.includes("technicien");

    // 🎯 MODULES PAR ROLE
    const modules = [
        isAdmin && { name: "👤 Utilisateurs", link: "/users" },
        { name: "📦 Produits", link: "/products" },
        { name: "📱 Téléphones", link: "/phones" },

        (isAdmin || isMagasinier) && { name: "📊 Stock", link: "/stock" },
        (isAdmin || isMagasinier) && {
            name: "📉 Dashboard Stock",
            link: "/stock/dashboard",
        },
        (isAdmin || isMagasinier) && {
            name: "Produits Variants",
            link: "/variants",
        },
        (isAdmin || isMagasinier) && {
            name: "Catégories",
            link: "/categories",
        },
        ,
        (isAdmin || isCaissiere || isVendeur) && {
            name: "💰 POS",
            link: "/pos",
        },
        (isAdmin) && {
            name: "🧾 Vendeurs",
            link: "/leaderboard",
        },
        (isAdmin || isCaissiere) && {
            name: "🧾 Ventes",
            link: "/invoices",
        },

        (isAdmin || isTechnicien) && {
            name: "🛠 Réparations",
            link: "/repairs",
        },

        isAdmin && { name: "🏪 Boutiques", link: "/shops" },
        isAdmin && { name: "📊 Rapports", link: "/reports" },
        isAdmin && { name: "📈 Statistiques", link: "/stats" },
        isAdmin && { name: "📜 Logs", link: "/logs" },
    ].filter(Boolean);

    function switchShop(id) {
        router.post(
            "/switch-shop",
            { shop_id: id },
            { onSuccess: () => router.reload() },
        );
    }

    // console.log(shops);
    // console.log(usePage().props);

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
            }
        >
            <Head title="Dashboard" />

            {/* 🎯 HEADER */}
            <div className="p-6 space-y-4">
                <div className="flex justify-between items-center">
                    <p className="text-gray-600">
                        Connecté en tant que :{" "}
                        <span className="font-bold text-blue-600">
                            {roles.join(", ")}
                        </span>
                    </p>

                    {isAdmin && (
                        <div className="flex items-center gap-2">
                            <select
                                onChange={(e) => switchShop(e.target.value)}
                                className="border rounded px-2 py-1"
                            >
                                {shops.map((shop) => (
                                    <option key={shop.id} value={shop.id}>
                                        {shop.name}
                                    </option>
                                ))}
                            </select>

                            <button
                                onClick={() =>
                                    router.post(
                                        "/switch-back",
                                        {},
                                        {
                                            onSuccess: () => router.reload(),
                                        },
                                    )
                                }
                                className="bg-gray-600 text-white px-3 py-1 rounded"
                            >
                                Revenir
                            </button>
                        </div>
                    )}
                </div>

                {/* 🏪 BOUTIQUE */}
                <div className="bg-blue-100 p-4 rounded-lg shadow">
                    <p className="text-sm text-gray-600">Boutique active</p>
                    <p className="text-xl font-bold text-blue-700">
                        {activeShop?.name || "Aucune"}
                    </p>
                </div>

                {/* 📊 STATS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-green-100 p-4 rounded shadow">
                        <p className="text-sm">💰 Ventes aujourd’hui</p>
                        <p className="text-xl font-bold">
                            {stats.salesToday || 0}
                        </p>
                    </div>

                    <div className="bg-yellow-100 p-4 rounded shadow">
                        <p className="text-sm">🔧 Réparations</p>
                        <p className="text-xl font-bold">
                            {stats.repairsToday || 0}
                        </p>
                    </div>

                    <div className="bg-red-100 p-4 rounded shadow">
                        <p className="text-sm">⚠️ Stock faible</p>
                        <p className="text-xl font-bold">
                            {stats.lowStock || 0}
                        </p>
                    </div>
                </div>
            </div>

            {/* 📦 MODULES */}
            <div className="px-6 pb-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {modules.map((module, index) => (
                        <Link
                            key={index}
                            href={module.link}
                            className="bg-white shadow-md rounded-xl p-6 hover:scale-105 hover:bg-gray-50 transition"
                        >
                            <h3 className="text-lg font-semibold text-gray-800">
                                {module.name}
                            </h3>
                        </Link>
                    ))}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
