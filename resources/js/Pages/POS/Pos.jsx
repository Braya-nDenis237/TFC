// import { useState, useEffect } from "react";
// import axios from "axios";
// import { router } from "@inertiajs/react";
// import { Html5Qrcode, Html5QrcodeSupportedFormats } from "html5-qrcode";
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
//     Clock3,
//     BadgeDollarSign,
//     LockKeyholeIcon,
//     PackageOpenIcon,
//     Plus,
//     Minus,
//     Activity,
//     Clock4,
//     SquareArrowUpRightIcon,
//     Headphones,
//     ShoppingBasket,
//     User,
//     CreditCard,
//     SquareCheck,
//     WalletIcon,
// } from "lucide-react";

// export default function Pos({ variants = [], clients = [] }) {
//     /*
//     |--------------------------------------------------------------------------
//     | STATES
//     |--------------------------------------------------------------------------
//     */

//     const [search, setSearch] = useState("");
//     const [cart, setCart] = useState([]);
//     const [phone, setPhone] = useState(null);

//     const [scanner, setScanner] = useState(null);
//     const [scanning, setScanning] = useState(false);

//     const [amountPaid, setAmountPaid] = useState("");

//     const [clientName, setClientName] = useState("");
//     const [clientPhone, setClientPhone] = useState("");

//     const [selectedClient, setSelectedClient] = useState(null);

//     /*
//     |--------------------------------------------------------------------------
//     | 🔍 AUTO SEARCH
//     |--------------------------------------------------------------------------
//     */

//     useEffect(() => {
//         if (search.length < 5) return;

//         axios
//             .get("/phone/search", {
//                 params: { search },
//             })
//             .then((res) => {
//                 setPhone(res.data || null);
//             });
//     }, [search]);

//     /*
//     |--------------------------------------------------------------------------
//     |  START SCAN
//     |--------------------------------------------------------------------------
//     */

//     function startScan() {
//         if (scanning) return;

//         setScanning(true);

//         setTimeout(() => {
//             const html5QrCode = new Html5Qrcode("reader");

//             setScanner(html5QrCode);

//             html5QrCode.start(
//                 { facingMode: "environment" },
//                 {
//                     fps: 10,
//                     qrbox: 250,
//                     formatsToSupport: [
//                         Html5QrcodeSupportedFormats.CODE_128,
//                         Html5QrcodeSupportedFormats.EAN_13,
//                         Html5QrcodeSupportedFormats.EAN_8,
//                         Html5QrcodeSupportedFormats.QR_CODE,
//                     ],
//                 },

//                 (decodedText) => {
//                     setSearch(decodedText);

//                     new Audio("/beep.mp3").play();

//                     stopScan(html5QrCode);
//                 },

//                 (errorMessage) => {
//                     // ignore scan errors
//                 },
//             );
//         }, 200);
//     }

//     /*
//     |--------------------------------------------------------------------------
//     |  STOP SCAN
//     |--------------------------------------------------------------------------
//     */

//     async function stopScan(currentScanner = scanner) {
//         if (!currentScanner) return;

//         try {
//             await currentScanner.stop();
//             await currentScanner.clear();
//         } catch (error) {
//             console.log(error);
//         }

//         setScanner(null);
//         setScanning(false);
//     }

//     /*
//     |--------------------------------------------------------------------------
//     |  ADD PHONE
//     |--------------------------------------------------------------------------
//     */
//     console.log(phone);

//     function addToCart() {
//         if (!phone) return;

//         // éviter doublon IMEI
//         if (cart.find((item) => item.imei === phone.imei)) {
//             alert("Déjà ajouté");
//             return;
//         }

//         setCart([
//             ...cart,
//             {
//                 type: "phone",
//                 id: phone.id,
//                 imei: phone.imei,
//                 name: phone.variant.product.brand + " " + phone.variant.model,

//                 sale_price: phone.sale_price,
//                 purchase_price: phone.purchase_price,
//                 quantity: 1,
//             },
//         ]);

//         setPhone(null);
//         setSearch("");
//     }

