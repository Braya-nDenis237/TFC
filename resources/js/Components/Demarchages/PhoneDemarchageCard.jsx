import {
    Smartphone,
    User,
    Phone,
    Wallet,
    Calendar,
    RotateCcw,
    Banknote,
    BadgeDollarSign,
} from "lucide-react";

import { router } from "@inertiajs/react";

import InfoRow from "@/Components/UI/InfoRow";
import StatusBadge from "@/Components/UI/StatusBadge";
import ProgressBar from "@/Components/UI/ProgressBar";

import SecondaryButton from "@/Components/Buttons/SecondaryButton";
import WarningButton from "@/Components/Buttons/WarningButton";
import SuccessButton from "@/Components/Buttons/SuccessButton";

export default function PhoneDemarchageCard({
    demarchage,
    onPayment,
}) {
    const expected = Number(
        demarchage.expected_amount
    );

    const received = Number(
        demarchage.received_amount
    );

    const remaining =
        expected - received;

    function returnStock() {
        if (
            !confirm(
                "Remettre ce téléphone en stock ?"
            )
        ) {
            return;
        }

        router.post(
            `/demarchages/${demarchage.id}/return`
        );
    }

    function confirmSale() {
        if (
            !confirm(
                "Confirmer la vente ?"
            )
        ) {
            return;
        }

        router.post(
            `/demarchages/${demarchage.id}/confirm-sale`
        );
    }

    return (
        <div
            className="
                bg-white
                dark:bg-gray-900
                rounded-3xl
                p-6
                border
                border-gray-200
                dark:border-gray-800
                shadow-sm
            "
        >
            {/* HEADER */}

            <div className="flex justify-between items-start">
                <div>
                    <h2 className="flex items-center gap-2 text-xl font-bold">
                        <Smartphone size={22} />

                        {
                            demarchage.phoneDevice
                                ?.variant?.product
                                ?.brand
                        }{" "}
                        {
                            demarchage.phoneDevice
                                ?.variant?.model
                        }
                    </h2>

                    <p className="text-sm text-gray-500 mt-2">
                        IMEI :
                        {" "}
                        {
                            demarchage.phoneDevice
                                ?.imei
                        }
                    </p>
                </div>

                <StatusBadge
                    status={
                        demarchage.status
                    }
                />
            </div>

            {/* INFOS */}

            <div className="grid md:grid-cols-2 gap-4 mt-6">
                <InfoRow
                    icon={User}
                    label="Démarcheur"
                    value={
                        demarchage.name
                    }
                />

                <InfoRow
                    icon={Phone}
                    label="Téléphone"
                    value={
                        demarchage.phone
                    }
                />

                <InfoRow
                    icon={Wallet}
                    label="Montant attendu"
                    value={`${expected.toLocaleString()} FCFA`}
                />

                <InfoRow
                    icon={Wallet}
                    label="Montant reçu"
                    value={`${received.toLocaleString()} FCFA`}
                    valueClass="text-green-600"
                />

                <InfoRow
                    icon={Wallet}
                    label="Reste"
                    value={`${remaining.toLocaleString()} FCFA`}
                    valueClass="text-red-500"
                />

                <InfoRow
                    icon={Calendar}
                    label="Date sortie"
                    value={new Date(
                        demarchage.out_date
                    ).toLocaleDateString()}
                />
            </div>

            {/* BARRE */}

            <ProgressBar
                current={received}
                total={expected}
            />

            {/* NOTES */}

            {demarchage.notes && (
                <div
                    className="
                        mt-5
                        p-4
                        rounded-2xl
                        bg-gray-100
                        dark:bg-gray-800
                        text-sm
                    "
                >
                    📝 {demarchage.notes}
                </div>
            )}

            {/* ACTIONS */}

            <div className="flex flex-wrap gap-3 mt-6">
                <SecondaryButton
                    icon={RotateCcw}
                    onClick={returnStock}
                >
                    Retour Stock
                </SecondaryButton>

                <WarningButton
                    icon={Banknote}
                    onClick={() =>
                        onPayment(
                            demarchage
                        )
                    }
                >
                    Ajouter paiement
                </WarningButton>

                <SuccessButton
                    icon={
                        BadgeDollarSign
                    }
                    onClick={
                        confirmSale
                    }
                >
                    Finaliser vente
                </SuccessButton>
            </div>
        </div>
    );
}