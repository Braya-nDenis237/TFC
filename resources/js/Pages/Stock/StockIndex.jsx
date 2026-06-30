// import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
// import { router, useForm, Link } from "@inertiajs/react";
// import { useState } from "react";
// import {
//     Users,
//     UserStar,
//     PackageOpenIcon,
//     Plus,
//     Minus,
//     Activity,
// } from "lucide-react";

// export default function StockIndex({ variants = [] }) {
//     const [modalOpen, setModalOpen] = useState(false);
//     const [actionType, setActionType] = useState("");
//     const [selectedVariant, setSelectedVariant] = useState(null);
//     const [quantity, setQuantity] = useState("");
//     const [showAccessoryDemarchage, setShowAccessoryDemarchage] =
//         useState(false);

//     // const [selectedVariant, setSelectedVariant] = useState(null);
//     const { data, setData, post, reset } = useForm({
//         variant_id: "",
//         name: "",
//         phone: "",
//         quantity: "",
//         expected_amount: "",
//         notes: "",
//     });

//     /*
//     |--------------------------------------------------------------------------
//     |  OPEN MODAL
//     |--------------------------------------------------------------------------
//     */

//     function openModal(type, variant) {
//         setActionType(type);
//         setSelectedVariant(variant);
//         setQuantity("");
//         setModalOpen(true);
//     }

//     /*
//     |--------------------------------------------------------------------------
//     |  CLOSE MODAL
//     |--------------------------------------------------------------------------
//     */

//     function closeModal() {
//         setModalOpen(false);
//     }

//     /*
//     |--------------------------------------------------------------------------
//     |  SUBMIT
//     |--------------------------------------------------------------------------
//     */

//     function submit() {
//         if (!quantity || quantity <= 0) {
//             alert("Quantité invalide");
//             return;
//         }

//         const currentStock = selectedVariant?.stock?.quantity || 0;

//         if (actionType === "remove" && Number(quantity) > currentStock) {
//             alert("Stock insuffisant");
//             return;
//         }

//         let url = "";

//         if (actionType === "add") {
//             url = "/stock/add";
//         }

//         if (actionType === "remove") {
//             url = "/stock/remove";
//         }

//         if (actionType === "adjust") {
//             url = "/stock/adjust";
//         }

//         router.post(
//             url,
//             {
//                 variant_id: selectedVariant.id,
//                 quantity,
//             },
//             {
//                 onSuccess: () => {
//                     closeModal();
//                 },
//             },
//         );
//     }

//     /*
//     |--------------------------------------------------------------------------
//     |  BADGE STATUS
//     |--------------------------------------------------------------------------
//     */

//     function stockStatus(qty, min) {
//         if (qty <= min) {
//             return (
//                 <span
//                     className="
//                         bg-red-100
//                         text-red-700
//                         dark:bg-red-900/30
//                         dark:text-red-400
//                         px-3
//                         py-1
//                         rounded-full
//                         text-xs
//                         font-semibold
//                     "
//                 >
//                     ⚠ Stock faible
//                 </span>
//             );
//         }

//         return (
//             <span
//                 className="
//                     bg-green-100
//                     text-green-700
//                     dark:bg-green-900/30
//                     dark:text-green-400
//                     px-3
//                     py-1
//                     rounded-full
//                     text-xs
//                     font-semibold
//                 "
//             >
//                 ✔ Disponible
//             </span>
//         );
//     }
//     /*
//     |--------------------------------------------------------------------------
//     |  SUBMIT ACCESSORY DEMARCHAGE
//     |--------------------------------------------------------------------------
//     */
//     function submitAccessoryDemarchage(e) {
//         e.preventDefault();

//         if (parseInt(data.quantity) > selectedVariant.stock.quantity) {
//             alert("Stock insuffisant");
//             return;
//         }

//         post("/accessory-demarchages", {
//             onSuccess: () => {
//                 reset();

//                 setShowAccessoryDemarchage(false);

//                 setSelectedVariant(null);
//             },
//         });
//     }

