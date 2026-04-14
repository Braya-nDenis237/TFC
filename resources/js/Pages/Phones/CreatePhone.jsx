// import { useForm } from "@inertiajs/react";
// import { Html5QrcodeScanner } from "html5-qrcode";
// import { useEffect } from "react";

// export default function CreatePhone({ variants }) {
//     const { data, setData, post } = useForm({
//         variant_id: "",
//         imei: "",
//         reference_code: "",
//         condition: "neuf",
//         purchase_price: "",
//         sale_price: "",
//     });

//     function submit(e) {
//         e.preventDefault();
//         post("/phones");
//     }

//     useEffect(() => {
//         const scanner = new Html5QrcodeScanner(
//             "reader",
//             { fps: 10, qrbox: 250 },
//             false,
//         );

//         scanner.render((decodedText) => {
//             setData("imei", decodedText);

//             scanner.clear(); // stop après scan
//         });
//     }, []);

//     return (
//         <div className="p-6">
//             <h2 className="text-lg font-bold">Add Phone</h2>

//             {/* Scanner */}
//             <div id="reader" className="mb-4"></div>

//             <form onSubmit={submit}>
//                 <select
//                     value={data.variant_id}
//                     onChange={(e) => setData("variant_id", e.target.value)}
//                 >
//                     <option>Select variant</option>

//                     {variants.map((v) => (
//                         <option key={v.id} value={v.id}>
//                             {v.product.brand} {v.model} {v.color} {v.storage}
//                         </option>
//                     ))}
//                 </select>

//                 <input
//                     placeholder="IMEI"
//                     value={data.imei}
//                     onChange={(e) => setData("imei", e.target.value)}
//                     className="block border p-2 mt-2"
//                 />
//                 {/* <button onClick={() => scanner.render()}>Scan IMEI</button> */}

//                 <input
//                     placeholder="Reference Code"
//                     value={data.reference_code}
//                     onChange={(e) => setData("reference_code", e.target.value)}
//                 />

//                 <select
//                     value={data.condition}
//                     onChange={(e) => setData("condition", e.target.value)}
//                 >
//                     <option value="neuf">Neuf</option>
//                     <option value="reconditionne">Reconditionné</option>
//                     <option value="occasion">Occasion</option>
//                 </select>

//                 <input
//                     placeholder="Purchase price"
//                     value={data.purchase_price}
//                     onChange={(e) => setData("purchase_price", e.target.value)}
//                 />

//                 <input
//                     placeholder="Sale price"
//                     value={data.sale_price}
//                     onChange={(e) => setData("sale_price", e.target.value)}
//                 />

//                 <button className="bg-blue-500 text-white px-4 py-2 mt-2">
//                     Add Phone
//                 </button>
//             </form>
//         </div>
//     );
// }

import { useForm } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Html5QrcodeScanner } from "html5-qrcode";
import { useState, useEffect } from "react";

export default function CreatePhone({ variants = [] }) {
    const [scanner, setScanner] = useState(null);
    const [scanning, setScanning] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        variant_id: "",
        imei: "",
        reference_code: "",
        condition: "neuf",
        purchase_price: "",
        sale_price: "",
    });

    useEffect(() => {
        if (!scanning) return;

        const html5Scanner = new Html5QrcodeScanner(
            "reader",
            { fps: 10, qrbox: 250 },
            false,
        );

        html5Scanner.render((decodedText) => {
            setData("imei", decodedText);
            stopScanner(html5Scanner);
        });

        setScanner(html5Scanner);

        return () => {
            html5Scanner.clear().catch(() => {});
        };
    }, [scanning]);

    function submit(e) {
        e.preventDefault();
        post("/phones");
    }

    function startScanner() {
        setScanning(true);
    }

    function stopScanner(currentScanner = scanner) {
        if (!currentScanner) return;

        currentScanner.clear().catch(() => {});
        setScanning(false);
        setScanner(null);
    }

    return (
        <AuthenticatedLayout>
            <div className="p-6 max-w-xl mx-auto space-y-4">
                <h1 className="text-2xl font-bold">📱 Ajouter un téléphone</h1>

                {/* SCANNER CONTROL */}
                <div className="bg-gray-50 p-4 rounded border space-y-2">
                    <p className="text-sm font-medium">Scanner IMEI</p>

                    {!scanning ? (
                        <button
                            type="button"
                            onClick={startScanner}
                            className="bg-green-600 text-white px-4 py-2 rounded"
                        >
                            ▶ Activer scanner
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={() => stopScanner()}
                            className="bg-red-600 text-white px-4 py-2 rounded"
                        >
                            ⏹ Stop scanner
                        </button>
                    )}

                    {scanning && <div id="reader" className="mt-2"></div>}
                </div>

                <form onSubmit={submit} className="space-y-4">
                    {/* VARIANT */}
                    <div>
                        <label className="block text-sm font-medium">
                            Variant
                        </label>

                        <select
                            className="w-full border rounded p-2 mt-1"
                            value={data.variant_id}
                            onChange={(e) =>
                                setData("variant_id", e.target.value)
                            }
                        >
                            <option value="">Choisir un variant</option>

                            {variants.map((v) => (
                                <option key={v.id} value={v.id}>
                                    {v.product?.brand} {v.model} {v.color}{" "}
                                    {v.storage}GB
                                </option>
                            ))}
                        </select>

                        {errors.variant_id && (
                            <p className="text-red-500 text-sm">
                                {errors.variant_id}
                            </p>
                        )}
                    </div>

                    {/* IMEI */}
                    <div>
                        <label className="block text-sm font-medium">
                            IMEI
                        </label>

                        <input
                            className="w-full border rounded p-2 mt-1 font-mono"
                            placeholder="Scanne ou saisie IMEI"
                            value={data.imei}
                            onChange={(e) => setData("imei", e.target.value)}
                        />

                        {errors.imei && (
                            <p className="text-red-500 text-sm">
                                {errors.imei}
                            </p>
                        )}
                    </div>

                    {/* REF */}
                    <div>
                        <label className="block text-sm font-medium">
                            Référence
                        </label>

                        <input
                            className="w-full border rounded p-2 mt-1"
                            placeholder="Code interne"
                            value={data.reference_code}
                            onChange={(e) =>
                                setData("reference_code", e.target.value)
                            }
                        />
                    </div>

                    {/* CONDITION */}
                    <div>
                        <label className="block text-sm font-medium">
                            État
                        </label>

                        <select
                            className="w-full border rounded p-2 mt-1"
                            value={data.condition}
                            onChange={(e) =>
                                setData("condition", e.target.value)
                            }
                        >
                            <option value="neuf">Neuf</option>
                            <option value="reconditionne">Reconditionné</option>
                            <option value="occasion">Occasion</option>
                        </select>
                    </div>

                    {/* PRICES */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm">Prix achat</label>
                            <input
                                type="number"
                                className="w-full border rounded p-2 mt-1"
                                value={data.purchase_price}
                                onChange={(e) =>
                                    setData("purchase_price", e.target.value)
                                }
                            />
                        </div>

                        <div>
                            <label className="text-sm">Prix vente</label>
                            <input
                                type="number"
                                className="w-full border rounded p-2 mt-1"
                                value={data.sale_price}
                                onChange={(e) =>
                                    setData("sale_price", e.target.value)
                                }
                            />
                        </div>
                    </div>

                    {/* BUTTON */}
                    <button
                        disabled={processing}
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                    >
                        {processing ? "Ajout..." : "Ajouter téléphone"}
                    </button>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
