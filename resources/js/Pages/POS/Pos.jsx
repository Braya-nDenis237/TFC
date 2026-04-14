// import { useState, useEffect } from "react";
// import axios from "axios";
// import { router } from "@inertiajs/react";
// import { Html5Qrcode } from "html5-qrcode";

// export default function Pos({variants = []}) {
//     const [search, setSearch] = useState("");
//     const [cart, setCart] = useState([]);
//     const [phone, setPhone] = useState(null);
//     const [client, setClient] = useState("");
//     const [scanner, setScanner] = useState(null);

//     // 🔥 RECHERCHE AUTOMATIQUE
//     useEffect(() => {
//         if (search.length > 15) {
//             axios
//                 .get("/phone/search", {
//                     params: { search },
//                 })
//                 .then((res) => {
//                     if (res.data) {
//                         setPhone(res.data);
//                     } else {
//                         setPhone(null);
//                     }
//                 });
//         }
//     }, [search]);

//     function handleSearch() {
//         axios
//             .get("/phone/search", {
//                 params: { search },
//             })
//             .then((res) => {
//                 if (res.data) {
//                     setPhone(res.data);
//                 } else {
//                     setPhone(null);
//                 }
//             });
//     }

//     // 🔥 SCANNER CAMERA
//     // 🔥 LANCER SCAN
//     function startScan() {
//         const html5QrCode = new Html5Qrcode("reader");
//         //         const audio = new Audio('/beep.mp3')
//         // audio.play()

//         setScanner(html5QrCode);

//         html5QrCode.start(
//             { facingMode: "environment" },
//             { fps: 10, qrbox: 250 },
//             (decodedText) => {
//                 setSearch(decodedText);
//                 const audio = new Audio("/beep.mp3");
//                 audio.play();
//                 // arrêter après scan
//                 html5QrCode.stop().then(() => {
//                     setScanner(null);
//                 });
//             },
//             (err) => {},
//         );
//     }

//     // 🔥 STOP SCAN (manuel)
//     function stopScan() {
//         if (scanner) {
//             scanner.stop();
//             setScanner(null);
//         }
//     }

//     // Ajouter au panier
//     function addToCart() {
//         if (phone) {
//             setCart([...cart, phone]);
//             setPhone(null);
//             setSearch("");
//         }
//         if (cart.find((item) => item.id === phone.id)) {
//             return;
//         }
//     }

//     function addAccessory(variant) {
//         const qty = prompt("Quantité");

//         if (!qty) return;

//         setCart([
//             ...cart,
//             {
//                 variant_id: variant.id,
//                 name: variant.product.brand + " " + variant.model,
//                 sale_price: 2000, // à remplacer plus tard
//                 quantity: Number(qty),
//             },
//         ]);
//     }

//     // Calcul total
//     function total() {
//         return cart.reduce(
//             (sum, item) => sum + item.sale_price * (item.quantity || 1),
//             0,
//         );
//     }

//     // Vente
//     function sell() {
//         if (cart.length === 0) {
//             alert("Panier vide");
//             return;
//         }
//         router.post(
//             "/sales",
//             {
//                 client_name: client,
//                 items: cart,
//                 total: total(),
//             },
//             {
//                 onSuccess: () => {
//                     // 🔥 reset propre
//                     setCart([]);
//                     setClient("");
//                     setSearch("");
//                     setPhone(null);
//                 },
//             },
//         );
//     }

//     return (
//         <div className="p-6">
//             <button
//                 onClick={startScan}
//                 className="bg-green-500 text-white px-4 py-2"
//             >
//                 Scanner IMEI
//             </button>

//             <button
//                 onClick={stopScan}
//                 className="bg-red-500 text-white px-4 py-2 ml-2"
//             >
//                 Stop
//             </button>

//             <div id="reader" className="mt-4"></div>
//             <h2 className="text-xl font-bold mb-4">POS Vente</h2>

//             {/* Scanner */}
//             <div id="reader" className="mb-4"></div>
//             {scanner && <p>Scanner actif...</p>}

//             {/* Input manuel */}
//             <input
//                 placeholder="Scan IMEI ou REF"
//                 value={search}
//                 onChange={(e) => {
//                     setSearch(e.target.value);
//                     setPhone(null);
//                 }}
//                 className="border p-2"
//             />
//             <button onClick={handleSearch}>Search</button>

//             {variants.map((v) => (
//                 <button onClick={() => addAccessory(v)}>
//                     {v.product.brand} {v.model}
//                 </button>
//             ))}

//             {/* Résultat */}
//             {phone && phone.variant && phone.variant.product && (
//                 <div className="border p-4 mt-4">
//                     <p>
//                         {phone.variant.product.brand} {phone.variant.model}
//                     </p>

//                     <p>IMEI: {phone.imei}</p>

//                     <p>Prix: {phone.sale_price}</p>

//                     <button
//                         onClick={addToCart}
//                         className="bg-green-500 text-white px-3 py-1 mt-2"
//                     >
//                         Ajouter au panier
//                     </button>
//                 </div>
//             )}

