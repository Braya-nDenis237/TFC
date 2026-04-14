// import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
// import { router } from "@inertiajs/react";

// export default function StockIndex({ variants }) {
//     function addStock(id) {
//         const qty = prompt("Quantité à ajouter");

//         if (!qty) return;

//         router.post("/stock/add", {
//             variant_id: id,
//             quantity: qty,
//         });
//     }

//     function removeStock(id) {
//         const qty = prompt("Quantité à retirer");

//         if (!qty) return;

//         router.post("/stock/remove", {
//             variant_id: id,
//             quantity: qty,
//         });
//     }

//     function adjustStock(variant) {
//         const qty = prompt("Stock réel ?");

//         if (!qty) return;

//         router.post("/stock/adjust", {
//             variant_id: variant.id,
//             quantity: qty,
//         });
//     }

//     return (
//         <AuthenticatedLayout>
//             <div className="p-6">
//                 <h2 className="text-xl font-bold mb-4">Gestion du Stock</h2>

//                 <table className="w-full border">
//                     <thead>
//                         <tr>
//                             <th>Produit</th>
//                             <th>Catégorie</th>
//                             <th>Stock</th>
//                             <th>Actions</th>
//                         </tr>
//                     </thead>

//                     <tbody>
//                         {variants.map((v) => (
//                             <tr key={v.id} className="border">
//                                 <td>
//                                     {v.product.brand} {v.model}
//                                 </td>

//                                 <td>{v.product.category.name}</td>

//                                 <td
//                                     className={
//                                         v.stock?.quantity < 5
//                                             ? "text-red-500"
//                                             : ""
//                                     }
//                                 >
//                                     {v.stock?.quantity || 0}
//                                 </td>

//                                 <td>
//                                     <button
//                                         onClick={() => addStock(v.id)}
//                                         className="bg-green-500 text-white px-2 mr-2"
//                                     >
//                                         + Ajouter
//                                     </button>

//                                     <button
//                                         onClick={() => removeStock(v.id)}
//                                         className="bg-red-500 text-white px-2"
//                                     >
//                                         - Retirer
//                                     </button>
//                                 </td>

//                                 <td
//                                     className={
//                                         (v.stock?.quantity || 0) <=
//                                         (v.stock?.min_stock || 5)
//                                             ? "text-red-500 font-bold"
//                                             : ""
//                                     }
//                                 >
//                                     {v.stock?.quantity || 0}
//                                 </td>
//                                 {(v.stock?.quantity || 0) <=
//                                     (v.stock?.min_stock || 5) && (
//                                     <span className="text-red-500 ml-2">
//                                         ⚠ Stock faible
//                                     </span>
//                                 )}
//                                 <button
//                                     onClick={() => adjustStock(v)}
//                                     className="bg-yellow-500 text-white px-2 ml-2"
//                                 >
//                                     Inventaire
//                                 </button>
//                                 <p>Différence: {newQty - oldQty}</p>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </AuthenticatedLayout>
//     );
// }

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { router } from "@inertiajs/react";
import { useState } from "react";

export default function StockIndex({ variants }) {
    const [modalOpen, setModalOpen] = useState(false);
    const [actionType, setActionType] = useState("");
    const [selectedVariant, setSelectedVariant] = useState(null);
    const [quantity, setQuantity] = useState("");

    // function addStock(id) {
    //     const qty = prompt("Quantité à ajouter");
    //     if (!qty) return;

    //     router.post("/stock/add", {
    //         variant_id: id,
    //         quantity: qty,
    //     });
    // }

    // function removeStock(id) {
    //     const qty = prompt("Quantité à retirer");
    //     if (!qty) return;

    //     router.post("/stock/remove", {
    //         variant_id: id,
    //         quantity: qty,
    //     });
    // }

    // function adjustStock(id) {
    //     const qty = prompt("Stock réel ?");
    //     if (!qty) return;

    //     router.post("/stock/adjust", {
    //         variant_id: id,
    //         quantity: qty,
    //     });
    // }

    function openModal(type, variant) {
        setActionType(type);
        setSelectedVariant(variant);
        setQuantity("");
        setModalOpen(true);
    }

    function closeModal() {
        setModalOpen(false);
    }

    function submit() {
        if (!quantity || quantity <= 0) {
            alert("Quantité invalide");
            return;
        }

        let url = "";

        if (actionType === "add") url = "/stock/add";
        if (actionType === "remove") url = "/stock/remove";
        if (actionType === "remove" && quantity > stock) {
            alert("Stock insuffisant");
        }
        if (actionType === "adjust") url = "/stock/adjust";

        router.post(
            url,
            {
                variant_id: selectedVariant.id,
                quantity,
            },
            {
                onSuccess: () => closeModal(),
            },
        );
    }

    return (
        <AuthenticatedLayout>
            <div className="p-6">
                <h2 className="text-xl font-bold mb-4">📦 Gestion du Stock</h2>

                <table className="w-full border bg-white shadow rounded">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-2">Produit</th>
                            <th>Catégorie</th>
                            <th>Stock</th>
                            <th>Statut</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {variants.map((v) => {
                            const qty = v.stock?.quantity || 0;
                            const min = v.stock?.min_stock || 5;
                            const isLow = qty <= min;

                            return (
                                <tr key={v.id} className="border-t">
                                    <td className="p-2">
                                        {v.product.brand} {v.model}
                                    </td>

                                    <td>{v.product.category.name}</td>

                                    <td
                                        className={
                                            isLow
                                                ? "text-red-500 font-bold"
                                                : ""
                                        }
                                    >
                                        {qty}
                                    </td>

                                    {/* 🔥 STATUT */}
                                    <td>
                                        {isLow ? (
                                            <span className="text-red-500">
                                                ⚠ Stock faible
                                            </span>
                                        ) : (
                                            <span className="text-green-600">
                                                ✔ OK
                                            </span>
                                        )}
                                    </td>

                                    {/* 🔥 ACTIONS */}
                                    <td className="space-x-2">
                                        <button
                                            onClick={() => openModal("add", v)}
                                        >
                                            + Ajouter
                                        </button>

                                        <button
                                            onClick={() =>
                                                openModal("remove", v)
                                            }
                                        >
                                            - Retirer
                                        </button>

                                        <button
                                            onClick={() =>
                                                openModal("adjust", v)
                                            }
                                        >
                                            Inventaire
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
            {modalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <div className="bg-white p-6 rounded shadow w-80">
                        <h2 className="text-lg font-bold mb-3">
                            {actionType === "add" && "➕ Ajouter stock"}
                            {actionType === "remove" && "➖ Retirer stock"}
                            {actionType === "adjust" && "📊 Inventaire"}
                        </h2>

                        <p className="mb-2">
                            {selectedVariant.product.brand}{" "}
                            {selectedVariant.model}
                        </p>

                        <p className="text-sm text-gray-500 mb-3">
                            Stock actuel :{" "}
                            {selectedVariant.stock?.quantity || 0}
                        </p>

                        <input
                            type="number"
                            placeholder="Quantité"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            className="border p-2 w-full mb-3"
                        />

                        {/* 🔥 différence inventaire */}
                        {actionType === "adjust" && quantity && (
                            <p className="text-sm mb-2">
                                Différence :
                                <span className="ml-2 font-bold">
                                    {quantity -
                                        (selectedVariant.stock?.quantity || 0)}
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
                                onClick={submit}
                                className="bg-blue-500 text-white px-3 py-1 rounded"
                            >
                                Valider
                            </button>
                            <button onClick={() => setQuantity(10)}>+10</button>
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
