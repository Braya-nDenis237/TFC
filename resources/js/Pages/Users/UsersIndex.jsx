// import { Link, router } from "@inertiajs/react";
// import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
// import { useState } from "react";

// export default function UsersIndex({ users }) {
//     const [search, setSearch] = useState("");

//     const filteredUsers = users.filter(
//         (user) =>
//             user.name.toLowerCase().includes(search.toLowerCase()) ||
//             user.email.toLowerCase().includes(search.toLowerCase()),
//     );

//     function deleteUser(id) {
//         if (confirm("Supprimer cet utilisateur ?")) {
//             router.delete(`/users/${id}`);
//         }
//     }

//     function roleBadge(role) {
//         const styles = {
//             admin: "bg-red-100 text-red-700",
//             vendeur: "bg-green-100 text-green-700",
//             caissiere: "bg-blue-100 text-blue-700",
//             magasinier: "bg-yellow-100 text-yellow-700",
//             technicien: "bg-purple-100 text-purple-700",
//         };

//         return (
//             <span
//                 className={`px-2 py-1 rounded text-xs font-semibold ${styles[role] || "bg-gray-100"}`}
//             >
//                 {role}
//             </span>
//         );
//     }

//     return (
//         <AuthenticatedLayout>
//             <div className="p-6 space-y-4">
//                 {/* HEADER */}
//                 <div className="flex justify-between items-center">
//                     <h1 className="text-2xl font-bold">👤 Utilisateurs</h1>

//                     <Link
//                         href="/users/create"
//                         className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
//                     >
//                         + Ajouter
//                     </Link>
//                 </div>

//                 {/* SEARCH */}
//                 <input
//                     type="text"
//                     placeholder="Rechercher..."
//                     className="w-full border rounded p-2"
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                 />

//                 {/* TABLE */}
//                 <div className="bg-white shadow rounded-lg overflow-hidden">
//                     <table className="w-full text-sm">
//                         <thead className="bg-gray-100 text-left">
//                             <tr>
//                                 <th className="p-3">Nom</th>
//                                 <th className="p-3">Email</th>
//                                 <th className="p-3">Rôle</th>
//                                 <th className="p-3 text-right">Actions</th>
//                             </tr>
//                         </thead>

//                         <tbody>
//                             {filteredUsers.map((user) => (
//                                 <tr
//                                     key={user.id}
//                                     className="border-t hover:bg-gray-50"
//                                 >
//                                     <td className="p-3 font-medium">
//                                         {user.name}
//                                     </td>
//                                     <td className="p-3">{user.email}</td>

//                                     <td className="p-3">
//                                         {roleBadge(user.role)}
//                                     </td>

//                                     <td className="p-3 text-right space-x-2">
//                                         <Link
//                                             href={`/users/${user.id}/edit`}
//                                             className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-xs"
//                                         >
//                                             Edit
//                                         </Link>

//                                         <button
//                                             onClick={() => deleteUser(user.id)}
//                                             className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-xs"
//                                         >
//                                             Delete
//                                         </button>
//                                     </td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>

//                     {/* EMPTY STATE */}
//                     {filteredUsers.length === 0 && (
//                         <div className="p-4 text-center text-gray-500">
//                             Aucun utilisateur trouvé
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </AuthenticatedLayout>
//     );
// }
import { Link, router } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { useMemo, useState } from "react";

