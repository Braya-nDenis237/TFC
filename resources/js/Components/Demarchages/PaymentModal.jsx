import { useEffect } from "react";
import { useForm } from "@inertiajs/react";

import PrimaryButton from "@/Components/Buttons/PrimaryButton";
import SecondaryButton from "@/Components/Buttons/SecondaryButton";

export default function PaymentModal({
    open,
    demarchage,
    onClose,
}) {
    const { data, setData, post, processing, reset } = useForm({
        amount: "",
        payment_method: "cash",
        reference: "",
        notes: "",
    });

    useEffect(() => {
        if (open) {
            reset();

            setData({
                amount: "",
                payment_method: "cash",
                reference: "",
                notes: "",
            });
        }
    }, [open]);

    if (!open || !demarchage) {
        return null;
    }

    const expected = Number(demarchage.expected_amount);

    const received = Number(demarchage.received_amount);

    const remaining = expected - received;

    function submit(e) {
        e.preventDefault();

        post(
            `/demarchages/${demarchage.id}/payments`,
            {
                onSuccess: () => {
                    onClose();
                },
            }
        );
    }

    return (
        <div
            className="
                fixed
                inset-0
                bg-black/50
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
                    rounded-3xl
                    shadow-xl
                    w-full
                    max-w-xl
                    p-6
                "
            >
                <h2 className="text-2xl font-bold mb-6">
                    Ajouter un paiement
                </h2>

                <div className="space-y-2 mb-6">

                    <p className="font-semibold">
                        {demarchage.phoneDevice?.variant?.product?.brand}{" "}
                        {demarchage.phoneDevice?.variant?.model}
                    </p>

                    <p className="text-sm text-gray-500">
                        IMEI :
                        {" "}
                        {demarchage.phoneDevice?.imei}
                    </p>

                    <hr className="my-4" />

                    <div className="flex justify-between">

                        <span>Montant attendu</span>

                        <strong>
                            {expected.toLocaleString()} FCFA
                        </strong>

                    </div>

                    <div className="flex justify-between">

                        <span>Déjà reçu</span>

                        <strong className="text-green-600">
                            {received.toLocaleString()} FCFA
                        </strong>

                    </div>

                    <div className="flex justify-between">

                        <span>Reste</span>

                        <strong className="text-red-500">
                            {remaining.toLocaleString()} FCFA
                        </strong>

                    </div>

                </div>

                <form
                    onSubmit={submit}
                    className="space-y-5"
                >
                    <div>

                        <label className="block mb-2">
                            Montant
                        </label>

                        <input
                            type="number"
                            value={data.amount}
                            onChange={(e) =>
                                setData(
                                    "amount",
                                    e.target.value
                                )
                            }
                            className="
                                w-full
                                border
                                rounded-2xl
                                p-3
                            "
                        />

                    </div>

                    <div>

                        <label className="block mb-2">
                            Mode de paiement
                        </label>

                        <select
                            value={data.payment_method}
                            onChange={(e) =>
                                setData(
                                    "payment_method",
                                    e.target.value
                                )
                            }
                            className="
                                w-full
                                border
                                rounded-2xl
                                p-3
                            "
                        >
                            <option value="cash">
                                Espèces
                            </option>

                            <option value="orange_money">
                                Orange Money
                            </option>

                            <option value="mtn_momo">
                                MTN Mobile Money
                            </option>

                            <option value="bank">
                                Virement bancaire
                            </option>

                        </select>

                    </div>

                    <div>

                        <label className="block mb-2">
                            Référence
                        </label>

                        <input
                            value={data.reference}
                            onChange={(e) =>
                                setData(
                                    "reference",
                                    e.target.value
                                )
                            }
                            className="
                                w-full
                                border
                                rounded-2xl
                                p-3
                            "
                        />

                    </div>

                    <div>

                        <label className="block mb-2">
                            Notes
                        </label>

                        <textarea
                            rows={3}
                            value={data.notes}
                            onChange={(e) =>
                                setData(
                                    "notes",
                                    e.target.value
                                )
                            }
                            className="
                                w-full
                                border
                                rounded-2xl
                                p-3
                            "
                        />

                    </div>

                    <div className="flex justify-end gap-3">

                        <SecondaryButton
                            type="button"
                            onClick={onClose}
                        >
                            Annuler
                        </SecondaryButton>

                        <PrimaryButton
                            type="submit"
                            disabled={processing}
                        >
                            Enregistrer
                        </PrimaryButton>

                    </div>

                </form>
            </div>
        </div>
    );
}