//     return (
//         <AuthenticatedLayout>
//             {showAccessoryDemarchage && (
//                 <div
//                     className="
//             fixed
//             inset-0
//             bg-black/50
//             flex
//             items-center
//             justify-center
//             z-50
//         "
//                 >
//                     <div
//                         className="
//                 bg-white
//                 dark:bg-gray-900
//                 rounded-3xl
//                 p-8
//                 w-full
//                 max-w-lg
//             "
//                     >
//                         <h2 className="text-2xl font-bold mb-6">
//                             <UserStar /> Sortie Démarcheur
//                         </h2>

//                         {selectedVariant && (
//                             <div className="mb-4 text-sm text-gray-500">
//                                 {selectedVariant.product?.brand}{" "}
//                                 {selectedVariant.model}
//                                 <br />
//                                 Stock disponible :{" "}
//                                 {selectedVariant.stock?.quantity}
//                             </div>
//                         )}

//                         <form
//                             onSubmit={submitAccessoryDemarchage}
//                             className="space-y-4"
//                         >
//                             <input
//                                 placeholder="Nom démarcheur"
//                                 value={data.name}
//                                 onChange={(e) =>
//                                     setData("name", e.target.value)
//                                 }
//                                 className="
//                         w-full
//                         border
//                         rounded-2xl
//                         p-3
//                     "
//                             />

//                             <input
//                                 placeholder="Téléphone"
//                                 value={data.phone}
//                                 onChange={(e) =>
//                                     setData("phone", e.target.value)
//                                 }
//                                 className="
//                         w-full
//                         border
//                         rounded-2xl
//                         p-3
//                     "
//                             />

//                             <input
//                                 type="number"
//                                 placeholder="Quantité"
//                                 value={data.quantity}
//                                 onChange={(e) =>
//                                     setData("quantity", e.target.value)
//                                 }
//                                 className="
//                         w-full
//                         border
//                         rounded-2xl
//                         p-3
//                     "
//                             />

//                             <input
//                                 type="number"
//                                 placeholder="Montant attendu"
//                                 value={data.expected_amount}
//                                 onChange={(e) =>
//                                     setData("expected_amount", e.target.value)
//                                 }
//                                 className="
//                         w-full
//                         border
//                         rounded-2xl
//                         p-3
//                     "
//                             />

//                             <textarea
//                                 rows="3"
//                                 placeholder="Notes"
//                                 value={data.notes}
//                                 onChange={(e) =>
//                                     setData("notes", e.target.value)
//                                 }
//                                 className="
//                         w-full
//                         border
//                         rounded-2xl
//                         resize-none
//                         p-3
//                     "
//                             />

//                             <div className="flex justify-end gap-3">
//                                 <button
//                                     type="button"
//                                     onClick={() => {
//                                         setShowAccessoryDemarchage(false);
//                                         setSelectedVariant(null);
//                                     }}
//                                     className="
//                             bg-gray-300
//                             px-4
//                             py-2
//                             rounded-2xl
//                         "
//                                 >
//                                     Annuler
//                                 </button>

//                                 <button
//                                     type="submit"
//                                     className="
//                             bg-orange-600
//                             text-white
//                             px-5
//                             py-2
//                             rounded-2xl
//                         "
//                                 >
//                                     Confirmer
//                                 </button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             )}
//             <div
//                 className="
//                     transition-colors
//                     duration-300
//                     p-6
//                     space-y-6
//                 "
//             >
//                 {/* HEADER */}
//                 <div
//                     className="         flex
//                                         flex-col
//                                         md:flex-row
//                                         justify-between
//                                         md:items-center
//                                         gap-4"
//                 >
//                     <div>
//                         <h1
//                             className="
//                             text-3xl
//                             font-bold
//                             text-gray-800
//                             dark:text-white
//                         "
//                         >
//                             <PackageOpenIcon /> Gestion du stock
//                         </h1>

//                         <p
//                             className="
//                             text-gray-500
//                             dark:text-gray-400
//                             mt-1
//                         "
//                         >
//                             Gérez les mouvements de stock
//                         </p>
//                     </div>