//     /*
//     |--------------------------------------------------------------------------
//     | 📦 ADD ACCESSORY
//     |--------------------------------------------------------------------------
//     */
//     const [accessorySearch, setAccessorySearch] = useState("");
//     const filteredAccessories =
//         accessorySearch.length >= 2
//             ? variants.filter((v) =>
//                   `${v.product?.brand || ""} ${v.model || ""}`
//                       .toLowerCase()
//                       .includes(accessorySearch.toLowerCase()),
//               )
//             : [];

//     const [accessoryQty, setAccessoryQty] = useState({});

//     function addAccessory(variant, qty) {
//         if (!qty || qty <= 0) return;

//         const stock = variant.stock?.quantity || 0;

//         if (qty > stock) {
//             alert(`Stock insuffisant. Disponible : ${stock}`);
//             return;
//         }

//         const existing = cart.find((item) => item.variant_id === variant.id);

//         if (existing) {
//             const newQty = existing.quantity + qty;

//             if (newQty > stock) {
//                 alert(`Stock insuffisant. Disponible : ${stock}`);
//                 return;
//             }

//             setCart(
//                 cart.map((item) =>
//                     item.variant_id === variant.id
//                         ? { ...item, quantity: newQty }
//                         : item,
//                 ),
//             );

//             return;
//         }

//         setCart([
//             ...cart,
//             {
//                 type: "accessory",
//                 variant_id: variant.id,
//                 name: variant.product.brand + " " + variant.model,
//                 sale_price: variant.sale_price,
//                 quantity: qty,
//                 stock,
//             },
//         ]);
//     }

//     /*
//     |--------------------------------------------------------------------------
//     | 💰 TOTAL
//     |--------------------------------------------------------------------------
//     */

//     function total() {
//         return cart.reduce(
//             (sum, item) => sum + item.sale_price * item.quantity,

//             0,
//         );
//     }

//     /*
//     |--------------------------------------------------------------------------
//     | 🔻 REMAINING
//     |--------------------------------------------------------------------------
//     */

//     function remaining() {
//         return total() - (parseInt(amountPaid) || 0);
//     }

//     /*
//     |--------------------------------------------------------------------------
//     | 💵 CHANGE
//     |--------------------------------------------------------------------------
//     */

//     function change() {
//         const diff = (parseInt(amountPaid) || 0) - total();

//         return diff > 0 ? diff : 0;
//     }

//     /*
//     |--------------------------------------------------------------------------
//     | ❌ REMOVE ITEM
//     |--------------------------------------------------------------------------
//     */

//     function removeItem(index) {
//         setCart(cart.filter((_, i) => i !== index));
//     }

//     /*
//     |--------------------------------------------------------------------------
//     | 🔄 UPDATE QTY
//     |--------------------------------------------------------------------------
//     */

//     function updateQty(index, qty) {
//         if (!qty || qty <= 0) return;

//         const item = cart[index];

//         if (qty > item.stock) {
//             alert(`Stock disponible : ${item.stock}`);
//             return;
//         }

//         const newCart = [...cart];
//         newCart[index].quantity = qty;

//         setCart(newCart);
//     }

//     /*
//     |--------------------------------------------------------------------------
//     | 💸 SELL
//     |--------------------------------------------------------------------------
//     */

//     function sell() {
//         if (cart.length === 0) {
//             alert("Panier vide");
//             return;
//         }

//         if (!amountPaid) {
//             alert("Entrer le montant payé");
//             return;
//         }

//         router.post(
//             "/sales",

//             {
//                 items: cart,

//                 total: total(),

//                 paid: parseInt(amountPaid),

//                 remaining: remaining(),

//                 client_id: selectedClient,

//                 client_name: clientName,

//                 client_phone: clientPhone,
//             },

//             {
//                 // onSuccess: (page) => {
//                 //     setCart([]);
//                 //     setSearch("");
//                 //     setPhone(null);
//                 //     setAmountPaid("");

//                 //     window.open(`/sales/${saleId}/invoice`, "_blank");
//                 // },
//                 onSuccess: () => {
//                     alert("Vente envoyée à la caisse");
//                     setCart([]);
//                     setSearch("");
//                     setPhone(null);
//                     setAmountPaid("");
//                 },
//             },
//         );
//     }
//     // console.log(variants);
//     // console.log("variants", variants);

