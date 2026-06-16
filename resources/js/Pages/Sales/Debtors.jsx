import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Link } from "@inertiajs/react";

export default function Debtors({ clients = [] }) {
    /*
    |--------------------------------------------------------------------------
    | 💰 TOTAL DEBT
    |--------------------------------------------------------------------------
    */

    const totalDebt = clients.reduce(
        (sum, c) => sum + (c.total_debt || 0),

        0,
    );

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
                            💰 Clients débiteurs
                        </h1>

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-1
                            "
                        >
                            Suivi des crédits clients
                        </p>
                    </div>

                    {/* TOTAL CARD */}
                    <div
                        className="
                            bg-red-50
                            dark:bg-red-900/20
                            border
                            border-red-200
                            dark:border-red-800
                            rounded-3xl
                            px-6
                            py-5
                            shadow-sm
                            min-w-[250px]
                        "
                    >
                        <p
                            className="
                                text-sm
                                text-red-500
                                dark:text-red-400
                            "
                        >
                            Dette totale
                        </p>

                        <h3
                            className="
                                text-3xl
                                font-bold
                                text-red-600
                                dark:text-red-400
                                mt-2
                            "
                        >
                            {totalDebt} FCFA
                        </h3>
                    </div>
                </div>

                {/* STATS */}
                <div
                    className="
                        grid
                        grid-cols-1
                        md:grid-cols-3
                        gap-4
                    "
                >
                    {/* CLIENTS */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-5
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
                            Nombre débiteurs
                        </p>

                        <h3
                            className="
                                text-3xl
                                font-bold
                                text-gray-800
                                dark:text-white
                                mt-2
                            "
                        >
                            {clients.length}
                        </h3>
                    </div>

                    {/* BIGGEST DEBT */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-5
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
                            Plus grosse dette
                        </p>

                        <h3
                            className="
                                text-3xl
                                font-bold
                                text-red-600
                                dark:text-red-400
                                mt-2
                            "
                        >
                            {Math.max(
                                ...clients.map((c) => c.total_debt || 0),
                                0,
                            )}{" "}
                            FCFA
                        </h3>
                    </div>

                    {/* AVERAGE */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-5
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
                            Dette moyenne
                        </p>

                        <h3
                            className="
                                text-3xl
                                font-bold
                                text-yellow-600
                                dark:text-yellow-400
                                mt-2
                            "
                        >
                            {clients.length > 0
                                ? Math.round(totalDebt / clients.length)
                                : 0}{" "}
                            FCFA
                        </h3>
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
                        <table className="w-full text-sm">
                            {/* HEADER */}
                            <thead
                                className="
                                    bg-gray-100
                                    dark:bg-gray-800
                                    text-left
                                "
                            >
                                <tr>
                                    <th className="p-4 dark:text-gray-300">
                                        Client
                                    </th>

                                    <th className="p-4 dark:text-gray-300">
                                        Téléphone
                                    </th>

                                    <th className="p-4 dark:text-gray-300">
                                        Dette
                                    </th>

                                    <th className="p-4 text-right dark:text-gray-300">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            {/* BODY */}
                            <tbody>
                                {clients.map((c) => (
                                    <tr
                                        key={c.id}
                                        className="
                                            border-t
                                            border-gray-100
                                            dark:border-gray-800
                                            hover:bg-gray-50
                                            dark:hover:bg-gray-800/40
                                            transition-all
                                            duration-200
                                        "
                                    >
                                        {/* CLIENT */}
                                        <td className="p-4">
                                            <div>
                                                <p
                                                    className="
                                                        font-semibold
                                                        text-gray-800
                                                        dark:text-white
                                                    "
                                                >
                                                    {c.name}
                                                </p>
                                            </div>
                                        </td>

                                        {/* PHONE */}
                                        <td
                                            className="
                                                p-4
                                                text-gray-600
                                                dark:text-gray-300
                                            "
                                        >
                                            {c.phone}
                                        </td>

                                        {/* DEBT */}
                                        <td className="p-4">
                                            <span
                                                className="
                                                    bg-red-100
                                                    text-red-700
                                                    dark:bg-red-900/30
                                                    dark:text-red-400
                                                    px-3
                                                    py-1
                                                    rounded-full
                                                    text-xs
                                                    font-bold
                                                "
                                            >
                                                {c.total_debt} FCFA
                                            </span>
                                        </td>

                                        {/* ACTIONS */}
                                        <td className="p-4">
                                            <div
                                                className="
                                                    flex
                                                    justify-end
                                                    gap-2
                                                    flex-wrap
                                                "
                                            >
                                                <Link
                                                    href={`/clients/${c.id}/debts`}
                                                    className="
                                                        bg-blue-600
                                                        hover:bg-blue-700
                                                        text-white
                                                        px-4
                                                        py-2
                                                        rounded-2xl
                                                        text-sm
                                                        shadow-sm
                                                        hover:shadow-lg
                                                        transition-all
                                                        duration-300
                                                        hover:scale-105
                                                    "
                                                >
                                                    👁 Voir détails
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* EMPTY */}
                    {clients.length === 0 && (
                        <div
                            className="
                                p-12
                                text-center
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            <div className="text-6xl mb-4">✅</div>

                            <h3 className="text-xl font-bold">
                                Aucun client débiteur
                            </h3>

                            <p className="text-sm mt-2">
                                Toutes les factures sont réglées.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
