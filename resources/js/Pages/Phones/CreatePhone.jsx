import { useForm } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Html5Qrcode, Html5QrcodeSupportedFormats } from "html5-qrcode";
import { useState } from "react";
import PageHeader from "@/Components/PageHeader";
import {
    Users,
    Package,
    Package2,
    PackagePlus,
    Smartphone,
    Boxes,
    ShoppingCart,
    Wrench,
    Store,
    BarChart3,
    ClipboardList,
    Shield,
    Settings,
    ChevronDown,
    Truck,
    Layers3,
    BoxesIcon,
    GitBranch,
    Camera,
    ScanLine
} from "lucide-react";

export default function CreatePhone({
    variants = [],
    arrivals = [],
    arrivalId = null,
}) {
    const [scanner, setScanner] = useState(null);
    const [scanning, setScanning] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        variant_id: "",
        arrival_id: arrivalId || "",
        imei: "",
        reference_code: "",
        condition: "neuf",
        purchase_price: "",
        sale_price: "",
    });

    /*
    |--------------------------------------------------------------------------
    |  START SCAN
    |--------------------------------------------------------------------------
    */

    function startScan() {
        if (scanning) return;

        setScanning(true);

        setTimeout(() => {
            const html5QrCode = new Html5Qrcode("reader");

            setScanner(html5QrCode);

            html5QrCode.start(
                { facingMode: "environment" },
                {
                    fps: 10,
                    qrbox: 250,
                    formatsToSupport: [
                        Html5QrcodeSupportedFormats.CODE_128,
                        Html5QrcodeSupportedFormats.EAN_13,
                        Html5QrcodeSupportedFormats.EAN_8,
                        Html5QrcodeSupportedFormats.QR_CODE,
                    ],
                },

                (decodedText) => {
                    setSearch(decodedText);

                    new Audio("/beep.mp3").play();

                    stopScan(html5QrCode);
                },

                (errorMessage) => {
                    // ignore scan errors
                },
            );
        }, 200);
    }

    /*
    |--------------------------------------------------------------------------
    |  STOP SCAN
    |--------------------------------------------------------------------------
    */

    async function stopScan(currentScanner = scanner) {
        if (!currentScanner) return;

        try {
            await currentScanner.stop();
            await currentScanner.clear();
        } catch (error) {
            console.log(error);
        }

        setScanner(null);
        setScanning(false);
    }

    /*
    |--------------------------------------------------------------------------
    |  SUBMIT
    |--------------------------------------------------------------------------
    */

    function submit(e) {
        e.preventDefault();

        post("/phones");
    }

    return (
        <AuthenticatedLayout>
            <div
                className="
                    transition-colors
                    duration-300
                    p-6
                "
            >
                <PageHeader
                    title="Nouvel téléphone"
                    backUrl="/phones"
                    breadcrumbs={[
                        {
                            label: "téléphone",
                            href: "/phones",
                        },
                        {
                            label: "Création",
                        },
                    ]}
                />
                <div className="max-w-3xl mx-auto space-y-6">
                    {/* HEADER */}
                    <div>
                        {/* <h1
                            className="
                                text-3xl
                                font-bold
                                text-gray-800
                                dark:text-white
                                transition-colors
                            "
                        >
                            📱 Ajouter un téléphone
                        </h1> */}

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-2
                            "
                        >
                            Ajouter un téléphone sérialisé au stock
                        </p>
                    </div>

                    {/* SCANNER CARD */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            shadow-sm
                            p-6
                            transition-all
                            duration-300
                        "
                    >
                        <div
                            className="
                            flex
                            flex-col
                            md:flex-row
                            md:items-center
                            md:justify-between
                            gap-4
                        "
                        >
                            <div>
                                <h2
                                    className="
                                        text-lg
                                        font-semibold
                                        text-gray-800
                                        dark:text-white
                                    "
                                >
                                    <Camera /> Scanner IMEI
                                </h2>

                                <p
                                    className="
                                        text-sm
                                        text-gray-500
                                        dark:text-gray-400
                                        mt-1
                                    "
                                >
                                    Scanner automatiquement un IMEI
                                </p>
                            </div>

                            <button
                                onClick={startScan}
                                className="
                                        bg-green-600
                                        hover:bg-green-700
                                        text-white
                                        px-5
                                        py-3
                                        rounded-2xl
                                        transition-all
                                        duration-300
                                        hover:scale-105
                                    "
                            >
                                <ScanLine /> Scanner
                            </button>
                        </div>

                        {/* SCANNER */}
                        {scanning && (
                            <div
                                className="
                                        mt-4
                                        rounded-2xl
                                        overflow-hidden
                                        border
                                        border-gray-200
                                        dark:border-gray-700
                                    "
                            >
                                <div id="reader"></div>

                                <button
                                    type="button"
                                    onClick={() => stopScan()}
                                    className="
        w-full
        bg-red-600
        text-white
        py-3
    "
                                >
                                    Stop Scanner
                                </button>
                            </div>
                        )}
                    </div>

                    {/* FORM CARD */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            shadow-sm
                            p-8
                            transition-all
                            duration-300
                        "
                    >
                        <form onSubmit={submit} className="space-y-6">
                            {/* VARIANT */}
                            <div>
                                <label
                                    className="
                                        block
                                        text-sm
                                        font-semibold
                                        text-gray-700
                                        dark:text-gray-300
                                        mb-2
                                    "
                                >
                                    Variant
                                </label>

                                <select
                                    className="
                                        w-full
                                        border
                                        border-gray-300
                                        dark:border-gray-700
                                        bg-white
                                        dark:bg-gray-800
                                        dark:text-white
                                        rounded-2xl
                                        p-3
                                        shadow-sm
                                        outline-none
                                        focus:ring-2
                                        focus:ring-blue-500
                                        transition-all
                                        duration-300
                                    "
                                    value={data.variant_id}
                                    onChange={(e) =>
                                        setData("variant_id", e.target.value)
                                    }
                                >
                                    <option value="">Choisir un variant</option>

                                    {variants.map((v) => (
                                        <option key={v.id} value={v.id}>
                                            {v.product?.brand} {v.model}{" "}
                                            {v.color} {v.storage}GB
                                        </option>
                                    ))}
                                </select>

                                {errors.variant_id && (
                                    <p
                                        className="
                                            text-red-500
                                            text-sm
                                            mt-2
                                        "
                                    >
                                        {errors.variant_id}
                                    </p>
                                )}
                            </div>
                            {/* ARRIVAL */}

                            <div>
                                <label
                                    className="
            block
            text-sm
            font-semibold
            text-gray-700
            dark:text-gray-300
            mb-2
        "
                                >
                                    Arrivage
                                </label>

                                <select
                                    value={data.arrival_id}
                                    onChange={(e) =>
                                        setData("arrival_id", e.target.value)
                                    }
                                    className="
            w-full
            border
            border-gray-300
            dark:border-gray-700
            bg-white
            dark:bg-gray-800
            dark:text-white
            rounded-2xl
            p-3
            shadow-sm
            outline-none
            focus:ring-2
            focus:ring-blue-500
        "
                                >
                                    <option value="">
                                        Choisir un arrivage
                                    </option>

                                    {arrivals.map((arrival) => (
                                        <option
                                            key={arrival.id}
                                            value={arrival.id}
                                        >
                                            {arrival.reference}
                                            {arrival.supplier
                                                ? ` - ${arrival.supplier}`
                                                : ""}
                                        </option>
                                    ))}
                                </select>

                                {errors.arrival_id && (
                                    <p className="text-red-500 text-sm mt-2">
                                        {errors.arrival_id}
                                    </p>
                                )}
                            </div>

                            {/* IMEI */}
                            <div>
                                <label
                                    className="
                                        block
                                        text-sm
                                        font-semibold
                                        text-gray-700
                                        dark:text-gray-300
                                        mb-2
                                    "
                                >
                                    IMEI
                                </label>

                                <input
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={15}
                                    className="
        w-full
        border
        border-gray-300
        dark:border-gray-700
        bg-white
        dark:bg-gray-800
        dark:text-white
        rounded-2xl
        p-3
        font-mono
        shadow-sm
        outline-none
        focus:ring-2
        focus:ring-blue-500
        transition-all
        duration-300
    "
                                    placeholder="Scanner ou saisir IMEI"
                                    value={data.imei}
                                    onChange={(e) =>
                                        setData(
                                            "imei",
                                            e.target.value
                                                .replace(/\D/g, "")
                                                .slice(0, 15),
                                        )
                                    }
                                />

                                {errors.imei && (
                                    <p
                                        className="
                                            text-red-500
                                            text-sm
                                            mt-2
                                        "
                                    >
                                        {errors.imei}
                                    </p>
                                )}
                            </div>

                            {/* REFERENCE */}
                            <div>
                                <label
                                    className="
                                        block
                                        text-sm
                                        font-semibold
                                        text-gray-700
                                        dark:text-gray-300
                                        mb-2
                                    "
                                >
                                    Référence
                                </label>

                                <input
                                    className="
                                        w-full
                                        border
                                        border-gray-300
                                        dark:border-gray-700
                                        bg-white
                                        dark:bg-gray-800
                                        dark:text-white
                                        rounded-2xl
                                        p-3
                                        shadow-sm
                                        outline-none
                                        focus:ring-2
                                        focus:ring-blue-500
                                        transition-all
                                        duration-300
                                    "
                                    placeholder="Code interne"
                                    value={data.reference_code}
                                    onChange={(e) =>
                                        setData(
                                            "reference_code",
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>

                            {/* CONDITION */}
                            <div>
                                <label
                                    className="
                                        block
                                        text-sm
                                        font-semibold
                                        text-gray-700
                                        dark:text-gray-300
                                        mb-2
                                    "
                                >
                                    État
                                </label>

                                <select
                                    className="
                                        w-full
                                        border
                                        border-gray-300
                                        dark:border-gray-700
                                        bg-white
                                        dark:bg-gray-800
                                        dark:text-white
                                        rounded-2xl
                                        p-3
                                        shadow-sm
                                        outline-none
                                        focus:ring-2
                                        focus:ring-blue-500
                                        transition-all
                                        duration-300
                                    "
                                    value={data.condition}
                                    onChange={(e) =>
                                        setData("condition", e.target.value)
                                    }
                                >
                                    <option value="neuf">Neuf</option>

                                    <option value="reconditionne">
                                        Reconditionné
                                    </option>

                                    <option value="occasion">Occasion</option>
                                </select>
                            </div>

                            {/* PRICES */}
                            <div
                                className="
                                grid
                                grid-cols-1
                                md:grid-cols-2
                                gap-6
                            "
                            >
                                {/* PURCHASE */}
                                <div>
                                    <label
                                        className="
                                            block
                                            text-sm
                                            font-semibold
                                            text-gray-700
                                            dark:text-gray-300
                                            mb-2
                                        "
                                    >
                                        Prix achat
                                    </label>

                                    <input
                                        type="number"
                                        className="
                                            w-full
                                            border
                                            border-gray-300
                                            dark:border-gray-700
                                            bg-white
                                            dark:bg-gray-800
                                            dark:text-white
                                            rounded-2xl
                                            p-3
                                            shadow-sm
                                            outline-none
                                            focus:ring-2
                                            focus:ring-blue-500
                                            transition-all
                                            duration-300
                                        "
                                        value={data.purchase_price}
                                        onChange={(e) =>
                                            setData(
                                                "purchase_price",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>

                                {/* SALE */}
                                <div>
                                    <label
                                        className="
                                            block
                                            text-sm
                                            font-semibold
                                            text-gray-700
                                            dark:text-gray-300
                                            mb-2
                                        "
                                    >
                                        Prix vente
                                    </label>

                                    <input
                                        type="number"
                                        className="
                                            w-full
                                            border
                                            border-gray-300
                                            dark:border-gray-700
                                            bg-white
                                            dark:bg-gray-800
                                            dark:text-white
                                            rounded-2xl
                                            p-3
                                            shadow-sm
                                            outline-none
                                            focus:ring-2
                                            focus:ring-blue-500
                                            transition-all
                                            duration-300
                                        "
                                        value={data.sale_price}
                                        onChange={(e) =>
                                            setData(
                                                "sale_price",
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                            </div>

                            {/* BUTTON */}
                            <button
                                disabled={processing}
                                className="
                                    w-full
                                    bg-blue-600
                                    hover:bg-blue-700
                                    disabled:bg-blue-400
                                    text-white
                                    py-3
                                    rounded-2xl
                                    shadow-sm
                                    hover:shadow-lg
                                    transition-all
                                    duration-300
                                    hover:scale-[1.01]
                                    disabled:hover:scale-100
                                "
                            >
                                {processing ? "Ajout..." : "Ajouter téléphone"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
