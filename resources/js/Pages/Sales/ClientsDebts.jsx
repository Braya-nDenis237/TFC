import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { useState } from "react";
import { router } from "@inertiajs/react";

export default function ClientDebts({ client, sales = [] }) {
    /*
    |--------------------------------------------------------------------------
    | STATES
    |--------------------------------------------------------------------------
    */

    const [selectedSale, setSelectedSale] = useState(null);
    const [amount, setAmount] = useState("");

    /*
    |--------------------------------------------------------------------------
    | 📂 OPEN MODAL
    |--------------------------------------------------------------------------
    */

    function openModal(sale) {
        setSelectedSale(sale);
        setAmount("");
    }

    /*
    |--------------------------------------------------------------------------
    | ❌ CLOSE MODAL
    |--------------------------------------------------------------------------
    */

    function closeModal() {
        setSelectedSale(null);
    }

    /*
    |--------------------------------------------------------------------------
    | 💳 SUBMIT PAYMENT
    |--------------------------------------------------------------------------
    */

    function submitPayment() {
        if (!amount || amount <= 0) {
            alert("Montant invalide");

            return;
        }

        if (amount > selectedSale.remaining_amount) {
            alert("Montant trop élevé");

            return;
        }

        router.post(
            `/sales/${selectedSale.id}/pay`,

            {
                amount,
            },

            {
                onSuccess: () => {
                    closeModal();
                },
            },
        );
    }

    /*
    |--------------------------------------------------------------------------
    | 💰 TOTAL DEBT
    |--------------------------------------------------------------------------
    */

    const totalDebt = sales.reduce(
        (sum, s) => sum + s.remaining_amount,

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
                            💰 Dettes Client
                        </h1>

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-1
                            "
                        >
                            Suivi des paiements et crédits
                        </p>
                    </div>

                    {/* CLIENT CARD */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            px-5
                            py-4
                            shadow-sm
                            min-w-[250px]
                        "
                    >
                        <p
                            className="
                                text-sm
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            Client
                        </p>

                        <h3
                            className="
                                text-xl
                                font-bold
                                text-gray-800
                                dark:text-white
                                mt-1
                            "
                        >
                            {client.name}
                        </h3>

                        <p
                            className="
                                text-sm
                                text-gray-500
                                dark:text-gray-400
                                mt-1
                            "
                        >
                            {client.phone}
                        </p>
                    </div>
                </div>

                {/* TOTAL DEBT */}
                <div
                    className="
                        bg-red-50
                        dark:bg-red-900/20
                        border
                        border-red-200
                        dark:border-red-800
                        rounded-3xl
                        p-6
                        shadow-sm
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

                    <h2
                        className="
                            text-4xl
                            font-bold
                            text-red-600
                            dark:text-red-400
                            mt-2
                        "
                    >
                        {totalDebt} FCFA
                    </h2>
                </div>

                {/* SALES LIST */}
                <div className="space-y-4">
                    {sales.map((sale) => (
                        <div
                            key={sale.id}
                            className="
                                bg-white
                                dark:bg-gray-900
                                border
                                border-gray-200
                                dark:border-gray-800
                                rounded-3xl
                                p-5
                                shadow-sm
                                flex
                                flex-col
                                md:flex-row
                                justify-between
                                md:items-center
                                gap-4
                                transition-all
                                duration-300
                                hover:shadow-md
                            "
                        >
                            {/* LEFT */}
                            <div>
                                <div
                                    className="
                                        flex
                                        items-center
                                        gap-3
                                        flex-wrap
                                    "
                                >
                                    <h3
                                        className="
                                            text-lg
                                            font-bold
                                            text-gray-800
                                            dark:text-white
                                        "
                                    >
                                        Facture #{sale.id}
                                    </h3>

                                    <span
                                        className="
                                            bg-yellow-100
                                            text-yellow-700
                                            dark:bg-yellow-900/30
                                            dark:text-yellow-400
                                            px-3
                                            py-1
                                            rounded-full
                                            text-xs
                                            font-semibold
                                        "
                                    >
                                        Crédit
                                    </span>
                                </div>

                                <div className="mt-3 space-y-1">
                                    <p
                                        className="
                                            text-gray-500
                                            dark:text-gray-400
                                            text-sm
                                        "
                                    >
                                        Montant total :{" "}
                                        <span
                                            className="
                                                font-semibold
                                                text-gray-700
                                                dark:text-gray-300
                                            "
                                        >
                                            {sale.total} FCFA
                                        </span>
                                    </p>

                                    <p
                                        className="
                                            text-gray-500
                                            dark:text-gray-400
                                            text-sm
                                        "
                                    >
                                        Reste :{" "}
                                        <span
                                            className="
                                                font-bold
                                                text-red-500
                                            "
                                        >
                                            {sale.remaining_amount} FCFA
                                        </span>
                                    </p>

                                    <p
                                        className="
                                            text-xs
                                            text-gray-400
                                            dark:text-gray-500
                                            mt-2
                                        "
                                    >
                                        {new Date(
                                            sale.created_at,
                                        ).toLocaleString()}
                                    </p>
                                </div>
                            </div>

                            {/* ACTION */}
                            <button
                                onClick={() => openModal(sale)}
                                className="
                                    bg-green-600
                                    hover:bg-green-700
                                    text-white
                                    px-5
                                    py-3
                                    rounded-2xl
                                    shadow-sm
                                    hover:shadow-lg
                                    transition-all
                                    duration-300
                                    hover:scale-105
                                "
                            >
                                💳 Encaisser
                            </button>
                        </div>
                    ))}
                </div>

                {/* EMPTY */}
                {sales.length === 0 && (
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-12
                            text-center
                            shadow-sm
                        "
                    >
                        <div className="text-6xl mb-4">✅</div>

                        <h3
                            className="
                                text-xl
                                font-bold
                                text-gray-800
                                dark:text-white
                            "
                        >
                            Aucune dette
                        </h3>

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-2
                            "
                        >
                            Ce client n’a aucun crédit en cours.
                        </p>
                    </div>
                )}

                {/* MODAL */}
                {selectedSale && (
                    <div
                        className="
                            fixed
                            inset-0
                            bg-black/50
                            backdrop-blur-sm
                            flex
                            items-center
                            justify-center
                            z-50
                            p-4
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
                                shadow-2xl
                                w-full
                                max-w-md
                                p-6
                                animate-in
                            "
                        >
                            {/* HEADER */}
                            <div className="mb-5">
                                <h2
                                    className="
                                        text-2xl
                                        font-bold
                                        text-gray-800
                                        dark:text-white
                                    "
                                >
                                    💳 Paiement
                                </h2>

                                <p
                                    className="
                                        text-gray-500
                                        dark:text-gray-400
                                        mt-1
                                    "
                                >
                                    Facture #{selectedSale.id}
                                </p>
                            </div>

                            {/* INFO */}
                            <div
                                className="
                                    bg-gray-50
                                    dark:bg-gray-800
                                    rounded-2xl
                                    p-4
                                    mb-5
                                "
                            >
                                <div
                                    className="
                                    flex
                                    justify-between
                                    mb-2
                                "
                                >
                                    <span
                                        className="
                                            text-gray-500
                                            dark:text-gray-400
                                        "
                                    >
                                        Reste actuel
                                    </span>

                                    <span
                                        className="
                                            font-bold
                                            text-red-500
                                        "
                                    >
                                        {selectedSale.remaining_amount} FCFA
                                    </span>
                                </div>

                                {amount && (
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
                                            Nouveau reste
                                        </span>

                                        <span
                                            className="
                                                font-bold
                                                text-green-600
                                            "
                                        >
                                            {selectedSale.remaining_amount -
                                                amount}{" "}
                                            FCFA
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* INPUT */}
                            <input
                                type="number"
                                placeholder="Montant à encaisser"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className="
                                    w-full
                                    border
                                    border-gray-300
                                    dark:border-gray-700
                                    bg-white
                                    dark:bg-gray-800
                                    dark:text-white
                                    rounded-2xl
                                    p-3
                                    outline-none
                                    focus:ring-2
                                    focus:ring-blue-500
                                    transition-all
                                    duration-300
                                "
                            />

                            {/* QUICK BUTTON */}
                            <button
                                onClick={() =>
                                    setAmount(selectedSale.remaining_amount)
                                }
                                className="
                                    text-blue-600
                                    dark:text-blue-400
                                    text-sm
                                    mt-3
                                    hover:underline
                                "
                            >
                                Payer la totalité
                            </button>

                            {/* ACTIONS */}
                            <div
                                className="
                                    flex
                                    justify-end
                                    gap-3
                                    mt-6
                                "
                            >
                                <button
                                    onClick={closeModal}
                                    className="
                                        px-5
                                        py-3
                                        rounded-2xl
                                        bg-gray-200
                                        dark:bg-gray-700
                                        dark:text-white
                                        hover:bg-gray-300
                                        dark:hover:bg-gray-600
                                        transition-all
                                    "
                                >
                                    Annuler
                                </button>

                                <button
                                    onClick={submitPayment}
                                    className="
                                        px-5
                                        py-3
                                        rounded-2xl
                                        bg-blue-600
                                        hover:bg-blue-700
                                        text-white
                                        shadow-sm
                                        hover:shadow-lg
                                        transition-all
                                        duration-300
                                    "
                                >
                                    ✅ Valider
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
