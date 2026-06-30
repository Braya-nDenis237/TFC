import { router } from "@inertiajs/react";

import WarningButton from "@/Components/Buttons/WarningButton";
import SecondaryButton from "@/Components/Buttons/SecondaryButton";

export default function ReturnModal({
    open,
    demarchage,
    onClose,
}) {
    if (!open || !demarchage) {
        return null;
    }

    function returnStock() {
        router.post(
            `/demarchages/${demarchage.id}/return`,
            {},
            {
                onSuccess: onClose,
            }
        );
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

            <div className="bg-white dark:bg-gray-900 rounded-3xl w-full max-w-lg p-6">

                <h2 className="text-2xl font-bold mb-4">
                    Retour en stock
                </h2>

                <p className="text-gray-500 mb-6">
                    Le téléphone sera remis en stock et retiré du suivi du démarcheur.
                </p>

                <div className="flex justify-end gap-3">

                    <SecondaryButton
                        onClick={onClose}
                    >
                        Annuler
                    </SecondaryButton>

                    <WarningButton
                        onClick={returnStock}
                    >
                        Retourner
                    </WarningButton>

                </div>

            </div>

        </div>
    );
}