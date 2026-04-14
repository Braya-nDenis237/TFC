// import { Link } from "@inertiajs/react";
// import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

// export default function UsersIndex({ users }) {
//     return (
//         <AuthenticatedLayout>
//             <div>
//                 <h1>Users</h1>

//                 <Link href="/users/create">Create User</Link>

//                 <table className="mt-6 w-full">
//                     <thead>
//                         <tr>
//                             <th>Name</th>
//                             <th>Email</th>
//                             <th>Role</th>
//                             <th>Actions</th>
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {users.map((user) => (
//                             <tr key={user.id}>
//                                 <td>{user.name}</td>
//                                 <td>{user.email}</td>
//                                 <td>{user.role}</td>

//                                 <td>
//                                     <Link href={`/users/${user.id}/edit`} className="inline-flex items-center rounded-md border border-transparent bg-blue-500 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition duration-150 ease-in-out hover:bg-blue-700 focus:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 active:bg-blue-900">
//                                         Edit
//                                     </Link>

//                                     <Link
//                                         method="delete"
//                                         href={`/users/${user.id}`}
//                                         className="inline-flex items-center rounded-md border border-transparent bg-red-500 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition duration-150 ease-in-out hover:bg-black focus:bg-red-700 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 active:bg-red-900"
//                                         as="button"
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

import { Link, router } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { useState } from "react";

export default function UsersIndex({ users }) {
    const [search, setSearch] = useState("");

    const filteredUsers = users.filter(
        (user) =>
            user.name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase()),
    );

    function deleteUser(id) {
        if (confirm("Supprimer cet utilisateur ?")) {
            router.delete(`/users/${id}`);
        }
    }

    function roleBadge(role) {
        const styles = {
            admin: "bg-red-100 text-red-700",
            vendeur: "bg-green-100 text-green-700",
            caissiere: "bg-blue-100 text-blue-700",
            magasinier: "bg-yellow-100 text-yellow-700",
            technicien: "bg-purple-100 text-purple-700",
        };

        return (
            <span
                className={`px-2 py-1 rounded text-xs font-semibold ${styles[role] || "bg-gray-100"}`}
            >
                {role}
            </span>
        );
    }

    return (
        <AuthenticatedLayout>
            <div className="p-6 space-y-4">
                {/* HEADER */}
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">👤 Utilisateurs</h1>

                    <Link
                        href="/users/create"
                        className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
                    >
                        + Ajouter
                    </Link>
                </div>

                {/* SEARCH */}
                <input
                    type="text"
                    placeholder="Rechercher..."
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
                                <th className="p-3">Email</th>
                                <th className="p-3">Rôle</th>
                                <th className="p-3 text-right">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredUsers.map((user) => (
                                <tr
                                    key={user.id}
                                    className="border-t hover:bg-gray-50"
                                >
                                    <td className="p-3 font-medium">
                                        {user.name}
                                    </td>
                                    <td className="p-3">{user.email}</td>

                                    <td className="p-3">
                                        {roleBadge(user.role)}
                                    </td>

                                    <td className="p-3 text-right space-x-2">
                                        <Link
                                            href={`/users/${user.id}/edit`}
                                            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-xs"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            onClick={() => deleteUser(user.id)}
                                            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-xs"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* EMPTY STATE */}
                    {filteredUsers.length === 0 && (
                        <div className="p-4 text-center text-gray-500">
                            Aucun utilisateur trouvé
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
