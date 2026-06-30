// import { useState } from "react";
// import { router, Link } from "@inertiajs/react";
// import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
// import {
//     Users,
//     UserStar,
//     Package,
//     Package2,
//     PackagePlus,
//     Smartphone,
//     Boxes,
//     ShoppingCart,
//     Wrench,
//     Store,
//     BarChart3,
//     FileBarChart2Icon,
//     ClipboardList,
//     Shield,
//     Settings,
//     ChevronDown,
//     Truck,
//     Layers3,
//     BoxesIcon,
//     GitBranch,
//     Camera,
//     ScanLine,
//     History,
//     Award,
//     Trophy,
//     TriangleAlert,
//     Bookmark,
//     Building2,
//     BadgeCheck,
//     HardDrive,
//     BadgeCentIcon,
//     BadgeCent,
//     Clock3

// } from "lucide-react";

// export default function Index({
//     totalPhones,
//     soldPhones,
//     reservedPhones,
//     purchaseValue,
//     saleValue,
//     potentialProfit,
//     rotationRate,

//     brands = [],
//     models = [],
//     storages = [],
//     arrivals = [],
//     bestSellers = [],
//     lowStock = [],
//     mostProfitable = [],
//     deadStock = [],
// }) {
//     const [view, setView] = useState("brands");

//     const buttonClass = (name) =>
//         `px-4 py-2 rounded-2xl transition-all
//         ${
//             view === name
//                 ? "bg-blue-600 text-white dark:text-gray-900 font-bold"
//                 : "bg-white dark:text-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700"
//         }`;
//     return (
//         <AuthenticatedLayout>
//             <div className="p-6">
//                 <h1
//                     className="text-3xl font-bold mb-6 text-gray-800
//                                 dark:text-white"
//                 >
//                     <Smartphone /> Inventaire Téléphones
//                 </h1>

//                 <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
//                     <div className="bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm">
//                         <p
//                             className="text-gray-800
//                                 dark:text-white"
//                         >
//                             Stock
//                         </p>
//                         <h2
//                             className="text-3xl font-bold text-gray-800
//                                 dark:text-white"
//                         >
//                             {totalPhones}
//                         </h2>
//                     </div>

//                     <div className="bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm">
//                         <p
//                             className="text-gray-800
//                                 dark:text-white"
//                         >
//                             Vendus
//                         </p>
//                         <h2 className="text-3xl font-bold text-green-600">
//                             {soldPhones}
//                         </h2>
//                     </div>

//                     <div className="bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm">
//                         <p
//                             className="text-gray-800
//                                 dark:text-white"
//                         >
//                             Réservés
//                         </p>
//                         <h2 className="text-3xl font-bold text-yellow-500">
//                             {reservedPhones}
//                         </h2>
//                     </div>

//                     <div className="bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm">
//                         <p
//                             className="text-gray-800
//                                 dark:text-white"
//                         >
//                             Valeur Achat
//                         </p>
//                         <h2
//                             className="font-bold text-gray-800
//                                 dark:text-white"
//                         >
//                             {purchaseValue.toLocaleString()} FCFA
//                         </h2>
//                     </div>

//                     <div className="bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm">
//                         <p
//                             className="text-gray-800
//                                 dark:text-white"
//                         >
//                             Valeur Vente
//                         </p>
//                         <h2
//                             className="font-bold text-gray-800
//                                 dark:text-white"
//                         >
//                             {saleValue.toLocaleString()} FCFA
//                         </h2>
//                     </div>

//                     <div className="bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm">
//                         <p
//                             className="text-gray-800
//                                 dark:text-white"
//                         >
//                             Marge
//                         </p>
//                         <h2 className="font-bold text-green-600">
//                             {potentialProfit.toLocaleString()} FCFA
//                         </h2>
//                     </div>
//                 </div>
//                 <div className="flex flex-wrap gap-3 mb-6">
//                     <button
//                         onClick={() => setView("brands")}
//                         className={buttonClass("brands")}
//                     >
//                         <BadgeCheck />Marques
//                     </button>

//                     <button
//                         onClick={() => setView("models")}
//                         className={buttonClass("models")}
//                     >
//                         <Smartphone /> Modèles
//                     </button>

//                     <button
//                         onClick={() => setView("storages")}
//                         className={buttonClass("storages")}
//                     >
//                         <HardDrive /> Capacités
//                     </button>

//                     <button
//                         onClick={() => setView("arrivals")}
//                         className={buttonClass("arrivals")}
//                     >
//                         <PackagePlus /> Arrivages
//                     </button>

//                     <button
//                         onClick={() => setView("best")}
//                         className={buttonClass("best")}
//                     >
//                         <Trophy /> Top ventes
//                     </button>