//     return (
//         <AuthenticatedLayout>
//             <div
//                 className="
//                     transition-colors
//                     duration-300
//                     p-6
//                 "
//             >
//                 <div
//                     className="
//                         grid
//                         grid-cols-1
//                         xl:grid-cols-3
//                         gap-6
//                     "
//                 >
//                     {/* LEFT */}
//                     <div className="xl:col-span-2 space-y-6">
//                         {/* HEADER */}
//                         <div>
//                             <h1
//                                 className="
//                                     text-3xl
//                                     font-bold
//                                     text-gray-800
//                                     dark:text-white
//                                 "
//                             >
//                                 <ShoppingCart /> POS Vente
//                             </h1>

//                             <p
//                                 className="
//                                     text-gray-500
//                                     dark:text-gray-400
//                                     mt-1
//                                 "
//                             >
//                                 Gestion rapide des ventes
//                             </p>
//                         </div>

//                         {/* SEARCH CARD */}
//                         <div
//                             className="
//                                 bg-white
//                                 dark:bg-gray-900
//                                 border
//                                 border-gray-200
//                                 dark:border-gray-800
//                                 rounded-3xl
//                                 shadow-sm
//                                 p-6
//                             "
//                         >
//                             <div
//                                 className="
//                                 flex
//                                 flex-col
//                                 md:flex-row
//                                 gap-3
//                             "
//                             >
//                                 <input
//                                     placeholder="🔍 IMEI ou référence"
//                                     value={search}
//                                     onChange={(e) => {
//                                         setSearch(e.target.value);

//                                         setPhone(null);
//                                     }}
//                                     className="
//                                         flex-1
//                                         border
//                                         border-gray-300
//                                         dark:border-gray-700
//                                         bg-white
//                                         dark:bg-gray-800
//                                         dark:text-white
//                                         rounded-2xl
//                                         p-3
//                                         outline-none
//                                         focus:ring-2
//                                         focus:ring-blue-500
//                                     "
//                                 />

//                                 <button
//                                     onClick={startScan}
//                                     className="
//                                         bg-green-600
//                                         hover:bg-green-700
//                                         text-white
//                                         px-5
//                                         py-3
//                                         rounded-2xl
//                                         transition-all
//                                         duration-300
//                                         hover:scale-105
//                                     "
//                                 >
//                                     <ScanLine /> Scanner
//                                 </button>
//                             </div>

//                             {/* SCANNER */}
//                             {scanning && (
//                                 <div
//                                     className="
//                                         mt-4
//                                         rounded-2xl
//                                         overflow-hidden
//                                         border
//                                         border-gray-200
//                                         dark:border-gray-700
//                                     "
//                                 >
//                                     <div id="reader"></div>

//                                     <button
//                                         type="button"
//                                         onClick={() => stopScan()}
//                                         className="
//         w-full
//         bg-red-600
//         text-white
//         py-3
//     "
//                                     >
//                                         Stop Scanner
//                                     </button>
//                                 </div>
//                             )}

//                             {/* RESULT */}
//                             {phone?.variant?.product && (
//                                 <div
//                                     className="
//                                         mt-6
//                                         border
//                                         border-green-200
//                                         dark:border-green-800
//                                         bg-green-50
//                                         dark:bg-green-900/20
//                                         rounded-3xl
//                                         p-5
//                                     "
//                                 >
//                                     <div
//                                         className="
//                                         flex
//                                         justify-between
//                                         items-center
//                                     "
//                                     >
//                                         <div>
//                                             <h3
//                                                 className="
//                                                     text-lg
//                                                     font-bold
//                                                     text-gray-800
//                                                     dark:text-white
//                                                 "
//                                             >
//                                                 {phone.variant.product.brand}{" "}
//                                                 {phone.variant.model}
//                                             </h3>

//                                             <p
//                                                 className="
//                                                     text-sm
//                                                     text-gray-500
//                                                     dark:text-gray-400
//                                                     mt-1
//                                                 "
//                                             >
//                                                 IMEI : {phone.imei}
//                                             </p>

//                                             <p
//                                                 className="
//                                                     text-green-600
//                                                     dark:text-green-400
//                                                     font-bold
//                                                     mt-2
//                                                 "
//                                             >
//                                                 {phone.sale_price} FCFA
//                                             </p>
//                                         </div>

