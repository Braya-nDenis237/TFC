import {
    Banknote,
    RotateCcw,
    BadgeDollarSign,
    Printer,
    Smartphone,
} from "lucide-react";

import WarningButton from "@/Components/Buttons/WarningButton";
import SecondaryButton from "@/Components/Buttons/SecondaryButton";
import SuccessButton from "@/Components/Buttons/SuccessButton";
import PrimaryButton from "@/Components/Buttons/PrimaryButton";

export default function DrawerActions({

    demarchage,

    onPayment,

    onReturn,

    onSale,

    onPrint,

    onPhone,

}) {

    return (

        <div className="mt-8">

            <h3
                className="
                    text-lg
                    font-bold
                    mb-4
                "
            >
                Actions
            </h3>

            <div
                className="
                    flex
                    flex-wrap
                    gap-3
                "
            >

                <WarningButton
                    icon={Banknote}
                    onClick={() =>
                        onPayment(demarchage)
                    }
                >
                    Paiement
                </WarningButton>

                <SecondaryButton
                    icon={RotateCcw}
                    onClick={() =>
                        onReturn(demarchage)
                    }
                >
                    Retour
                </SecondaryButton>

                <SuccessButton
                    icon={BadgeDollarSign}
                    onClick={() =>
                        onSale(demarchage)
                    }
                >
                    Finaliser
                </SuccessButton>

                <PrimaryButton
                    icon={Printer}
                    onClick={() =>
                        onPrint?.(demarchage)
                    }
                >
                    Imprimer
                </PrimaryButton>

                <PrimaryButton
                    icon={Smartphone}
                    onClick={() =>
                        onPhone?.(demarchage)
                    }
                >
                    Téléphone
                </PrimaryButton>

            </div>

        </div>

    );

}