//                     <button
//                         onClick={() => setView("low")}
//                         className={buttonClass("low")}
//                     >
//                         <TriangleAlert /> Stock faible
//                     </button>

//                     <button
//                         onClick={() => setView("analytics")}
//                         className={buttonClass("analytics")}
//                     >
//                         <BarChart3 /> Analyse
//                     </button>
//                 </div>
//                 <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 shadow-sm">
//                     {view === "brands" && (
//                         <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
//                             {brands.map((brand, index) => (
//                                 <div
//                                     key={index}
//                                     className="
//                 border
//                 border-gray-200
//                 dark:border-gray-700
//                 rounded-2xl
//                 p-5
//             "
//                                 >
//                                     <p
//                                         className="text-gray-800
//                                 dark:text-white"
//                                     >
//                                         {brand.brand}
//                                     </p>

//                                     <h2
//                                         className="text-3xl font-bold mt-2 text-gray-800
//                                 dark:text-white"
//                                     >
//                                         {brand.quantity}
//                                     </h2>
//                                 </div>
//                             ))}
//                         </div>
//                     )}
//                     {view === "models" && (
//                         <div className="space-y-2">
//                             {models.map((item, index) => (
//                                 <div
//                                     key={index}
//                                     onClick={() =>
//                                         router.visit(
//                                             `/phone-inventory/model/${item.variant_id}`,
//                                         )
//                                     }
//                                     className="
//         flex
//         justify-between
//         items-center
//         p-3
//         rounded-2xl
//         bg-gray-200
//         dark:bg-gray-800
//         cursor-pointer
//         hover:bg-blue-50
//         dark:hover:bg-blue-900
//     "
//                                 >
//                                     <span
//                                         className="text-gray-800
//                                 dark:text-white"
//                                     >
//                                         {item.label}
//                                     </span>

//                                     <span
//                                         className="
//                 bg-blue-600
//                 text-white
//                 px-3
//                 py-1
//                 rounded-full
//             "
//                                     >
//                                         {item.quantity}
//                                     </span>
//                                 </div>
//                             ))}
//                         </div>
//                     )}
//                     {view === "storages" && (
//                         <div
//                             className="space-y-2 text-gray-800
//                                 dark:text-white
//         p-3
//         rounded-2xl
//         bg-gray-200
//         dark:bg-gray-800
//   "
//                         >
//                             {storages.map((storage, index) => (
//                                 <div
//                                     key={index}
//                                     className="flex justify-between"
//                                 >
//                                     <span>{storage.storage}</span>

//                                     <span className="font-bold">
//                                         {storage.quantity}
//                                     </span>
//                                 </div>
//                             ))}
//                         </div>
//                     )}
//                     {view === "arrivals" && (
//                         <div className="space-y-2">
//                             {arrivals.map((arrival) => (
//                                 <div
//                                     key={arrival.arrival_id}
//                                     className="
//                 flex
//                 justify-between
//                 p-3
//                 rounded-2xl
//                 bg-gray-200
//                 dark:bg-gray-800
//                 cursor-pointer
//                         hover:bg-blue-50
//         dark:hover:bg-blue-900
//             "
//                                 >
//                                     <span
//                                         className="
//             text-blue-600
//             font-semibold
//         "
//                                     >
//                                         <Link
//                                             href={`/arrivals/${arrival.arrival_id}`}
//                                         >
//                                             {arrival.arrival_number}
//                                         </Link>
//                                     </span>

//                                     <span
//                                         className="font-bold text-gray-800
//                                 dark:text-white"
//                                     >
//                                         {arrival.quantity}
//                                     </span>
//                                 </div>
//                             ))}
//                         </div>
//                     )}
//                     {view === "best" && (
//                         <div className="space-y-2">
//                             {bestSellers.map((item, index) => (
//                                 <div
//                                     key={index}
//                                     className="
//                 flex
//                 justify-between
//                 p-3
//                 rounded-2xl
//                 bg-green-50
//                 dark:bg-green-900/20
//             "
//                                 >
//                                     <span
//                                         className="text-gray-800
//                                 dark:text-white"
//                                     >
//                                         {item.name}
//                                     </span>

//                                     <span className="font-bold text-green-600">
//                                         {item.quantity}
//                                     </span>
//                                 </div>
//                             ))}
//                         </div>
//                     )}
//                     {view === "low" && (
//                         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
//                             {lowStock.length === 0 ? (
//                                 <div
//                                     className="text-gray-800
//                                 dark:text-white"
//                                 >
//                                     Aucun produit critique.
//                                 </div>
//                             ) : (
//                                 lowStock.map((item, index) => (
//                                     <div
//                                         key={index}
//                                         className="
//                     bg-red-50
//                     dark:bg-red-900/20
//                     border
//                     border-red-200
//                     dark:border-red-800
//                     rounded-2xl
//                     p-4
//                 "
//                                     >
//                                         <p>{item.label}</p>