//                                         <button
//                                             onClick={addToCart}
//                                             className="
//                                                 bg-green-600
//                                                 hover:bg-green-700
//                                                 text-white
//                                                 px-5
//                                                 py-3
//                                                 rounded-2xl
//                                                 transition-all
//                                                 duration-300
//                                                 hover:scale-105
//                                             "
//                                         >
//                                             Ajouter
//                                         </button>
//                                     </div>
//                                 </div>
//                             )}
//                         </div>

//                         {/* ACCESSORIES */}

//                         <div
//                             className="
//         bg-white
//         dark:bg-gray-900
//         border
//         border-gray-200
//         dark:border-gray-800
//         rounded-3xl
//         shadow-sm
//         p-6
//     "
//                         >
//                             <h3
//                                 className="
//             text-xl
//             font-bold
//             text-gray-800
//             dark:text-white
//             mb-4
//         "
//                             >
//                                 <Headphones /> Accessoires
//                             </h3>

//                             <input
//                                 type="text"
//                                 placeholder="🔍 Rechercher un accessoire..."
//                                 value={accessorySearch}
//                                 onChange={(e) =>
//                                     setAccessorySearch(e.target.value)
//                                 }
//                                 className="
//             w-full
//             border
//             border-gray-300
//             dark:border-gray-700
//             bg-white
//             dark:bg-gray-800
//             dark:text-white
//             rounded-2xl
//             p-3
//             mb-4
//         "
//                             />

//                             <div className="space-y-2 max-h-72 overflow-y-auto">
//                                 {filteredAccessories.map((v) => (
//                                     <div
//                                         key={v.id}
//                                         className="
//                     flex
//                     justify-between
//                     items-center
//                     border
//                     border-gray-200
//                     dark:border-gray-700
//                     rounded-2xl
//                     p-3
//                 "
//                                     >
//                                         <div>
//                                             <p
//                                                 className="
//                             font-semibold
//                             text-gray-800
//                             dark:text-white
//                         "
//                                             >
//                                                 {v.product.brand} {v.model}
//                                             </p>

//                                             <div className="flex items-center gap-2">
//                                                 <button
//                                                     type="button"
//                                                     onClick={() =>
//                                                         setAccessoryQty(
//                                                             (prev) => ({
//                                                                 ...prev,
//                                                                 [v.id]: Math.max(
//                                                                     1,
//                                                                     (prev[
//                                                                         v.id
//                                                                     ] || 1) - 1,
//                                                                 ),
//                                                             }),
//                                                         )
//                                                     }
//                                                     className="w-8 h-8 rounded-lg bg-gray-200"
//                                                 >
//                                                     -
//                                                 </button>

//                                                 <span>
//                                                     {accessoryQty[v.id] || 1}
//                                                 </span>

//                                                 <button
//                                                     type="button"
//                                                     onClick={() =>
//                                                         setAccessoryQty(
//                                                             (prev) => ({
//                                                                 ...prev,
//                                                                 [v.id]:
//                                                                     (prev[
//                                                                         v.id
//                                                                     ] || 1) + 1,
//                                                             }),
//                                                         )
//                                                     }
//                                                     className="w-8 h-8 rounded-lg bg-gray-200"
//                                                 >
//                                                     +
//                                                 </button>
//                                             </div>

//                                             <p
//                                                 className="
//                             text-xs
//                             text-gray-500
//                             dark:text-gray-400
//                         "
//                                             >
//                                                 Stock :{v.stock?.quantity || 0}
//                                             </p>
//                                         </div>

//                                         <button
//                                             onClick={() =>
//                                                 addAccessory(
//                                                     v,
//                                                     accessoryQty[v.id] || 1,
//                                                 )
//                                             }
//                                             className="                        bg-blue-600
//                         hover:bg-blue-700
//                         text-white
//                         px-4
//                         py-2
//                         rounded-xl
//                         text-sm"
//                                         >
//                                             Ajouter
//                                         </button>
//                                     </div>
//                                 ))}

//                                 {filteredAccessories.length === 0 && (
//                                     <div
//                                         className="
//                     text-center
//                     text-gray-500
//                     py-6
//                 "
//                                     >
//                                         Aucun accessoire recherché
//                                     </div>
//                                 )}
//                                 <p className="text-xs text-gray-500 mb-2">
//                                     {filteredAccessories.length} résultat(s)
//                                 </p>
//                             </div>
//                         </div>
//                     </div>

