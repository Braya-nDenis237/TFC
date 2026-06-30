import { router } from "@inertiajs/react";

import PrimaryButton from "@/Components/Buttons/PrimaryButton";
import SecondaryButton from "@/Components/Buttons/SecondaryButton";

export default function ConfirmSaleModal({
    open,
    demarchage,
    onClose,
}) {
    if (!open || !demarchage) {
        return null;
    }

    function confirmSale() {
        router.post(
            `/demarchages/${demarchage.id}/confirm-sale`,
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
                    Confirmer la vente
                </h2>

                <p className="text-gray-500 mb-6">
                    Cette opération enregistrera définitivement la vente du téléphone.
                </p>

                <div className="flex justify-end gap-3">

                    <SecondaryButton
                        onClick={onClose}
                    >
                        Annuler
                    </SecondaryButton>

                    <PrimaryButton
                        onClick={confirmSale}
                    >
                        Confirmer
                    </PrimaryButton>

                </div>

            </div>

        </div>
    );
}