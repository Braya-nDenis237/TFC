import {
    Wallet,
    CreditCard,
    Smartphone,
    Landmark,
} from "lucide-react";

export default function PaymentHistory({
    payments = [],
}) {
    if (payments.length === 0) {
        return (
            <div
                className="
                    mt-5
                    p-4
                    rounded-2xl
                    bg-gray-50
                    dark:bg-gray-800
                    text-center
                    text-sm
                    text-gray-500
                "
            >
                Aucun paiement enregistré.
            </div>
        );
    }

    function paymentIcon(method) {
        switch (method) {
            case "cash":
                return Wallet;

            case "orange_money":
                return Smartphone;

            case "mtn_momo":
                return Smartphone;

            case "bank":
                return Landmark;

            default:
                return CreditCard;
        }
    }

    function paymentLabel(method) {
        switch (method) {
            case "cash":
                return "Espèces";

            case "orange_money":
                return "Orange Money";

            case "mtn_momo":
                return "MTN MoMo";

            case "bank":
                return "Virement";

            default:
                return method;
        }
    }

    return (
        <div className="mt-6">

            <h3 className="font-bold mb-4">
                Historique des paiements
            </h3>

            <div className="space-y-3">

                {payments.map((payment) => {

                    const Icon =
                        paymentIcon(
                            payment.payment_method
                        );

                    return (
                        <div
                            key={payment.id}
                            className="
                                flex
                                justify-between
                                items-center
                                rounded-2xl
                                border
                                border-gray-200
                                dark:border-gray-700
                                p-4
                            "
                        >
                            <div className="flex gap-3">

                                <Icon
                                    size={20}
                                />

                                <div>

                                    <p className="font-semibold">
                                        {Number(
                                            payment.amount
                                        ).toLocaleString()} FCFA
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        {paymentLabel(
                                            payment.payment_method
                                        )}
                                    </p>

                                    <p className="text-xs text-gray-400">
                                        {new Date(
                                            payment.payment_date
                                        ).toLocaleString()}
                                    </p>

                                </div>

                            </div>

                            {payment.reference && (
                                <span
                                    className="
                                        text-xs
                                        text-gray-400
                                    "
                                >
                                    {payment.reference}
                                </span>
                            )}

                        </div>
                    );

                })}

            </div>

        </div>
    );
}