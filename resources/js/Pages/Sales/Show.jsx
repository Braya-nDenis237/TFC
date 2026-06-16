import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { router } from "@inertiajs/react";
import { usePage } from "@inertiajs/react";
import PageHeader from "@/Components/PageHeader";

export default function Show({ sale }) {
    const { auth } = usePage().props;
    const canValidate =
        auth?.user?.role === "caissiere" || auth?.user?.role === "admin";
    /*
    |--------------------------------------------------------------------------
    | 💰 PAYMENT STATUS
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
                    ${styles[status]}
                `}
            >
                {labels[status]}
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
                "
            >
                <PageHeader
                    title={sale.invoice_number || `Vente #${sale.id}`}
                    backUrl="/invoices"
                    breadcrumbs={[
                        {
                            label: "Ventes",
                            href: "/invoices",
                        },
                        {
                            label: "Détails",
                        },
                    ]}
                />
                <div className="max-w-5xl mx-auto space-y-6">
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
                            {/* <h1
                                className="
                                    text-3xl
                                    font-bold
                                    text-gray-800
                                    dark:text-white
                                "
                            >
                                🧾 Facture #{sale.invoice_number}
                            </h1> */}
                            {/* <h1>
                                🧾 {sale.invoice_number ?? `FAC-${sale.id}`}
                            </h1> */}

                            <p
                                className="
                                    text-gray-500
                                    dark:text-gray-400
                                    mt-1
                                "
                            >
                                {new Date(sale.created_at).toLocaleString()}
                            </p>
                        </div>

                        {/* STATUS */}
                        <div>{paymentBadge(sale.payment_status)}</div>
                    </div>

                    {sale.validation_status === "pending" && canValidate && (
                        <button
                            onClick={() =>
                                router.post(`/sales/${sale.id}/validate`)
                            }
                            className="
                bg-green-600
                text-white
                px-5
                py-3
                rounded-2xl
            "
                        >
                            ✅ Valider le paiement
                        </button>
                    )}

                    {/* MAIN CARD */}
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
                        {/* TOP */}
                        <div
                            className="
                                p-8
                                border-b
                                border-gray-100
                                dark:border-gray-800
                            "
                        >
                            <div
                                className="
                                    grid
                                    grid-cols-1
                                    md:grid-cols-2
                                    gap-6
                                "
                            >
                                {/* CLIENT */}
                                <div>
                                    <p
                                        className="
                                            text-sm
                                            text-gray-500
                                            dark:text-gray-400
                                        "
                                    >
                                        Client
                                    </p>

                                    <h2
                                        className="
                                            text-xl
                                            font-bold
                                            text-gray-800
                                            dark:text-white
                                            mt-2
                                        "
                                    >
                                        {sale.client?.name || "Anonyme"}
                                    </h2>

                                    <p
                                        className="
                                            text-gray-500
                                            dark:text-gray-400
                                            mt-2
                                        "
                                    >
                                        📞 {sale.client?.phone || "-"}
                                    </p>
                                </div>

                                <div
                                    className="
        bg-gray-50
        dark:bg-gray-800
        rounded-3xl
        p-5
    "
                                >
                                    <h3 className="font-bold mb-4">
                                        👥 Validation
                                    </h3>

                                    <div className="space-y-2">
                                        <p>
                                            <strong>Vendeur :</strong>{" "}
                                            {sale.user?.name}
                                        </p>

                                        <p>
                                            <strong>Caissière :</strong>{" "}
                                            {sale.cashier?.name ||
                                                "Non validée"}
                                        </p>

                                        <p>
                                            <strong>Statut :</strong>{" "}
                                            {sale.validation_status ===
                                            "validated"
                                                ? "✅ Validée"
                                                : "⏳ En attente"}
                                        </p>

                                        {sale.validated_at && (
                                            <p>
                                                <strong>
                                                    Date validation :
                                                </strong>{" "}
                                                {new Date(
                                                    sale.validated_at,
                                                ).toLocaleString()}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* PAYMENT INFO */}
                                <div
                                    className="
                                        bg-gray-50
                                        dark:bg-gray-800
                                        rounded-3xl
                                        p-5
                                    "
                                >
                                    <div className="space-y-3">
                                        <div
                                            className="
                                                flex
                                                justify-between
                                            "
                                        >
                                            <span
                                                className="
                                                    text-gray-500
                                                    dark:text-gray-400
                                                "
                                            >
                                                Total
                                            </span>

                                            <span
                                                className="
                                                    font-bold
                                                    text-gray-800
                                                    dark:text-white
                                                "
                                            >
                                                {sale.total} FCFA
                                            </span>
                                        </div>

                                        <div
                                            className="
                                                flex
                                                justify-between
                                            "
                                        >
                                            <span
                                                className="
                                                    text-gray-500
                                                    dark:text-gray-400
                                                "
                                            >
                                                Payé
                                            </span>

                                            <span
                                                className="
                                                    font-bold
                                                    text-green-600
                                                "
                                            >
                                                {sale.paid || 0} FCFA
                                            </span>
                                        </div>

                                        <div
                                            className="
                                                flex
                                                justify-between
                                            "
                                        >
                                            <span
                                                className="
                                                    text-gray-500
                                                    dark:text-gray-400
                                                "
                                            >
                                                Reste
                                            </span>

                                            <span
                                                className="
                                                    font-bold
                                                    text-red-500
                                                "
                                            >
                                                {sale.remaining || 0} FCFA
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ITEMS */}
                        <div className="p-8">
                            <div
                                className="
                                    flex
                                    justify-between
                                    items-center
                                    mb-6
                                "
                            >
                                <h2
                                    className="
                                        text-xl
                                        font-bold
                                        text-gray-800
                                        dark:text-white
                                    "
                                >
                                    📦 Articles
                                </h2>

                                <span
                                    className="
                                        text-sm
                                        text-gray-500
                                        dark:text-gray-400
                                    "
                                >
                                    {sale.items.length} article(s)
                                </span>
                            </div>

                            <div className="space-y-4">
                                {sale.items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="
                                            border
                                            border-gray-200
                                            dark:border-gray-700
                                            rounded-3xl
                                            p-5
                                            transition-all
                                            duration-300
                                            hover:shadow-md
                                        "
                                    >
                                        <div
                                            className="
                                                flex
                                                flex-col
                                                md:flex-row
                                                justify-between
                                                gap-4
                                            "
                                        >
                                            {/* LEFT */}
                                            <div>
                                                {/* <h3
                                                    className="
                                                        text-lg
                                                        font-bold
                                                        text-gray-800
                                                        dark:text-white
                                                    "
                                                >
                                                    {
                                                        item.variant?.product
                                                            ?.brand
                                                    }{" "}
                                                    {item.variant?.model}
                                                    {
                                                        item.phone?.variant
                                                            ?.product?.brand
                                                    }{" "}
                                                    {item.phone?.variant?.model}
                                                </h3> */}

                                                <h3
                                                    className="
                                                        text-lg
                                                        font-bold
                                                        text-gray-800
                                                        dark:text-white
                                                    "
                                                >
                                                    {item.phone
                                                        ? `${item.phone.variant.product.brand} ${item.phone.variant.model}`
                                                        : `${item.variant.product.brand} ${item.variant.model}`}
                                                </h3>

                                                {/* IMEI */}
                                                {item.phone?.imei && (
                                                    <p
                                                        className="
                                                            text-sm
                                                            text-gray-500
                                                            dark:text-gray-400
                                                            mt-2
                                                        "
                                                    >
                                                        IMEI : {item.phone.imei}
                                                    </p>
                                                )}

                                                {/* COLOR */}
                                                <div
                                                    className="
                                                        flex
                                                        gap-2
                                                        mt-3
                                                        flex-wrap
                                                    "
                                                >
                                                    {item.variant?.color && (
                                                        <span
                                                            className="
                                                                bg-gray-100
                                                                dark:bg-gray-800
                                                                dark:text-gray-300
                                                                px-3
                                                                py-1
                                                                rounded-full
                                                                text-xs
                                                            "
                                                        >
                                                            {item.variant.color}
                                                            {
                                                                item.phone
                                                                    ?.variant
                                                                    ?.color
                                                            }
                                                        </span>
                                                    )}
                                                    {item.phone?.variant
                                                        ?.color && (
                                                        <span
                                                            className="
                                                                bg-gray-100
                                                                dark:bg-gray-800
                                                                dark:text-gray-300
                                                                px-3
                                                                py-1
                                                                rounded-full
                                                                text-xs
                                                            "
                                                        >
                                                            {/* {item.variant.color} */}
                                                            {
                                                                item.phone
                                                                    ?.variant
                                                                    ?.color
                                                            }
                                                        </span>
                                                    )}

                                                    {item.variant?.storage && (
                                                        <span
                                                            className="
                                                                bg-blue-100
                                                                text-blue-700
                                                                dark:bg-blue-900/30
                                                                dark:text-blue-400
                                                                px-3
                                                                py-1
                                                                rounded-full
                                                                text-xs
                                                            "
                                                        >
                                                            {
                                                                item.variant
                                                                    .storage
                                                            }{" "}
                                                            {
                                                                item.phone
                                                                    ?.variant
                                                                    ?.storage
                                                            }
                                                            GB
                                                        </span>
                                                    )}
                                                    {item.phone?.variant
                                                        ?.storage && (
                                                        <span
                                                            className="
                                                                bg-blue-100
                                                                text-blue-700
                                                                dark:bg-blue-900/30
                                                                dark:text-blue-400
                                                                px-3
                                                                py-1
                                                                rounded-full
                                                                text-xs
                                                            "
                                                        >
                                                            {
                                                                item.phone
                                                                    ?.variant
                                                                    ?.storage
                                                            }
                                                            GB
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            {/* RIGHT */}
                                            <div className="text-right">
                                                <p
                                                    className="
                                                        text-sm
                                                        text-gray-500
                                                        dark:text-gray-400
                                                    "
                                                >
                                                    Quantité
                                                </p>

                                                <p
                                                    className="
                                                        text-lg
                                                        font-bold
                                                        text-gray-800
                                                        dark:text-white
                                                    "
                                                >
                                                    {item.quantity || 1}
                                                </p>

                                                <p
                                                    className="
                                                        text-sm
                                                        text-gray-500
                                                        dark:text-gray-400
                                                        mt-3
                                                    "
                                                >
                                                    Prix unitaire
                                                </p>

                                                <p
                                                    className="
                                                        font-semibold
                                                        text-gray-800
                                                        dark:text-white
                                                    "
                                                >
                                                    {Number(
                                                        item.price,
                                                    ).toLocaleString()}{" "}
                                                    FCFA
                                                </p>

                                                <p
                                                    className="
                                                        text-xl
                                                        font-bold
                                                        text-green-600
                                                        mt-3
                                                    "
                                                >
                                                    {(
                                                        Number(item.price) *
                                                        Number(
                                                            item.quantity || 1,
                                                        )
                                                    ).toLocaleString()}{" "}
                                                    FCFA
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* FOOTER */}
                        <div
                            className="
                                border-t
                                border-gray-100
                                dark:border-gray-800
                                p-8
                                bg-gray-50
                                dark:bg-gray-800/40
                            "
                        >
                            <div
                                className="
                                    flex
                                    flex-col
                                    md:flex-row
                                    justify-between
                                    gap-6
                                "
                            >
                                {/* SIGNATURES */}
                                <div
                                    className="
                                        grid
                                        grid-cols-2
                                        gap-8
                                        flex-1
                                    "
                                >
                                    <div>
                                        <p
                                            className="
                                                text-sm
                                                text-gray-500
                                                dark:text-gray-400
                                                mb-10
                                            "
                                        >
                                            Signature client
                                        </p>

                                        <div
                                            className="
                                                border-t
                                                border-gray-400
                                                dark:border-gray-600
                                            "
                                        ></div>
                                    </div>

                                    <div>
                                        <p
                                            className="
                                                text-sm
                                                text-gray-500
                                                dark:text-gray-400
                                                mb-10
                                            "
                                        >
                                            Signature TCF
                                        </p>

                                        <div
                                            className="
                                                border-t
                                                border-gray-400
                                                dark:border-gray-600
                                            "
                                        ></div>
                                    </div>
                                </div>

                                {/* TOTAL */}
                                <div
                                    className="
                                        bg-white
                                        dark:bg-gray-900
                                        border
                                        border-gray-200
                                        dark:border-gray-700
                                        rounded-3xl
                                        p-6
                                        min-w-[260px]
                                    "
                                >
                                    <div
                                        className="
                                            flex
                                            justify-between
                                            mb-3
                                        "
                                    >
                                        <span
                                            className="
                                                text-gray-500
                                                dark:text-gray-400
                                            "
                                        >
                                            Total facture
                                        </span>

                                        <span
                                            className="
                                                font-bold
                                                text-gray-800
                                                dark:text-white
                                            "
                                        >
                                            {sale.total} FCFA
                                        </span>
                                    </div>

                                    <div
                                        className="
                                            flex
                                            justify-between
                                            mb-3
                                        "
                                    >
                                        <span
                                            className="
                                                text-gray-500
                                                dark:text-gray-400
                                            "
                                        >
                                            Payé
                                        </span>

                                        <span
                                            className="
                                                font-bold
                                                text-green-600
                                            "
                                        >
                                            {sale.paid || 0} FCFA
                                        </span>
                                    </div>

                                    <div
                                        className="
                                            flex
                                            justify-between
                                        "
                                    >
                                        <span
                                            className="
                                                text-gray-500
                                                dark:text-gray-400
                                            "
                                        >
                                            Reste
                                        </span>

                                        <span
                                            className="
                                                font-bold
                                                text-red-500
                                            "
                                        >
                                            {sale.remaining || 0} FCFA
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