//                     <div
//                         className="                        flex
//                                         flex-col
//                                         md:flex-row
//                                         justify-between
//                                         md:items-center
//                                         gap-4"
//                     >
//                         <div className="flex gap-3">
//                             <Link
//                                 href="/stock-movements"
//                                 className="
//                                             bg-green-600
//                                             hover:bg-green-700
//                                             text-white
//                                             px-5
//                                             py-3
//                                             rounded-2xl
//                                             shadow-sm
//                                             hover:shadow-lg
//                                             transition-all
//                                             duration-300
//                                             hover:scale-105
//                                         "
//                             >
//                                 Historique Stock Accessoires
//                             </Link>
//                         </div>
//                         <div className="flex gap-3">
//                             <Link
//                                 href="/stock/dashboard"
//                                 className="
//                             bg-blue-600
//                             text-white
//                             px-5
//                             py-3
//                             rounded-2xl
//                             font-semibold
//                         "
//                             >
//                                 Dashboard Stock
//                             </Link>
//                         </div>
//                     </div>
//                 </div>

//                 {/* TABLE CARD */}
//                 <div
//                     className="
//                         bg-white
//                         dark:bg-gray-900
//                         border
//                         border-gray-200
//                         dark:border-gray-800
//                         rounded-3xl
//                         shadow-sm
//                         overflow-hidden
//                         transition-all
//                         duration-300
//                     "
//                 >
//                     <div className="overflow-x-auto">
//                         <table className="w-full text-sm">
//                             {/* TABLE HEADER */}
//                             <thead
//                                 className="
//                                     bg-gray-100
//                                     dark:bg-gray-800
//                                     text-left
//                                 "
//                             >
//                                 <tr>
//                                     <th className="p-4 dark:text-gray-300">
//                                         Produit
//                                     </th>

//                                     <th className="p-4 dark:text-gray-300">
//                                         Catégorie
//                                     </th>

//                                     <th className="p-4 dark:text-gray-300">
//                                         Stock
//                                     </th>

//                                     <th className="p-4 dark:text-gray-300">
//                                         Statut
//                                     </th>

//                                     <th className="p-4 dark:text-gray-300">
//                                         Actions
//                                     </th>
//                                 </tr>
//                             </thead>

//                             {/* BODY */}
//                             <tbody>
//                                 {variants.map((v) => {
//                                     const qty = v.stock?.quantity || 0;

//                                     const min = v.stock?.min_stock || 5;

//                                     const isLow = qty <= min;

//                                     return (
//                                         <tr
//                                             key={v.id}
//                                             className="
//                                                 border-t
//                                                 border-gray-100
//                                                 dark:border-gray-800
//                                                 hover:bg-gray-50
//                                                 dark:hover:bg-gray-800/40
//                                                 transition-all
//                                                 duration-200
//                                             "
//                                         >
//                                             {/* PRODUCT */}
//                                             <td
//                                                 className="
//                                                     p-4
//                                                     font-semibold
//                                                     text-gray-800
//                                                     dark:text-white
//                                                 "
//                                             >
//                                                 {v.product.brand} {v.model}
//                                             </td>

//                                             {/* CATEGORY */}
//                                             <td
//                                                 className="
//                                                     p-4
//                                                     text-gray-700
//                                                     dark:text-gray-300
//                                                 "
//                                             >
//                                                 {v.product.category.name}
//                                             </td>

//                                             {/* STOCK */}
//                                             <td
//                                                 className={`
//                                                     p-4
//                                                     font-bold
//                                                     ${
//                                                         isLow
//                                                             ? "text-red-500"
//                                                             : "text-green-600"
//                                                     }
//                                                 `}
//                                             >
//                                                 {qty}
//                                             </td>

//                                             {/* STATUS */}
//                                             <td className="p-4">
//                                                 {stockStatus(qty, min)}
//                                             </td>

//                                             {/* ACTIONS */}
//                                             <td className="p-4">
//                                                 <div
//                                                     className="
//                                                     flex
//                                                     flex-wrap
//                                                     gap-2
//                                                 "
//                                                 >
//                                                     {/* ADD */}
//                                                     <button
//                                                         onClick={() =>
//                                                             openModal("add", v)
//                                                         }
//                                                         className="
//                                                             bg-green-600
//                                                             hover:bg-green-700
//                                                             text-white
//                                                             px-3
//                                                             py-2
//                                                             rounded-xl
//                                                             text-xs
//                                                             transition-all
//                                                             duration-300
//                                                             hover:scale-105
//                                                         "
//                                                     >
//                                                         <Plus />Ajouter
//                                                     </button>

