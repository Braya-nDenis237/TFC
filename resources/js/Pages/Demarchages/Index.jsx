import { useState } from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { router } from "@inertiajs/react";
import {
    Users,
    UserStar,
    Package,
    Package2,
    PackagePlus,
    Smartphone,
    Boxes,
    ShoppingCart,
    Wrench,
    Store,
    BarChart3,
    FileBarChart2Icon,
    ClipboardList,
    Shield,
    Settings,
    ChevronDown,
    Truck,
    Layers3,
    BoxesIcon,
    GitBranch,
    Camera,
    ScanLine,
    History,
    Award,
    Trophy,
    TriangleAlert,
    Bookmark,
    Building2,
    BadgeCheck,
    HardDrive,
    BadgeCentIcon,
    BadgeCent,
    Clock3,
    BadgeDollarSign,
    LockKeyholeIcon,
    PackageOpenIcon,
    Plus,
    Minus,
    Activity,
    Clock4,
    SquareArrowUpRightIcon,
    User,
    Headphones,
    RotateCcw,
    Banknote,
} from "lucide-react";

export default function Index({
    phoneDemarchages = [],
    accessoryDemarchages = [],
}) {
    const [tab, setTab] = useState("phones");

    const totalPhonesExpected = phoneDemarchages.reduce(
        (sum, d) => sum + Number(d.expected_amount || 0),
        0,
    );

    const totalPhonesReceived = phoneDemarchages.reduce(
        (sum, d) => sum + Number(d.received_amount || 0),
        0,
    );

    const totalPhonesRemaining = totalPhonesExpected - totalPhonesReceived;


    return (
        <AuthenticatedLayout>
            <div className="p-6">
                {/* HEADER */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold">
                        <UserStar /> Gestion des Démarcheurs
                    </h1>

                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Gestion des téléphones et accessoires confiés aux
                        démarcheurs
                    </p>
                </div>

                {/* TABS */}
                <div className="flex gap-3 mb-6">
                    <button
                        onClick={() => setTab("phones")}
                        className={`
                            px-5
                            py-3
                            rounded-2xl
                            font-semibold
                            transition
                            ${
                                tab === "phones"
                                    ? "bg-blue-600 text-white"
                                    : "bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
                            }
                        `}
                    >
                        <Smartphone /> Téléphones
                    </button>

                    <button
                        onClick={() => setTab("accessories")}
                        className={`
                            px-5
                            py-3
                            rounded-2xl
                            font-semibold
                            transition
                            ${
                                tab === "accessories"
                                    ? "bg-blue-600 text-white"
                                    : "bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
                            }
                        `}
                    >
                        <Headphones /> Accessoires
                    </button>
                </div>

                {/* KPI TELEPHONES */}
                {tab === "phones" && (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                            <div className="bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm">
                                <p className="text-gray-500">
                                    Téléphones dehors
                                </p>

                                <h2 className="text-3xl font-bold">
                                    {phoneDemarchages.length}
                                </h2>
                            </div>

                            <div className="bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm">
                                <p className="text-gray-500">Montant attendu</p>

                                <h2 className="text-xl font-bold text-blue-600">
                                    {totalPhonesExpected.toLocaleString()} FCFA
                                </h2>
                            </div>

                            <div className="bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm">
                                <p className="text-gray-500">Montant reçu</p>

                                <h2 className="text-xl font-bold text-green-600">
                                    {totalPhonesReceived.toLocaleString()} FCFA
                                </h2>
                            </div>

                            <div className="bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm">
                                <p className="text-gray-500">
                                    Reste à récupérer
                                </p>

                                <h2 className="text-xl font-bold text-red-500">
                                    {totalPhonesRemaining.toLocaleString()} FCFA
                                </h2>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {phoneDemarchages.map((d) => {
                                const remaining =
                                    Number(d.expected_amount || 0) -
                                    Number(d.received_amount || 0);

                                return (
                                    <div
                                        key={d.id}
                                        className="
                                            bg-white
                                            dark:bg-gray-900
                                            rounded-3xl
                                            p-6
                                            shadow-sm
                                            border
                                            border-gray-200
                                            dark:border-gray-800
                                        "
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h2 className="font-bold text-xl">
                                                    {
                                                        d.phone?.variant
                                                            ?.product?.brand
                                                    }{" "}
                                                    {d.phone?.variant?.model}
                                                </h2>

                                                <p className="text-sm text-gray-500 mt-1">
                                                    IMEI : {d.phone?.imei}
                                                </p>
                                            </div>

                                            <span
                                                className={`
                                                    px-3
                                                    py-1
                                                    rounded-full
                                                    text-sm
                                                    font-semibold
                                                    ${
                                                        d.status === "out"
                                                            ? "bg-orange-100 text-orange-700"
                                                            : d.status ===
                                                                "partial"
                                                              ? "bg-yellow-100 text-yellow-700"
                                                              : "bg-green-100 text-green-700"
                                                    }
                                                `}
                                            >
                                                {d.status}
                                            </span>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-3 mb-4">
                                            <p>
                                                <strong>Démarcheur :</strong>{" "}
                                                {d.name}
                                            </p>

                                            <p>
                                                <strong>
                                                    Contact démarcheur :
                                                </strong>{" "}
                                                {typeof d.phone === "string"
                                                    ? d.phone
                                                    : d.phone_number || "-"}
                                            </p>

                                            {/* <p>
                                                <strong>
                                                    Contact démarcheur :
                                                </strong>{" "}
                                                {d.phone_contact || "-"}
                                            </p> */}

                                            <p>
                                                <strong>
                                                    Montant attendu :
                                                </strong>{" "}
                                                {Number(
                                                    d.expected_amount,
                                                ).toLocaleString()}{" "}
                                                FCFA
                                            </p>

                                            <p>
                                                <strong>Montant reçu :</strong>{" "}
                                                {Number(
                                                    d.received_amount,
                                                ).toLocaleString()}{" "}
                                                FCFA
                                            </p>

                                            <p className="text-red-500 font-semibold">
                                                <strong>Reste :</strong>{" "}
                                                {remaining.toLocaleString()}{" "}
                                                FCFA
                                            </p>

                                            <p>
                                                <strong>Date sortie :</strong>{" "}
                                                {new Date(
                                                    d.out_date,
                                                ).toLocaleDateString()}
                                            </p>
                                        </div>

                                        {d.notes && (
                                            <div className="mb-4 text-sm text-gray-500">
                                                📝 {d.notes}
                                            </div>
                                        )}

                                        <div className="flex flex-wrap gap-3">
                                            <button
                                                onClick={() => {
                                                    if (
                                                        confirm(
                                                            "Remettre ce téléphone en stock ?",
                                                        )
                                                    ) {
                                                        router.post(
                                                            `/demarchages/${d.id}/return`,
                                                        );
                                                    }
                                                }}
                                                className="
                                                    bg-gray-600
                                                    hover:bg-gray-700
                                                    text-white
                                                    px-4
                                                    py-2
                                                    rounded-2xl
                                                "
                                            >
                                                <RotateCcw /> Retour Stock
                                            </button>

                                            <button
                                                onClick={() => {
                                                    const amount =
                                                        prompt("Montant reçu");

                                                    if (!amount) return;

                                                    router.post(
                                                        `/demarchages/${d.id}/partial`,
                                                        {
                                                            amount,
                                                        },
                                                    );
                                                }}
                                                className="
                                                    bg-yellow-600
                                                    hover:bg-yellow-700
                                                    text-white
                                                    px-4
                                                    py-2
                                                    rounded-2xl
                                                "
                                            >
                                                <Banknote /> Paiement Partiel
                                            </button>

                                            <button
                                                onClick={() => {
                                                    if (
                                                        confirm(
                                                            "Confirmer la vente ?",
                                                        )
                                                    ) {
                                                        router.post(
                                                            `/demarchages/${d.id}/confirm-sale`,
                                                        );
                                                    }
                                                }}
                                                className="
                                                    bg-green-600
                                                    hover:bg-green-700
                                                    text-white
                                                    px-4
                                                    py-2
                                                    rounded-2xl
                                                "
                                            >
                                                <BadgeDollarSign /> Vente Confirmée
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}

                            {phoneDemarchages.length === 0 && (
                                <div className="bg-white dark:bg-gray-900 rounded-3xl p-10 text-center text-gray-500">
                                    Aucun téléphone actuellement chez un
                                    démarcheur.
                                </div>
                            )}
                        </div>
                    </>
                )}

                {/* ACCESSOIRES */}
                {tab === "accessories" && (
                    <div className="space-y-4">
                        {accessoryDemarchages.map((d) => (
                            <div
                                key={d.id}
                                className="
                                    bg-white
                                    dark:bg-gray-900
                                    rounded-3xl
                                    p-6
                                    shadow-sm
                                    border
                                    border-gray-200
                                    dark:border-gray-800
                                "
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h2 className="font-bold text-xl">
                                            {d.variant?.product?.brand}{" "}
                                            {d.variant?.model}
                                        </h2>

                                        <p className="text-sm text-gray-500">
                                            Quantité : {d.quantity}
                                        </p>
                                    </div>

                                    <span className="px-3 py-1 rounded-full text-sm font-semibold bg-orange-100 text-orange-700">
                                        {d.status}
                                    </span>
                                </div>

                                <div className="grid md:grid-cols-2 gap-3 mb-4">
                                    <p>
                                        <strong>Démarcheur :</strong> {d.name}
                                    </p>

                                    <p>
                                        <strong>Téléphone :</strong>{" "}
                                        {d.phone?.variant?.product?.brand}{" "}
                                        {d.phone?.variant?.model}
                                    </p>

                                    <p>
                                        <strong>Quantité :</strong> {d.quantity}
                                    </p>

                                    <p>
                                        <strong>Montant attendu :</strong>{" "}
                                        {Number(
                                            d.expected_amount,
                                        ).toLocaleString()}{" "}
                                        FCFA
                                    </p>

                                    <p>
                                        <strong>Date sortie :</strong>{" "}
                                        {new Date(
                                            d.out_date,
                                        ).toLocaleDateString()}
                                    </p>
                                </div>

                                {d.notes && (
                                    <div className="mb-4 text-sm text-gray-500">
                                        📝 {d.notes}
                                    </div>
                                )}

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => {
                                            if (
                                                confirm(
                                                    "Retourner ces accessoires au stock ?",
                                                )
                                            ) {
                                                router.post(
                                                    `/accessory-demarchages/${d.id}/return`,
                                                );
                                            }
                                        }}
                                        className="
                                            bg-gray-600
                                            hover:bg-gray-700
                                            text-white
                                            px-4
                                            py-2
                                            rounded-2xl
                                        "
                                    >
                                        <RotateCcw /> Retour Stock
                                    </button>

                                    <button
                                        onClick={() => {
                                            if (
                                                confirm(
                                                    "Confirmer la vente des accessoires ?",
                                                )
                                            ) {
                                                router.post(
                                                    `/accessory-demarchages/${d.id}/confirm-sale`,
                                                );
                                            }
                                        }}
                                        className="
                                            bg-green-600
                                            hover:bg-green-700
                                            text-white
                                            px-4
                                            py-2
                                            rounded-2xl
                                        "
                                    >
                                        <BadgeDollarSign /> Vente Confirmée
                                    </button>
                                </div>
                            </div>
                        ))}

                        {accessoryDemarchages.length === 0 && (
                            <div className="bg-white dark:bg-gray-900 rounded-3xl p-10 text-center text-gray-500">
                                Aucun accessoire actuellement chez un
                                démarcheur.
                            </div>
                        )}
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
