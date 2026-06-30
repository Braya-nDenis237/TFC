import { CreditCard, Wallet, BadgeCent, SquareCheck } from "lucide-react";

import PrimaryButton from "@/Components/Buttons/PrimaryButton";

export default function PosPaymentCard({
    amountPaid,
    setAmountPaid,
    total,
    remaining,
    change,
    onSell,
}) {
    return (
        <div
            className="
                bg-white
                dark:bg-gray-900
                border
                border-gray-200
                dark:border-gray-800
                rounded-3xl
                shadow-sm
                p-6
            "
        >
            {/* Header */}

            <h3
                className="
                    flex
                    items-center
                    gap-2

                    text-xl
                    font-bold

                    text-gray-800
                    dark:text-white

                    mb-5
                "
            >
                <CreditCard size={22} />
                Paiement
            </h3>

            {/* Montant */}

            <input
                type="number"
                placeholder="Montant payé"
                value={amountPaid}
                onChange={(e) => setAmountPaid(e.target.value)}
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
                "
            />

            {/* Résumé */}

            <div className="mt-6 space-y-4">
                <div
                    className="
                        flex
                        justify-between
                        items-center
                    "
                >
                    <span
                        className="
                            flex
                            items-center
                            gap-2

                            text-gray-500
                            dark:text-gray-400
                        "
                    >
                        <Wallet size={18} />
                        Reste
                    </span>

                    <span
                        className={`
                            font-bold
                            ${
                                remaining() > 0
                                    ? "text-red-500"
                                    : "text-green-600"
                            }
                        `}
                    >
                        {remaining().toLocaleString()} FCFA
                    </span>
                </div>

                <div
                    className="
                        flex
                        justify-between
                        items-center
                    "
                >
                    <span
                        className="
                            flex
                            items-center
                            gap-2

                            text-gray-500
                            dark:text-gray-400
                        "
                    >
                        <BadgeCent size={18} />
                        Monnaie
                    </span>

                    <span
                        className="
                            font-bold
                            text-green-600
                        "
                    >
                        {change().toLocaleString()} FCFA
                    </span>
                </div>

                <div
                    className="
                        flex
                        justify-between
                        items-center
                        pt-3
                        border-t
                        border-gray-200
                        dark:border-gray-700
                    "
                >
                    <span
                        className="
                            font-semibold
                            text-gray-800
                            dark:text-white
                        "
                    >
                        Total
                    </span>

                    <span
                        className="
                            text-xl
                            font-bold
                            text-blue-600
                        "
                    >
                        {total().toLocaleString()} FCFA
                    </span>
                </div>
            </div>

            {/* Validation */}

            <PrimaryButton
                responsive
                className="w-full mt-6"
                icon={SquareCheck}
                onClick={onSell}
            >
                Valider la vente
            </PrimaryButton>
        </div>
    );
}