//                                                     {/* REMOVE */}
//                                                     <button
//                                                         onClick={() =>
//                                                             openModal(
//                                                                 "remove",
//                                                                 v,
//                                                             )
//                                                         }
//                                                         className="
//                                                             bg-red-600
//                                                             hover:bg-red-700
//                                                             text-white
//                                                             px-3
//                                                             py-2
//                                                             rounded-xl
//                                                             text-xs
//                                                             transition-all
//                                                             duration-300
//                                                             hover:scale-105
//                                                         "
//                                                     >
//                                                         <Minus /> Retirer
//                                                     </button>

//                                                     {/* INVENTORY */}
//                                                     <button
//                                                         onClick={() =>
//                                                             openModal(
//                                                                 "adjust",
//                                                                 v,
//                                                             )
//                                                         }
//                                                         className="
//                                                             bg-yellow-500
//                                                             hover:bg-yellow-600
//                                                             text-white
//                                                             px-3
//                                                             py-2
//                                                             rounded-xl
//                                                             text-xs
//                                                             transition-all
//                                                             duration-300
//                                                             hover:scale-105
//                                                         "
//                                                     >
//                                                         <Activity /> Inventaire
//                                                     </button>
//                                                     {/* demarcheur */}
//                                                     <button
//                                                         onClick={() => {
//                                                             setSelectedVariant(
//                                                                 stock.variant,
//                                                             );

//                                                             setData({
//                                                                 variant_id:
//                                                                     stock
//                                                                         .variant
//                                                                         .id,
//                                                                 name: "",
//                                                                 phone: "",
//                                                                 quantity: "",
//                                                                 expected_amount:
//                                                                     "",
//                                                                 notes: "",
//                                                             });

//                                                             setShowAccessoryDemarchage(
//                                                                 true,
//                                                             );
//                                                         }}
//                                                         className="
//         bg-orange-600
//         hover:bg-orange-700
//         text-white
//         px-4
//         py-2
//         rounded-xl
//     "
//                                                     >
//                                                         <UserStar /> Démarcheur
//                                                     </button>
//                                                 </div>
//                                             </td>
//                                         </tr>
//                                     );
//                                 })}
//                             </tbody>
//                         </table>
//                     </div>

//                     {/* EMPTY */}
//                     {variants.length === 0 && (
//                         <div
//                             className="
//                                 p-10
//                                 text-center
//                                 text-gray-500
//                                 dark:text-gray-400
//                             "
//                         >
//                             <div className="text-5xl mb-3">📦</div>

//                             <p className="text-lg font-medium">
//                                 Aucun stock trouvé
//                             </p>
//                         </div>
//                     )}
//                 </div>

//                 {/* MODAL */}
//                 {modalOpen && selectedVariant && (
//                     <div
//                         className="
//                             fixed
//                             inset-0
//                             bg-black/50
//                             backdrop-blur-sm
//                             flex
//                             items-center
//                             justify-center
//                             z-50
//                             p-4
//                         "
//                     >
//                         <div
//                             className="
//                                 bg-white
//                                 dark:bg-gray-900
//                                 border
//                                 border-gray-200
//                                 dark:border-gray-800
//                                 rounded-3xl
//                                 shadow-2xl
//                                 w-full
//                                 max-w-md
//                                 p-6
//                                 animate-in
//                                 fade-in
//                                 zoom-in
//                             "
//                         >
//                             {/* TITLE */}
//                             <h2
//                                 className="
//                                     text-2xl
//                                     font-bold
//                                     text-gray-800
//                                     dark:text-white
//                                     mb-4
//                                 "
//                             >
//                                 {actionType === "add" && "➕ Ajouter stock"}

//                                 {actionType === "remove" && "➖ Retirer stock"}

