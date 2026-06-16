import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Link, router } from "@inertiajs/react";
import { usePage } from "@inertiajs/react";

export default function SalesIndex({ sales = [], clients = [], filters = {} }) {
    const { auth } = usePage().props;
    const canValidate =
        auth?.user?.role === "caissiere" || auth?.user?.role === "admin";

    /*
    |--------------------------------------------------------------------------
    | 🔍 FILTER
    |--------------------------------------------------------------------------
    */

    function filter(e) {
        router.get(
            "/invoices",

            {
                client_id: e.target.value,
            },

            {
                preserveState: true,
                replace: true,
            },
        );
    }

    /*
    |--------------------------------------------------------------------------
    | 💳 PAYMENT BADGE
    |--------------------------------------------------------------------------
    */

    function paymentBadge(status) {
        const styles = {
            paid: `
                bg-green-100
                text-green-700
                dark:bg-green-900/30
                dark:text-green-400
            `,

            partial: `
                bg-yellow-100
                text-yellow-700
                dark:bg-yellow-900/30
                dark:text-yellow-400
            `,

            unpaid: `
                bg-red-100
                text-red-700
                dark:bg-red-900/30
                dark:text-red-400
            `,
        };

        const labels = {
            paid: "✅ Payé",
            partial: "⚠️ Partiel",
            unpaid: "❌ Impayé",
        };

        return (
            <span
                className={`
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-semibold
                    transition-colors
                    ${styles[status]}
                `}
            >
                {labels[status]}
            </span>
        );
    }
    /*
    |--------------------------------------------------------------------------
    | 💳 VALIDATION BADGE
    |--------------------------------------------------------------------------
    */

    function validationBadge(status) {
        return status === "validated" ? (
            <span
                className="
                px-3
                py-1
                rounded-full
                text-xs
                font-semibold
                bg-green-100
                text-green-700
            "
            >
                ✅ Validée
            </span>
        ) : (
            <span
                className="
                px-3
                py-1
                rounded-full
                text-xs
                font-semibold
                bg-yellow-100
                text-yellow-700
            "
            >
                ⏳ En attente
            </span>
        );
    }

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
                            🧾 Historique Factures
                        </h1>

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-1
                            "
                        >
                            Gestion et suivi des ventes
                        </p>
                    </div>

                    {/* FILTER */}
                    <select
                        onChange={filter}
                        defaultValue={filters.client_id || ""}
                        className="
                            border
                            border-gray-300
                            dark:border-gray-700
                            bg-white
                            dark:bg-gray-900
                            dark:text-white
                            rounded-2xl
                            px-4
                            py-3
                            shadow-sm
                            outline-none
                            focus:ring-2
                            focus:ring-blue-500
                            transition-all
                            duration-300
                        "
                    >
                        <option value="">Tous les clients</option>

                        {clients.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.name} ({c.phone})
                            </option>
                        ))}
                    </select>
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
                                text-gray-500
                                dark:text-gray-400
                                text-sm
                            "
                        >
                            Nombre de factures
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
                            {sales.length}
                        </h3>
                    </div>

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
                                text-gray-500
                                dark:text-gray-400
                                text-sm
                            "
                        >
                            Chiffre d’affaires
                        </p>

                        <h3
                            className="
                                text-3xl
                                font-bold
                                text-green-600
                                dark:text-green-400
                                mt-2
                            "
                        >
                            {sales.reduce((sum, s) => sum + s.total, 0)} FCFA
                        </h3>
                    </div>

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
                                text-gray-500
                                dark:text-gray-400
                                text-sm
                            "
                        >
                            Factures impayées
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
                            {
                                sales.filter((s) => s.payment_status !== "paid")
                                    .length
                            }
                        </h3>
                    </div>
                </div>

                {/* TABLE CARD */}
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
                                        Montant
                                    </th>

                                    <th className="p-4 dark:text-gray-300">
                                        Date
                                    </th>

                                    <th className="p-4 dark:text-gray-300">
                                        Paiement
                                    </th>

                                    <th className="p-4 dark:text-gray-300">
                                        Validation
                                    </th>

                                    <th className="p-4 text-right dark:text-gray-300">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            {/* BODY */}
                            <tbody>
                                {sales.map((sale) => (
                                    <tr
                                        key={sale.id}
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
                                                    {sale.client?.name ||
                                                        "Anonyme"}
                                                </p>

                                                <p
                                                    className="
                                                        text-xs
                                                        text-gray-500
                                                        dark:text-gray-400
                                                        mt-1
                                                    "
                                                >
                                                    {sale.client?.phone}
                                                </p>
                                            </div>
                                        </td>

                                        {/* TOTAL */}
                                        <td
                                            className="
                                                p-4
                                                font-bold
                                                text-green-600
                                                dark:text-green-400
                                            "
                                        >
                                            {sale.total} FCFA
                                        </td>

                                        {/* DATE */}
                                        <td
                                            className="
                                                p-4
                                                text-gray-600
                                                dark:text-gray-300
                                            "
                                        >
                                            {new Date(
                                                sale.created_at,
                                            ).toLocaleString()}
                                        </td>

                                        {/* PAYMENT */}
                                        <td className="p-4">
                                            {paymentBadge(sale.payment_status)}
                                        </td>

                                        <td className="p-4">
                                            {validationBadge(
                                                sale.validation_status,
                                            )}
                                        </td>

                                        {/* ACTIONS */}
                                        <td className="p-4 text-right">
                                            <div className="flex gap-2 justify-end">
                                                <Link
                                                    href={`/invoices/${sale.id}`}
                                                    className="
            bg-blue-600
            text-white
            px-4
            py-2
            rounded-2xl
        "
                                                >
                                                    👁 Voir
                                                </Link>

                                                {sale.validation_status ===
                                                    "validated" && (
                                                    <a
                                                        href={`/sales/${sale.id}/invoice`}
                                                        target="_blank"
                                                        className="
                bg-purple-600
                text-white
                px-4
                py-2
                rounded-2xl
            "
                                                    >
                                                        🧾 Facture
                                                    </a>
                                                )}

                                                {sale.validation_status ===
                                                    "pending" &&
                                                    canValidate && (
                                                        <button
                                                            onClick={() =>
                                                                router.post(
                                                                    `/sales/${sale.id}/validate`,
                                                                )
                                                            }
                                                            className="
                    bg-green-600
                    text-white
                    px-4
                    py-2
                    rounded-2xl
                "
                                                        >
                                                            ✅ Valider
                                                        </button>
                                                    )}

                                                {sale.validation_status ===
                                                    "pending" && (
                                                    <button
                                                        onClick={() => {
                                                            if (
                                                                !confirm(
                                                                    "Annuler cette vente ?",
                                                                )
                                                            ) {
                                                                return;
                                                            }

                                                            router.post(
                                                                `/sales/${sale.id}/cancel`,
                                                            );
                                                        }}
                                                        className="
        bg-red-600
        text-white
        px-4
        py-2
        rounded-2xl
    "
                                                    >
                                                        ❌ Annuler
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* EMPTY */}
                    {sales.length === 0 && (
                        <div
                            className="
                                p-12
                                text-center
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            <div className="text-6xl mb-4">🧾</div>

                            <h3 className="text-lg font-semibold">
                                Aucune facture trouvée
                            </h3>

                            <p className="text-sm mt-1">
                                Les ventes apparaîtront ici
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