//                     {/* RIGHT */}
//                     <div className="space-y-6">
//                         {/* CART */}
//                         <div
//                             className="
//                                 bg-white
//                                 dark:bg-gray-900
//                                 border
//                                 border-gray-200
//                                 dark:border-gray-800
//                                 rounded-3xl
//                                 shadow-sm
//                                 p-6
//                             "
//                         >
//                             <h3
//                                 className="
//                                     text-xl
//                                     font-bold
//                                     text-gray-800
//                                     dark:text-white
//                                     mb-5
//                                 "
//                             >
//                                 <ShoppingBasket /> Panier
//                             </h3>

//                             <div className="space-y-3">
//                                 {cart.map((item, index) => (
//                                     <div
//                                         key={index}
//                                         className="
//                                                 border
//                                                 border-gray-200
//                                                 dark:border-gray-700
//                                                 rounded-2xl
//                                                 p-4
//                                             "
//                                     >
//                                         <div
//                                             className="
//                                                 flex
//                                                 justify-between
//                                                 gap-4
//                                             "
//                                         >
//                                             <div>
//                                                 <p
//                                                     className="
//                                                             font-semibold
//                                                             text-gray-800
//                                                             dark:text-white
//                                                         "
//                                                 >
//                                                     {item.name}
//                                                 </p>

//                                                 {item.type === "phone" && (
//                                                     <p
//                                                         className="
//                                                                 text-xs
//                                                                 text-gray-500
//                                                                 dark:text-gray-400
//                                                                 mt-1
//                                                             "
//                                                     >
//                                                         IMEI : {item.imei}
//                                                     </p>
//                                                 )}

//                                                 {item.type === "accessory" && (
//                                                     <input
//                                                         type="number"
//                                                         value={item.quantity}
//                                                         onChange={(e) =>
//                                                             updateQty(
//                                                                 index,
//                                                                 parseInt(
//                                                                     e.target
//                                                                         .value,
//                                                                 ),
//                                                             )
//                                                         }
//                                                         className="
//                                                                 mt-2
//                                                                 w-20
//                                                                 border
//                                                                 border-gray-300
//                                                                 dark:border-gray-700
//                                                                 bg-white
//                                                                 dark:bg-gray-800
//                                                                 dark:text-white
//                                                                 rounded-xl
//                                                                 p-2
//                                                             "
//                                                     />
//                                                 )}
//                                             </div>

//                                             <div className="text-right">
//                                                 <p
//                                                     className="
//                                                             font-bold
//                                                             text-gray-800
//                                                             dark:text-white
//                                                         "
//                                                 >
//                                                     {item.sale_price *
//                                                         item.quantity}{" "}
//                                                     FCFA
//                                                 </p>

//                                                 <button
//                                                     onClick={() =>
//                                                         removeItem(index)
//                                                     }
//                                                     className="
//                                                             text-red-500
//                                                             text-sm
//                                                             mt-2
//                                                         "
//                                                 >
//                                                     Supprimer
//                                                 </button>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 ))}
//                             </div>

//                             {/* TOTAL */}
//                             <div
//                                 className="
//                                     mt-6
//                                     bg-blue-50
//                                     dark:bg-blue-900/20
//                                     border
//                                     border-blue-200
//                                     dark:border-blue-800
//                                     rounded-3xl
//                                     p-5
//                                 "
//                             >
//                                 <div
//                                     className="
//                                     flex
//                                     justify-between
//                                     items-center
//                                 "
//                                 >
//                                     <p
//                                         className="
//                                             text-lg
//                                             font-semibold
//                                             text-gray-800
//                                             dark:text-white
//                                         "
//                                     >
//                                         Total
//                                     </p>

//                                     <p
//                                         className="
//                                             text-2xl
//                                             font-bold
//                                             text-blue-600
//                                             dark:text-blue-400
//                                         "
//                                     >
//                                         {total()} FCFA
//                                     </p>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* CLIENT */}
//                         <div
//                             className="
//                                 bg-white
//                                 dark:bg-gray-900
//                                 border
//                                 border-gray-200
//                                 dark:border-gray-800
//                                 rounded-3xl
//                                 shadow-sm
//                                 p-6
//                             "
//                         >
//                             <h3
//                                 className="
//                                     text-xl
//                                     font-bold
//                                     text-gray-800
//                                     dark:text-white
//                                     mb-5
//                                 "
//                             >
//                                 <User /> Client
//                             </h3>