//                                 {actionType === "adjust" && "📊 Inventaire"}
//                             </h2>

//                             {/* PRODUCT */}
//                             <div className="mb-4">
//                                 <p
//                                     className="
//                                         text-lg
//                                         font-semibold
//                                         text-gray-800
//                                         dark:text-white
//                                     "
//                                 >
//                                     {selectedVariant.product.brand}{" "}
//                                     {selectedVariant.model}
//                                 </p>

//                                 <p
//                                     className="
//                                         text-sm
//                                         text-gray-500
//                                         dark:text-gray-400
//                                         mt-1
//                                     "
//                                 >
//                                     Stock actuel :{" "}
//                                     <span className="font-bold">
//                                         {selectedVariant.stock?.quantity || 0}
//                                     </span>
//                                 </p>
//                             </div>

//                             {/* INPUT */}
//                             <input
//                                 type="number"
//                                 placeholder="Quantité"
//                                 value={quantity}
//                                 onChange={(e) => setQuantity(e.target.value)}
//                                 className="
//                                     w-full
//                                     border
//                                     border-gray-300
//                                     dark:border-gray-700
//                                     bg-white
//                                     dark:bg-gray-800
//                                     dark:text-white
//                                     rounded-2xl
//                                     p-3
//                                     outline-none
//                                     focus:ring-2
//                                     focus:ring-blue-500
//                                     transition-all
//                                     duration-300
//                                 "
//                             />

//                             {/* QUICK BUTTONS */}
//                             <div
//                                 className="
//                                 flex
//                                 gap-2
//                                 mt-3
//                             "
//                             >
//                                 {[1, 5, 10, 20].map((n) => (
//                                     <button
//                                         key={n}
//                                         onClick={() => setQuantity(n)}
//                                         className="
//                                             bg-gray-100
//                                             dark:bg-gray-800
//                                             dark:text-white
//                                             hover:bg-gray-200
//                                             dark:hover:bg-gray-700
//                                             px-3
//                                             py-1
//                                             rounded-xl
//                                             text-sm
//                                             transition
//                                         "
//                                     >
//                                         +{n}
//                                     </button>
//                                 ))}
//                             </div>

//                             {/* DIFFERENCE */}
//                             {actionType === "adjust" && quantity && (
//                                 <div
//                                     className="
//                                         mt-4
//                                         bg-blue-50
//                                         dark:bg-blue-900/20
//                                         border
//                                         border-blue-200
//                                         dark:border-blue-800
//                                         rounded-2xl
//                                         p-3
//                                     "
//                                 >
//                                     <p
//                                         className="
//                                             text-sm
//                                             text-blue-700
//                                             dark:text-blue-300
//                                         "
//                                     >
//                                         Différence :{" "}
//                                         <span className="font-bold">
//                                             {Number(quantity) -
//                                                 (selectedVariant.stock
//                                                     ?.quantity || 0)}
//                                         </span>
//                                     </p>
//                                 </div>
//                             )}

//                             {/* ACTIONS */}
//                             <div
//                                 className="
//                                 flex
//                                 justify-end
//                                 gap-3
//                                 mt-6
//                             "
//                             >
//                                 <button
//                                     onClick={closeModal}
//                                     className="
//                                         bg-gray-200
//                                         dark:bg-gray-700
//                                         dark:text-white
//                                         hover:bg-gray-300
//                                         dark:hover:bg-gray-600
//                                         px-4
//                                         py-2
//                                         rounded-2xl
//                                         transition
//                                     "
//                                 >
//                                     Annuler
//                                 </button>

//                                 <button
//                                     onClick={submit}
//                                     className="
//                                         bg-blue-600
//                                         hover:bg-blue-700
//                                         text-white
//                                         px-5
//                                         py-2
//                                         rounded-2xl
//                                         shadow-sm
//                                         hover:shadow-lg
//                                         transition-all
//                                         duration-300
//                                         hover:scale-105
//                                     "
//                                 >
//                                     Valider
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 )}
//             </div>
//         </AuthenticatedLayout>
//     );
// }

import { useState } from "react";
import { router, useForm } from "@inertiajs/react";

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