//                                         <p
//                                             className="
//                     mt-2
//                     text-red-600
//                     font-bold
//                 "
//                                         >
//                                             {item.quantity} restant(s)
//                                         </p>
//                                     </div>
//                                 ))
//                             )}
//                         </div>
//                     )}
//                     {view === "analytics" && (
//                         <div className="space-y-6">
//                             <div
//                                 className="
//                                 bg-blue-50
//                                 dark:bg-blue-900/20
//                                 rounded-3xl
//                                 p-6
//                                 text-gray-800
//                                 dark:text-white
//                             "
//                             >
//                                 <h2
//                                     className="font-bold text-xl text-gray-800
//                                 dark:text-white"
//                                 >
//                                     <FileBarChart2Icon /> Rotation du stock
//                                 </h2>

//                                 <p
//                                     className="text-5xl font-bold mt-4 text-gray-800
//                                 dark:text-white"
//                                 >
//                                     {rotationRate}%
//                                 </p>
//                             </div>

//                             <div
//                                 className="
//                                 bg-white
//                                 dark:bg-gray-900
//                                 rounded-3xl
//                                 p-6
//                                 text-gray-800
//                                 dark:text-white
//                             "
//                             >
//                                 <h2
//                                     className="font-bold text-xl mb-4 text-gray-800
//                                 dark:text-white"
//                                 >
//                                     <BadgeCent /> Modèles les plus rentables
//                                 </h2>

//                                 {mostProfitable.map((item, index) => (
//                                     <div
//                                         key={index}
//                                         className="
//                                             flex
//                                             justify-between
//                                             py-2
//                                         "
//                                     >
//                                         <span
//                                             className="text-gray-800
//                                 dark:text-white"
//                                         >
//                                             {item.name}
//                                         </span>

//                                         <span className="font-bold text-green-600">
//                                             {item.profit.toLocaleString()} FCFA
//                                         </span>
//                                     </div>
//                                 ))}
//                             </div>

//                             <div
//                                 className="
//                                 bg-white
//                                 dark:bg-gray-900
//                                 rounded-3xl
//                                 p-6
//                                 text-gray-800
//                                 dark:text-white
//                             "
//                             >
//                                 <h2
//                                     className="font-bold text-xl mb-4 text-gray-800
//                                 dark:text-white"
//                                 >
//                                     <Clock3 /> Stock dormant
//                                 </h2>

//                                 {deadStock.length === 0 ? (
//                                     <p
//                                         className="text-gray-800
//                                 dark:text-white"
//                                     >
//                                         Aucun téléphone dormant.
//                                     </p>
//                                 ) : (
//                                     deadStock.map((phone) => (
//                                         <div
//                                             key={phone.id}
//                                             className="
//                                                 flex
//                                                 justify-between
//                                                 py-2
//                                             "
//                                         >
//                                             <span
//                                                 className="text-gray-800
//                                 dark:text-white"
//                                             >
//                                                 {phone.variant.product.brand}{" "}
//                                                 {phone.variant.model}
//                                             </span>

//                                             <span className="text-red-500">
//                                                 {phone.created_at}
//                                             </span>
//                                         </div>
//                                     ))
//                                 )}
//                             </div>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </AuthenticatedLayout>
//     );
// }

import { useState } from "react";

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

import InventoryHeader from "@/Components/Inventory/InventoryHeader";
import InventoryStats from "@/Components/Inventory/InventoryStats";
import InventoryTabs from "@/Components/Inventory/InventoryTabs";
import InventoryContent from "@/Components/Inventory/InventoryContent";

export default function Index({
    totalPhones,
    soldPhones,
    reservedPhones,
    repairPhones,

    purchaseValue,
    saleValue,
    potentialProfit,
    rotationRate,

    brands = [],
    models = [],
    storages = [],
    arrivals = [],
    bestSellers = [],
    lowStock = [],
    mostProfitable = [],
    deadStock = [],
}) {
    const [view, setView] = useState("brands");

    return (
        <AuthenticatedLayout>
            <div
                className="
                    p-6
                    space-y-6
                "
            >
                <InventoryHeader />

                <InventoryStats
                    totalPhones={totalPhones}
                    soldPhones={soldPhones}
                    reservedPhones={reservedPhones}
                    repairPhones={repairPhones}
                    purchaseValue={purchaseValue}
                    saleValue={saleValue}
                    potentialProfit={potentialProfit}
                />

                <InventoryTabs view={view} setView={setView} />

                <InventoryContent
                    view={view}
                    data={{
                        brands,
                        models,
                        storages,
                        arrivals,
                        bestSellers,
                        lowStock,
                        mostProfitable,
                        deadStock,
                        rotationRate,
                    }}
                />
            </div>
        </AuthenticatedLayout>
    );
}