//                             <div className="space-y-4">
//                                 {/* SELECT CLIENT */}
//                                 <select
//                                     onChange={(e) => {
//                                         const client = clients.find(
//                                             (c) => c.id == e.target.value,
//                                         );

//                                         if (client) {
//                                             setSelectedClient(client.id);

//                                             setClientName(client.name);

//                                             setClientPhone(client.phone);
//                                         }
//                                     }}
//                                     className="
//                                         w-full
//                                         border
//                                         border-gray-300
//                                         dark:border-gray-700
//                                         bg-white
//                                         dark:bg-gray-800
//                                         dark:text-white
//                                         rounded-2xl
//                                         p-3
//                                     "
//                                 >
//                                     <option value="">Client existant</option>

//                                     {clients.map((c) => (
//                                         <option key={c.id} value={c.id}>
//                                             {c.name} ({c.phone})
//                                         </option>
//                                     ))}
//                                 </select>

//                                 {/* NAME */}
//                                 <input
//                                     placeholder="Nom client"
//                                     value={clientName}
//                                     onChange={(e) => {
//                                         setClientName(e.target.value);

//                                         setSelectedClient(null);
//                                     }}
//                                     className="
//                                         w-full
//                                         border
//                                         border-gray-300
//                                         dark:border-gray-700
//                                         bg-white
//                                         dark:bg-gray-800
//                                         dark:text-white
//                                         rounded-2xl
//                                         p-3
//                                     "
//                                 />

//                                 {/* PHONE */}
//                                 <input
//                                     placeholder="Téléphone client"
//                                     value={clientPhone}
//                                     onChange={(e) => {
//                                         setClientPhone(e.target.value);

//                                         setSelectedClient(null);
//                                     }}
//                                     className="
//                                         w-full
//                                         border
//                                         border-gray-300
//                                         dark:border-gray-700
//                                         bg-white
//                                         dark:bg-gray-800
//                                         dark:text-white
//                                         rounded-2xl
//                                         p-3
//                                     "
//                                 />
//                             </div>
//                         </div>

//                         {/* PAYMENT */}
//                         <div
//                             className="
//                                 bg-white
//                                 dark:bg-gray-900
//                                 border
//                                 border-gray-200
//                                 dark:border-gray-800
//                                 rounded-3xl
//                                 shadow-sm
//                                 p-6
//                             "
//                         >
//                             <h3
//                                 className="
//                                     text-xl
//                                     font-bold
//                                     text-gray-800
//                                     dark:text-white
//                                     mb-5
//                                 "
//                             >
//                                 <CreditCard /> Paiement
//                             </h3>

//                             <input
//                                 type="number"
//                                 placeholder="Montant payé"
//                                 value={amountPaid}
//                                 onChange={(e) => setAmountPaid(e.target.value)}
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
//                                 "
//                             />

//                             {/* STATS */}
//                             <div className="mt-5 space-y-3">
//                                 <div
//                                     className="
//                                     flex
//                                     justify-between
//                                 "
//                                 >
//                                     <p
//                                         className="
//                                             text-gray-500
//                                             dark:text-gray-400
//                                         "
//                                     >
//                                         <WalletIcon /> Reste
//                                     </p>

//                                     <p
//                                         className={`
//                                             font-bold
//                                             ${
//                                                 remaining() > 0
//                                                     ? "text-red-500"
//                                                     : "text-green-600"
//                                             }
//                                         `}
//                                     >
//                                         {remaining()} FCFA
//                                     </p>
//                                 </div>

//                                 <div
//                                     className="
//                                     flex
//                                     justify-between
//                                 "
//                                 >
//                                     <p
//                                         className="
//                                             text-gray-500
//                                             dark:text-gray-400
//                                         "
//                                     >
//                                         <BadgeCentIcon /> Monnaie
//                                     </p>

//                                     <p
//                                         className="
//                                             font-bold
//                                             text-green-600
//                                         "
//                                     >
//                                         {change()} FCFA
//                                     </p>
//                                 </div>
//                             </div>