import StockHeader from "@/Components/Stock/StockHeader";
import StockStats from "@/Components/Stock/StockStats";
import StockTable from "@/Components/Stock/StockTable";

import StockMovementModal from "@/Components/Stock/StockMovementModal";
import AccessoryDemarchageModal from "@/Components/Stock/AccessoryDemarchageModal";

export default function StockIndex({ variants = [] }) {
    /*
    |--------------------------------------------------------------------------
    | States
    |--------------------------------------------------------------------------
    */

    const [modalOpen, setModalOpen] = useState(false);

    const [actionType, setActionType] = useState("");

    const [selectedVariant, setSelectedVariant] = useState(null);

    const [showAccessoryDemarchage, setShowAccessoryDemarchage] =
        useState(false);

    /*
    |--------------------------------------------------------------------------
    | Form
    |--------------------------------------------------------------------------
    */

    const { data, setData, post, processing, reset } = useForm({
        variant_id: "",
        name: "",
        phone: "",
        quantity: "",
        expected_amount: "",
        notes: "",
    });

    /*
    |--------------------------------------------------------------------------
    | Open Movement Modal
    |--------------------------------------------------------------------------
    */

    function openModal(type, variant) {
        setActionType(type);

        setSelectedVariant(variant);

        setModalOpen(true);
    }

    /*
    |--------------------------------------------------------------------------
    | Close Movement Modal
    |--------------------------------------------------------------------------
    */

    function closeModal() {
        setModalOpen(false);

        setSelectedVariant(null);
    }

    /*
    |--------------------------------------------------------------------------
    | Submit Movement
    |--------------------------------------------------------------------------
    */

    function submitMovement(quantity) {
        let url = "";

        switch (actionType) {
            case "add":
                url = "/stock/add";
                break;

            case "remove":
                url = "/stock/remove";
                break;

            case "adjust":
                url = "/stock/adjust";
                break;

            default:
                return;
        }

        router.post(
            url,
            {
                variant_id: selectedVariant.id,
                quantity,
            },
            {
                onSuccess: () => {
                    closeModal();
                },
            },
        );
    } /*
    |--------------------------------------------------------------------------
    | Submit Demarchage
    |--------------------------------------------------------------------------
    */

    function submitAccessoryDemarchage(e) {
        e.preventDefault();

        if (parseInt(data.quantity) > (selectedVariant?.stock?.quantity || 0)) {
            alert("Stock insuffisant");
            return;
        }

        post("/accessory-demarchages", {
            onSuccess: () => {
                reset();

                setShowAccessoryDemarchage(false);

                setSelectedVariant(null);
            },
        });
    }

    /*
    |--------------------------------------------------------------------------
    | Render
    |--------------------------------------------------------------------------
    */

    return (
        <AuthenticatedLayout>
            <div
                className="
                    p-6
                    space-y-6
                "
            >
                <StockHeader />
                <StockStats variants={variants} />
                <StockTable
                    variants={variants}
                    onAdd={(variant) => openModal("add", variant)}
                    onRemove={(variant) => openModal("remove", variant)}
                    onAdjust={(variant) => openModal("adjust", variant)}
                    onDemarchage={(variant) => {
                        setSelectedVariant(variant);

                        setData({
                            variant_id: variant.id,
                            name: "",
                            phone: "",
                            quantity: "",
                            expected_amount: "",
                            notes: "",
                        });

                        setShowAccessoryDemarchage(true);
                    }}
                />{" "}
                {/* Mouvement de stock */}
                <StockMovementModal
                    open={modalOpen}
                    type={actionType}
                    variant={selectedVariant}
                    onClose={closeModal}
                    onSubmit={submitMovement}
                />
                {/* Sortie démarcheur */}
                <AccessoryDemarchageModal
                    open={showAccessoryDemarchage}
                    variant={selectedVariant}
                    data={data}
                    setData={setData}
                    processing={processing}
                    onClose={() => {
                        setShowAccessoryDemarchage(false);
                        setSelectedVariant(null);

                        reset();
                    }}
                    onSubmit={submitAccessoryDemarchage}
                />
            </div>
        </AuthenticatedLayout>
    );
}