//             {search && !phone && (
//                 <p className="text-red-500 mt-2">Téléphone non trouvé</p>
//             )}

//             {/* PANIER */}
//             <h3 className="mt-6 font-bold">Panier</h3>

//             {cart.map((item) => (
//                 <div key={item.id}>
//                     {item.variant.product.brand} {item.variant.model} -{" "}
//                     {item.sale_price}
//                 </div>
//             ))}
//             {cart.map((item) => (
//                 <div key={item.id || item.variant_id}>
//                     {item.name}
//                     {item.quantity && ` x${item.quantity}`}- {item.sale_price}
//                 </div>
//             ))}

//             <p className="mt-4 font-bold">Total: {total()}</p>

//             <input
//                 placeholder="Nom du client"
//                 value={client}
//                 onChange={(e) => setClient(e.target.value)}
//                 className="border p-2 mt-2"
//             />

//             <button
//                 onClick={sell}
//                 className="bg-blue-500 text-white px-4 py-2 mt-4"
//             >
//                 Valider Vente
//             </button>
//         </div>
//     );
// }

import { useState, useEffect } from "react";
import axios from "axios";
import { router } from "@inertiajs/react";
import { Html5Qrcode } from "html5-qrcode";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function Pos({ variants = [], saleId }) {
    const [search, setSearch] = useState("");
    const [cart, setCart] = useState([]);
    const [phone, setPhone] = useState(null);
    // const [client, setClient] = useState("");
    const [scanner, setScanner] = useState(null);
    const [scanning, setScanning] = useState(false);
    const [amountPaid, setAmountPaid] = useState("");
    const [clientName, setClientName] = useState("");
    const [clientPhone, setClientPhone] = useState("");
    const [selectedClient, setSelectedClient] = useState(null);
    const [clients, setClients] = useState([]);

    // 🔍 AUTO SEARCH
    useEffect(() => {
        if (search.length < 5) return;

        axios
            .get("/phone/search", { params: { search } })
            .then((res) => setPhone(res.data || null));
    }, [search]);

    // 📷 START SCAN
    function startScan() {
        if (scanning) return;

        setScanning(true);

        setTimeout(() => {
            const html5QrCode = new Html5Qrcode("reader");
            setScanner(html5QrCode);

            html5QrCode.start(
                { facingMode: "environment" },
                { fps: 10, qrbox: 250 },
                (decodedText) => {
                    setSearch(decodedText);

                    new Audio("/beep.mp3").play();

                    stopScan(html5QrCode);
                },
            );
        }, 200);
    }

    function stopScan(currentScanner = scanner) {
        if (!currentScanner) return;

        currentScanner.stop().catch(() => {});
        setScanner(null);
        setScanning(false);
    }

    // 🛒 ADD PHONE
    function addToCart() {
        if (!phone) return;

        // éviter doublon IMEI
        if (cart.find((item) => item.imei === phone.imei)) {
            alert("Déjà ajouté");
            return;
        }

        setCart([
            ...cart,
            {
                type: "phone",
                id: phone.id,
                imei: phone.imei,
                name: phone.variant.product.brand + " " + phone.variant.model,
                sale_price: phone.sale_price,
                quantity: 1,
            },
        ]);
        alert("Produit ajouté ✅");

        setPhone(null);
        setSearch("");
    }

    // 📦 ACCESSOIRE
    function addAccessory(variant) {
        const qty = parseInt(prompt("Quantité"));
        if (!qty || qty <= 0) return;

        const existing = cart.find((item) => item.variant_id === variant.id);

        if (existing) {
            const newCart = cart.map((item) =>
                item.variant_id === variant.id
                    ? { ...item, quantity: item.quantity + qty }
                    : item,
            );
            setCart(newCart);
            return;
        }

        setCart([
            ...cart,
            {
                type: "accessory",
                variant_id: variant.id,
                name: variant.product.brand + " " + variant.model,
                sale_price: 2000,
                quantity: qty,
            },
        ]);
    }

    // 💰 TOTAL
    function total() {
        return cart.reduce(
            (sum, item) => sum + item.sale_price * item.quantity,
            0,
        );
    }

    // 💸 SELL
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
                client_id: selectedClient, //  si existant
                client_name: clientName, //  fallback
                client_phone: clientPhone,
                // paid: amountPaid,
                remaining: remaining(),
            },
            {
                onSuccess: () => {
                    alert("Vente validée ✅");

                    setCart([]);
                    setClients("");
                    setSearch("");
                    setPhone(null);
                    setAmountPaid("");
                },
                onSuccess: (page) => {
                    router.visit(`/invoices/${page.props.sale_id}`);
                },
            },
        );
        // window.open(`/sales/${saleId}/invoice`, "_blank");
    }

    function removeItem(index) {
        setCart(cart.filter((_, i) => i !== index));
    }
    function updateQty(index, qty) {
        if (qty <= 0) return;

        const newCart = [...cart];
        newCart[index].quantity = qty;

        setCart(newCart);
    }
    function remaining() {
        return total() - (parseInt(amountPaid) || 0);
    }

    function change() {
        const diff = (parseInt(amountPaid) || 0) - total();
        return diff > 0 ? diff : 0;
    }
    // console.log(phone);
    return (
        <AuthenticatedLayout>
            <div className="p-6 space-y-4">
                <h1 className="text-2xl font-bold">🛒 POS Vente</h1>

                {/* SCANNER */}
                <div className="space-x-2">
                    <button
                        onClick={startScan}
                        className="bg-green-600 text-white px-4 py-2 rounded"
                    >
                        Scanner
                    </button>

                    <button
                        onClick={stopScan}
                        className="bg-red-600 text-white px-4 py-2 rounded"
                    >
                        Stop
                    </button>
                </div>

                {scanning && <div id="reader" className="mt-4"></div>}

                {/* SEARCH */}
                <input
                    placeholder="IMEI ou référence"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setPhone(null);
                    }}
                    className="border p-2 w-full"
                />

                {/* RESULT */}
                {phone?.variant?.product ? (
                    <div className="border p-4 bg-green-50">
                        <p>
                            {phone.variant.product.brand} {phone.variant.model}
                        </p>
                        <p>IMEI: {phone.imei}</p>
                        <p>Prix: {phone.sale_price}</p>

                        <button
                            onClick={addToCart}
                            className="bg-green-600 text-white px-3 py-1 mt-2"
                        >
                            Ajouter
                        </button>
                    </div>
                ) : (
                    <p className="text-red-500">
                        Produit invalide (variant manquant)
                    </p>
                )}

                {/* ACCESSOIRES */}
                <div className="flex flex-wrap gap-2">
                    {variants.map((v) => (
                        <button
                            key={v.id}
                            onClick={() => addAccessory(v)}
                            className="bg-gray-200 px-2 py-1 rounded"
                        >
                            {v.product.brand} {v.model}
                        </button>
                    ))}
                </div>

                {/* PANIER */}
                <h3 className="font-bold text-lg mt-6">🧾 Panier</h3>

                <div className="space-y-2">
                    {cart.map((item, index) => (
                        <div
                            key={index}
                            className="flex justify-between items-center border p-3 rounded"
                        >
                            <div>
                                <p className="font-medium">{item.name}</p>

                                {item.type === "accessory" && (
                                    <input
                                        type="number"
                                        value={item.quantity}
                                        onChange={(e) =>
                                            updateQty(
                                                index,
                                                parseInt(e.target.value),
                                            )
                                        }
                                        className="border w-16 mt-1 p-1"
                                    />
                                )}
                            </div>

                            <div className="text-right">
                                <p>{item.sale_price * item.quantity} FCFA</p>
                                <p className="text-xl font-bold mt-4">
                                    💰 Total : {total()} FCFA
                                </p>
                                <div className="mt-6 border p-4 rounded bg-gray-50">
                                    <h3 className="font-bold text-lg mb-2">
                                        💳 Paiement
                                    </h3>

                                    <input
                                        type="number"
                                        placeholder="Montant payé"
                                        value={amountPaid}
                                        onChange={(e) =>
                                            setAmountPaid(e.target.value)
                                        }
                                        className="border p-2 w-full"
                                    />

                                    <p className="mt-2">
                                        🔻 Reste :{" "}
                                        <span
                                            className={
                                                remaining() > 0
                                                    ? "text-red-500"
                                                    : "text-green-600"
                                            }
                                        >
                                            {remaining()} FCFA
                                        </span>
                                    </p>

                                    <p>
                                        💰 Monnaie :{" "}
                                        <span className="font-bold text-green-600">
                                            {change()} FCFA
                                        </span>
                                    </p>
                                </div>

                                <button
                                    onClick={() => removeItem(index)}
                                    className="text-red-500 text-sm"
                                >
                                    Supprimer
                                </button>
                            </div>
                        </div>
                    ))}
                    <p className="font-bold">Total: {total()}</p>

                    <div>
                        <input
                            placeholder="Nom client"
                            value={clientName}
                            onChange={(e) => {
                                setClientName(e.target.value);
                                setSelectedClient(null); // 🔥 important
                            }}
                            className="border p-2 w-full mt-2"
                        />

                        <input
                            placeholder="Téléphone"
                            value={clientPhone}
                            onChange={(e) => {
                                setClientPhone(e.target.value);
                                setSelectedClient(null);
                            }}
                            className="border p-2 w-full mt-2"
                        />
                        <select
                            onChange={(e) => {
                                const client = clients.find(
                                    (c) => c.id == e.target.value,
                                );

                                if (client) {
                                    setSelectedClient(client.id);
                                    setClientName(client.name);
                                    setClientPhone(client.phone);
                                }
                            }}
                            className="border p-2 w-full mt-2"
                        >
                            <option value="">Client existant</option>

                            {clients.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.name} ({c.phone})
                                </option>
                            ))}
                        </select>
                    </div>

                    <button
                        onClick={sell}
                        className="bg-blue-600 text-white px-4 py-2 w-full"
                    >
                        Valider Vente
                    </button>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