export default function UsersIndex({ users = [] }) {
    /*
    |--------------------------------------------------------------------------
    | STATES
    |--------------------------------------------------------------------------
    */

    const [search, setSearch] = useState("");

    /*
    |--------------------------------------------------------------------------
    | FILTER USERS
    |--------------------------------------------------------------------------
    */

    const filteredUsers = useMemo(() => {
        return users.filter(
            (user) =>
                user.name?.toLowerCase().includes(search.toLowerCase()) ||
                user.email?.toLowerCase().includes(search.toLowerCase()) ||
                user.role?.toLowerCase().includes(search.toLowerCase()),
        );
    }, [users, search]);

    /*
    |--------------------------------------------------------------------------
    | DELETE USER
    |--------------------------------------------------------------------------
    */

    function deleteUser(id) {
        if (confirm("Supprimer cet utilisateur ?")) {
            router.delete(`/users/${id}`);
        }
    }

    /*
    |--------------------------------------------------------------------------
    | ROLE BADGE
    |--------------------------------------------------------------------------
    */

    function roleBadge(role) {
        const styles = {
            admin: `
                bg-red-100
                text-red-700
                dark:bg-red-900/30
                dark:text-red-400
            `,

            vendeur: `
                bg-green-100
                text-green-700
                dark:bg-green-900/30
                dark:text-green-400
            `,

            caissiere: `
                bg-blue-100
                text-blue-700
                dark:bg-blue-900/30
                dark:text-blue-400
            `,

            magasinier: `
                bg-yellow-100
                text-yellow-700
                dark:bg-yellow-900/30
                dark:text-yellow-400
            `,

            technicien: `
                bg-purple-100
                text-purple-700
                dark:bg-purple-900/30
                dark:text-purple-400
            `,
        };

        const icons = {
            admin: "👑",

            vendeur: "💰",

            caissiere: "🧾",

            magasinier: "📦",

            technicien: "🔧",
        };

        return (
            <span
                className={`
                    inline-flex
                    items-center
                    gap-1
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-semibold
                    ${
                        styles[role] ||
                        `
                        bg-gray-100
                        text-gray-700
                        dark:bg-gray-800
                        dark:text-gray-300
                    `
                    }
                `}
            >
                {icons[role]} {role}
            </span>
        );
    }

    /*
    |--------------------------------------------------------------------------
    | STATS
    |--------------------------------------------------------------------------
    */

    const caissieres = users.filter((u) => u.role === "caissiere").length;

    const magasiniers = users.filter((u) => u.role === "magasinier").length;

    const vendeurs = users.filter((u) => u.role === "vendeur").length;

    const techniciens = users.filter((u) => u.role === "technicien").length;

    return (
        <AuthenticatedLayout>
            <div
                className="
                    transition-colors
                    duration-300
                    p-6
                    space-y-6
                "
            >
                {/* HEADER */}
                <div
                    className="
                        flex
                        flex-col
                        md:flex-row
                        justify-between
                        md:items-center
                        gap-4
                    "
                >
                    <div>
                        <h1
                            className="
                                text-3xl
                                font-bold
                                text-gray-800
                                dark:text-white
                            "
                        >
                            👤 Utilisateurs
                        </h1>

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-1
                            "
                        >
                            Gestion des comptes utilisateurs
                        </p>
                    </div>

                    <Link
                        href="/users/create"
                        className="
                            bg-blue-600
                            hover:bg-blue-700
                            text-white
                            px-5
                            py-3
                            rounded-2xl
                            shadow-sm
                            hover:shadow-lg
                            transition-all
                            duration-300
                            hover:scale-105
                            text-center
                        "
                    >
                        + Ajouter utilisateur
                    </Link>
                </div>

                {/* KPI */}
                <div
                    className="
                        grid
                        grid-cols-1
                        md:grid-cols-4
                        gap-5
                    "
                >
                    {/* TOTAL */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-6
                            shadow-sm
                        "
                    >
                        <p
                            className="
                                text-sm
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            👥 Total utilisateurs
                        </p>

                        <h2
                            className="
                                text-3xl
                                font-bold
                                text-blue-600
                                dark:text-blue-400
                                mt-3
                            "
                        >
                            {users.length}
                        </h2>
                    </div>

                    {/* Caissières */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-6
                            shadow-sm
                        "
                    >
                        <p
                            className="
                                text-sm
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            👑 Caissières
                        </p>

                        <h2
                            className="
                                text-3xl
                                font-bold
                                text-red-600
                                dark:text-red-400
                                mt-3
                            "
                        >
                            {caissieres}
                        </h2>
                    </div>

                    {/* magasinier */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-6
                            shadow-sm
                        "
                    >
                        <p
                            className="
                                text-sm
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            👑 Magasiniers
                        </p>

                        <h2
                            className="
                                text-3xl
                                font-bold
                                text-red-600
                                dark:text-red-400
                                mt-3
                            "
                        >
                            {magasiniers}
                        </h2>
                    </div>

                    {/* SELLERS */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-6
                            shadow-sm
                        "
                    >
                        <p
                            className="
                                text-sm
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            💰 Vendeurs
                        </p>

                        <h2
                            className="
                                text-3xl
                                font-bold
                                text-green-600
                                dark:text-green-400
                                mt-3
                            "
                        >
                            {vendeurs}
                        </h2>
                    </div>

                    {/* TECH */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-6
                            shadow-sm
                        "
                    >
                        <p
                            className="
                                text-sm
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            🔧 Techniciens
                        </p>

                        <h2
                            className="
                                text-3xl
                                font-bold
                                text-purple-600
                                dark:text-purple-400
                                mt-3
                            "
                        >
                            {techniciens}
                        </h2>
                    </div>
                </div>

                {/* SEARCH */}
                <div
                    className="
                        bg-white
                        dark:bg-gray-900
                        border
                        border-gray-200
                        dark:border-gray-800
                        rounded-3xl
                        p-4
                        shadow-sm
                    "
                >
                    <div className="relative">
                        <span
                            className="
                                absolute
                                left-4
                                top-3.5
                                text-gray-400
                            "
                        >
                            🔍
                        </span>

                        <input
                            type="text"
                            placeholder="Rechercher nom, email ou rôle..."
                            className="
                                w-full
                                pl-11
                                pr-4
                                py-3
                                rounded-2xl
                                border
                                border-gray-300
                                dark:border-gray-700
                                bg-white
                                dark:bg-gray-800
                                dark:text-white
                                outline-none
                                focus:ring-2
                                focus:ring-blue-500
                                transition-all
                            "
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {/* TABLE */}
                <div
                    className="
                        bg-white
                        dark:bg-gray-900
                        border
                        border-gray-200
                        dark:border-gray-800
                        rounded-3xl
                        shadow-sm
                        overflow-hidden
                    "
                >
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            {/* HEADER */}
                            <thead
                                className="
                                    bg-gray-100
                                    dark:bg-gray-800
                                "
                            >
                                <tr
                                    className="
                                        text-left
                                        text-gray-700
                                        dark:text-gray-300
                                    "
                                >
                                    <th className="p-5">Utilisateur</th>

                                    <th className="p-5">Email</th>

                                    <th className="p-5">Rôle</th>

                                    <th className="p-5 text-right">Actions</th>
                                </tr>
                            </thead>

                            {/* BODY */}
                            <tbody>
                                {filteredUsers.map((user) => (
                                    <tr
                                        key={user.id}
                                        className="
                                                border-t
                                                border-gray-100
                                                dark:border-gray-800
                                                hover:bg-gray-50
                                                dark:hover:bg-gray-800/40
                                                transition-all
                                                duration-300
                                            "
                                    >
                                        {/* USER */}
                                        <td className="p-5">
                                            <div
                                                className="
                                                        flex
                                                        items-center
                                                        gap-3
                                                    "
                                            >
                                                <div
                                                    className="
                                                            h-12
                                                            w-12
                                                            rounded-full
                                                            bg-blue-100
                                                            dark:bg-blue-900/30
                                                            flex
                                                            items-center
                                                            justify-center
                                                            font-bold
                                                            text-blue-600
                                                            dark:text-blue-400
                                                        "
                                                >
                                                    {user.name?.charAt(0)}
                                                </div>

                                                <div>
                                                    <p
                                                        className="
                                                                font-semibold
                                                                text-gray-800
                                                                dark:text-white
                                                            "
                                                    >
                                                        {user.name}
                                                    </p>

                                                    {/* <p
                                                        className="
                                                                text-sm
                                                                text-gray-500
                                                                dark:text-gray-400
                                                            "
                                                    >
                                                        ID #{user.id}
                                                    </p> */}
                                                </div>
                                            </div>
                                        </td>

                                        {/* EMAIL */}
                                        <td
                                            className="
                                                    p-5
                                                    text-gray-700
                                                    dark:text-gray-300
                                                "
                                        >
                                            {user.email}
                                        </td>

                                        {/* ROLE */}
                                        <td className="p-5">
                                            {roleBadge(user.role)}
                                        </td>

                                        {/* ACTIONS */}
                                        <td className="p-5">
                                            <div
                                                className="
                                                        flex
                                                        justify-end
                                                        gap-3
                                                    "
                                            >
                                                <Link
                                                    href={`/users/${user.id}/edit`}
                                                    className="
                                                            px-4
                                                            py-2
                                                            bg-blue-600
                                                            hover:bg-blue-700
                                                            text-white
                                                            rounded-xl
                                                            text-sm
                                                            transition-all
                                                            duration-300
                                                            hover:scale-105
                                                        "
                                                >
                                                    ✏️ Modifier
                                                </Link>

                                                <button
                                                    onClick={() =>
                                                        deleteUser(user.id)
                                                    }
                                                    className="
                                                            px-4
                                                            py-2
                                                            bg-red-600
                                                            hover:bg-red-700
                                                            text-white
                                                            rounded-xl
                                                            text-sm
                                                            transition-all
                                                            duration-300
                                                            hover:scale-105
                                                        "
                                                >
                                                    🗑 Supprimer
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* EMPTY */}
                    {filteredUsers.length === 0 && (
                        <div
                            className="
                                p-12
                                text-center
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            <div className="text-6xl mb-4">👤</div>

                            <h3 className="text-xl font-bold">
                                Aucun utilisateur
                            </h3>

                            <p className="text-sm mt-2">
                                Aucun résultat trouvé.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