//                             {/* BUTTON */}
//                             <button
//                                 onClick={sell}
//                                 className="
//                                     w-full
//                                     mt-6
//                                     bg-blue-600
//                                     hover:bg-blue-700
//                                     text-white
//                                     py-4
//                                     rounded-2xl
//                                     text-lg
//                                     font-semibold
//                                     shadow-sm
//                                     hover:shadow-lg
//                                     transition-all
//                                     duration-300
//                                     hover:scale-[1.01]
//                                 "
//                             >
//                                 <SquareCheck /> Valider Vente
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </AuthenticatedLayout>
//     );
// }

import { router } from "@inertiajs/react";
import { useState } from "react";

import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

import PosHeader from "@/Components/Pos/PosHeader";
import PosPhoneSearch from "@/Components/Pos/PosPhoneSearch";
import PosAccessorySearch from "@/Components/Pos/PosAccessorySearch";
import PosCart from "@/Components/Pos/PosCart";
import PosClientCard from "@/Components/Pos/PosClientCard";
import PosPaymentCard from "@/Components/Pos/PosPaymentCard";

import useCart from "@/hooks/useCart";
import usePhoneSearch from "@/hooks/usePhoneSearch";
export default function Pos({ variants, clients }) {
    // Hooks

    const {
        cart,
        addPhone,
        addAccessory,
        removeItem,
        updateQty,
        total,
        clearCart,
    } = useCart();

    const { search, setSearch, phone, clearPhone } = usePhoneSearch();

    const [scanning, setScanning] = useState(false);

    // Etats client

    const [amountPaid, setAmountPaid] = useState("");

    const [clientName, setClientName] = useState("");

    const [clientPhone, setClientPhone] = useState("");

    const [selectedClient, setSelectedClient] = useState(null);

    /*
|--------------------------------------------------------------------------
| Reste à payer
|--------------------------------------------------------------------------
*/

    function remaining() {
        return total() - (parseInt(amountPaid) || 0);
    }

    /*
|--------------------------------------------------------------------------
| Monnaie
|--------------------------------------------------------------------------
*/

    function change() {
        const diff = (parseInt(amountPaid) || 0) - total();

        return diff > 0 ? diff : 0;
    }

    /*
|--------------------------------------------------------------------------
| Vente
|--------------------------------------------------------------------------
*/

    function sell() {
        if (cart.length === 0) {
            alert("Panier vide");
            return;
        }

        if (!amountPaid) {
            alert("Entrer le montant payé");
            return;
        }

        router.post(
            "/sales",
            {
                items: cart,

                total: total(),

                paid: parseInt(amountPaid),

                remaining: remaining(),

                client_id: selectedClient,

                client_name: clientName,

                client_phone: clientPhone,
            },
            {
                onSuccess: () => {
                    clearCart();

                    clearPhone();

                    setAmountPaid("");

                    setClientName("");

                    setClientPhone("");

                    setSelectedClient(null);

                    alert("Vente envoyée à la caisse");
                },
            },
        );
    }

    return (
        <AuthenticatedLayout>
            <div className="p-6">
                <PosHeader />

                <div className="grid xl:grid-cols-3 gap-6 mt-6">
                    <div className="xl:col-span-2 space-y-6">
                        <PosPhoneSearch
                            search={search}
                            setSearch={setSearch}
                            phone={phone}
                            clearPhone={clearPhone}
                            scanning={scanning}
                            setScanning={setScanning}
                            addPhone={addPhone}
                        />

                        <PosAccessorySearch
                            variants={variants}
                            addAccessory={addAccessory}
                        />
                    </div>

                    <div className="space-y-6">
                        <PosCart
                            cart={cart}
                            total={total}
                            removeItem={removeItem}
                            updateQty={updateQty}
                        />

                        <PosClientCard
                            clients={clients}
                            selectedClient={selectedClient}
                            setSelectedClient={setSelectedClient}
                            clientName={clientName}
                            setClientName={setClientName}
                            clientPhone={clientPhone}
                            setClientPhone={setClientPhone}
                        />

                        <PosPaymentCard
                            amountPaid={amountPaid}
                            setAmountPaid={setAmountPaid}
                            total={total}
                            remaining={remaining}
                            change={change}
                            onSell={sell}
                        />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
