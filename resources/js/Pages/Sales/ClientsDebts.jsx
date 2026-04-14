import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { useState } from "react";
import { router } from "@inertiajs/react";

export default function ClientDebts({ client, sales }) {
    const [selectedSale, setSelectedSale] = useState(null);
    const [amount, setAmount] = useState("");

    function openModal(sale) {
        setSelectedSale(sale);
        setAmount("");
    }

    function closeModal() {
        setSelectedSale(null);
    }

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

    return (
        <AuthenticatedLayout>
            <div className="p-6">
                {/* 🔥 HEADER */}
                <h1 className="text-xl font-bold mb-4">
                    💰 Dettes de {client.name}
                </h1>

                {/* 🔥 TOTAL DETTE */}
                <div className="bg-red-100 p-3 rounded mb-4">
                    Total dette :
                    <span className="font-bold ml-2">
                        {sales.reduce((sum, s) => sum + s.remaining_amount, 0)}
                    </span>
                </div>

                {/* 🔥 LISTE FACTURES */}
                {sales.map((sale) => (
                    <div
                        key={sale.id}
                        className="border p-4 mb-3 rounded bg-white shadow flex justify-between items-center"
                    >
                        <div>
                            <p className="font-semibold">Facture #{sale.id}</p>

                            <p className="text-red-500">
                                Reste: {sale.remaining_amount}
                            </p>
                        </div>

                        <button
                            onClick={() => openModal(sale)}
                            className="bg-green-500 text-white px-3 py-1 rounded"
                        >
                            💰 Encaisser
                        </button>
                    </div>
                ))}

                {/* 🔥 MODAL */}
                {selectedSale && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <div className="bg-white p-6 rounded shadow w-80">
                            <h2 className="text-lg font-bold mb-2">
                                Paiement facture #{selectedSale.id}
                            </h2>

                            <p className="mb-2">
                                Reste: {selectedSale.remaining_amount}
                            </p>

                            <input
                                type="number"
                                placeholder="Montant"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className="border p-2 w-full mb-3"
                            />

                            {/* 🔥 reste après paiement */}
                            {amount && (
                                <p className="text-sm mb-2">
                                    Nouveau reste :
                                    <span className="ml-2 font-bold">
                                        {selectedSale.remaining_amount - amount}
                                    </span>
                                </p>
                            )}

                            <div className="flex justify-between">
                                <button
                                    onClick={closeModal}
                                    className="bg-gray-400 text-white px-3 py-1 rounded"
                                >
                                    Annuler
                                </button>

                                <button
                                    onClick={submitPayment}
                                    className="bg-blue-500 text-white px-3 py-1 rounded"
                                >
                                    Valider
                                </button>
                                <button
                                    onClick={() =>
                                        setAmount(selectedSale.remaining_amount)
                                    }
                                    className="text-sm text-blue-500 mb-2"
                                >
                                    Payer tout
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
