import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { useForm, router } from "@inertiajs/react";
import { useState } from "react";
import PageHeader from "@/Components/PageHeader";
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
} from "lucide-react";

export default function Show({ phone, isOut, hasOpenRepair }) {
    const [showDemarchage, setShowDemarchage] = useState(false);

    const { data, setData, post, processing, reset } = useForm({
        phone_id: phone.id,
        name: "",
        phone: "",
        expected_amount: phone.sale_price || "",
        notes: "",
    });

    const [showRepair, setShowRepair] = useState(false);

    const [repairData, setRepairData] = useState({
        type: "stock_repair",
        issue: "",
        price: 0,
    });

    // const canRepair =
    //     (phone.status === "in_stock" ||
    //         phone.status === "reserved" ||
    //         phone.status === "sold") &&
    //     !hasOpenRepair;
    const canRepair =
        (phone.status === "in_stock" ||
            phone.status === "reserved" ||
            phone.status === "sold") &&
        !hasOpenRepair;

    return (
        <AuthenticatedLayout>
            <div className="p-6">
                <PageHeader
                    title={`${phone.variant.product.brand} ${phone.variant.model}`}
                    backUrl="/phones"
                    breadcrumbs={[
                        {
                            label: "Téléphones",
                            href: "/phones",
                        },
                        {
                            label: "Détails",
                        },
                    ]}
                />
                <p
                    className="                                text-gray-500
                                dark:text-gray-400
                                mt-2"
                >
                    Détail du Téléphone
                </p>

                {/* IDENTITE */}

                <div
                    className="
                    bg-white
                    dark:bg-gray-900
                    rounded-3xl
                    p-6
                    shadow-sm
                    mb-6
                "
                >
                    <h2 className="text-xl font-bold mb-4">Informations</h2>

                    <div className="grid md:grid-cols-2 gap-4">
                        <div>
                            <strong>Marque :</strong>{" "}
                            {phone.variant?.product?.brand}
                        </div>

                        <div>
                            <strong>Modèle :</strong> {phone.variant?.model}
                        </div>

                        <div>
                            <strong>Couleur :</strong> {phone.variant?.color}
                        </div>

                        <div>
                            <strong>Stockage :</strong> {phone.variant?.storage}
                            GB
                        </div>

                        <div>
                            <strong>IMEI :</strong> {phone.imei}
                        </div>

                        <div>
                            <strong>Statut :</strong> {phone.status}
                        </div>
                    </div>
                </div>

                {/* PRIX */}

                <div
                    className="
                    bg-white
                    dark:bg-gray-900
                    rounded-3xl
                    p-6
                    shadow-sm
                    mb-6
                "
                >
                    <h2 className="text-xl font-bold mb-4">Prix</h2>

                    <div className="grid md:grid-cols-3 gap-4">
                        <div>
                            <strong>Achat</strong>
                            <br />
                            {phone.purchase_price} FCFA
                        </div>

                        <div>
                            <strong>Vente</strong>
                            <br />
                            {phone.sale_price} FCFA
                        </div>

                        <div>
                            <strong>Marge</strong>
                            <br />
                            {(
                                phone.sale_price - phone.purchase_price
                            ).toLocaleString()}
                            FCFA
                        </div>
                    </div>
                </div>

                {/* ARRIVAGE */}

                <div
                    className="
                    bg-white
                    dark:bg-gray-900
                    rounded-3xl
                    p-6
                    shadow-sm
                    mb-6
                "
                >
                    <h2 className="text-xl font-bold mb-4">
                        <PackagePlus /> Arrivage
                    </h2>

                    <p>Référence : {phone.arrival?.reference}</p>

                    <p>Fournisseur : {phone.arrival?.supplier}</p>
                </div>

                {/* CLIENT */}

                {phone.sale_item?.sale && (
                    <div
                        className="
                        bg-white
                        dark:bg-gray-900
                        rounded-3xl
                        p-6
                        shadow-sm
                        mb-6
                    "
                    >
                        <h2 className="text-xl font-bold mb-4">
                            <Users /> Vente
                        </h2>

                        <p>Facture : {phone.sale_item.sale.invoice_number}</p>

                        <p>Client : {phone.sale_item.sale.client?.name}</p>
                    </div>
                )}

                {/* HISTORIQUE */}

                <div
                    className="
                    bg-white
                    dark:bg-gray-900
                    rounded-3xl
                    p-6
                    shadow-sm
                "
                >
                    <h2 className="text-xl font-bold mb-4">
                        <History /> Historique
                    </h2>

                    <div className="space-y-3">
                        {phone.movements.map((movement) => (
                            <div
                                key={movement.id}
                                className="
                                    border-l-4
                                    border-blue-500
                                    pl-4
                                    py-2
                                "
                            >
                                <div className="font-semibold">
                                    {movement.type}
                                </div>

                                <div className="text-sm text-gray-500">
                                    {new Date(
                                        movement.created_at,
                                    ).toLocaleString()}
                                </div>

                                <div>{movement.reason}</div>

                                <div className="text-xs">
                                    {movement.user?.name}
                                </div>
                            </div>
                        ))}

                        {/* ALERTES */}

                        {isOut && (
                            <div
                                className="
        bg-orange-100
        text-orange-700
        rounded-2xl
        p-4
        mb-6
    "
                            >
                                <UserStar /> Téléphone actuellement chez un
                                démarcheur
                            </div>
                        )}

                        {hasOpenRepair && (
                            <div
                                className="
            bg-yellow-100
            text-yellow-700
            p-4
            rounded-2xl
        "
                            >
                                <Wrench /> Une réparation est déjà en cours sur
                                ce téléphone.
                            </div>
                        )}

                        <div className="flex gap-3 mt-6">
                            {/* <button>💰 Vendre</button>

                            <button>🔒 Réserver</button> */}
                            {phone.status === "in_stock" && (
                                <button
                                    onClick={() => setShowDemarchage(true)}
                                    className="
                                    bg-orange-600
                                    hover:bg-orange-700
                                    text-white
                                    px-4
                                    py-2
                                    rounded-2xl
                                    "
                                >
                                    <UserStar /> Sortie démarcheur
                                </button>
                            )}
                            {/* {canRepair && (
                                <button
                                    onClick={() => setShowRepair(true)}
                                    className="
            bg-blue-600
            text-white
            px-4
            py-2
            rounded-2xl
        "
                                >
                                    <Wrench /> Envoyer en réparation
                                </button>
                            )} */}
                            {canRepair && (
                                <button
                                    onClick={() => {
                                        setRepairData({
                                            type:
                                                phone.status === "sold"
                                                    ? "stock_repair"
                                                    : "stock_defect",
                                            issue: "",
                                            price: 0,
                                        });

                                        setShowRepair(true);
                                    }}
                                    className="
            bg-blue-600
            text-white
            px-4
            py-2
            rounded-2xl
        "
                                >
                                    <Wrench /> Envoyer en réparation
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {showDemarchage && (
                <div
                    className="
        fixed
        inset-0
        bg-black/50
        flex
        items-center
        justify-center
        z-50
    "
                >
                    <div
                        className="
            bg-white
            dark:bg-gray-900
            rounded-3xl
            p-8
            w-full
            max-w-lg
        "
                    >
                        <h2
                            className="
                text-2xl
                font-bold
                mb-6
            "
                        >
                            <UserStar /> Sortie démarcheur
                        </h2>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();

                                post("/demarchages", {
                                    onSuccess: () => {
                                        reset();

                                        setShowDemarchage(false);
                                    },
                                });
                            }}
                            className="space-y-4"
                        >
                            <div>
                                <label>Nom démarcheur</label>

                                <input
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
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
                                <label>Téléphone</label>

                                <input
                                    value={data.phone}
                                    onChange={(e) =>
                                        setData("phone", e.target.value)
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
                                <label>Prix convenu</label>

                                <input
                                    type="number"
                                    value={data.expected_amount}
                                    onChange={(e) =>
                                        setData(
                                            "expected_amount",
                                            e.target.value,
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
                                <label>Notes</label>

                                <textarea
                                    rows="3"
                                    value={data.notes}
                                    onChange={(e) =>
                                        setData("notes", e.target.value)
                                    }
                                    className="
                        w-full
                        border
                        rounded-2xl
                        p-3
                    "
                                />
                            </div>

                            <div
                                className="
                    flex
                    justify-end
                    gap-3
                "
                            >
                                <button
                                    type="button"
                                    onClick={() => setShowDemarchage(false)}
                                    className="
                        px-4
                        py-2
                        rounded-2xl
                        bg-gray-200
                    "
                                >
                                    Annuler
                                </button>

                                <button
                                    disabled={processing}
                                    className="
                        bg-orange-600
                        text-white
                        px-5
                        py-2
                        rounded-2xl
                    "
                                >
                                    Confirmer
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {showRepair && (
                <div
                    className="
            fixed
            inset-0
            bg-black/50
            flex
            items-center
            justify-center
            z-50
        "
                >
                    <div
                        className="
                bg-white
                dark:bg-gray-900
                rounded-3xl
                p-8
                w-full
                max-w-xl
            "
                    >
                        <h2 className="text-2xl font-bold mb-6">
                            Envoyer en réparation
                        </h2>

                        <div className="space-y-4">
                            <div>
                                <label>Type</label>

                                <select
                                    value={repairData.type}
                                    onChange={(e) =>
                                        setRepairData({
                                            ...repairData,
                                            type: e.target.value,
                                        })
                                    }
                                    className="
        w-full
        border
        rounded-2xl
        p-3
    "
                                >
                                    {phone.status === "sold" && (
                                        <option value="stock_repair">
                                            SAV client
                                        </option>
                                    )}

                                    {["in_stock", "reserved"].includes(
                                        phone.status,
                                    ) && (
                                        <option value="stock_defect">
                                            Défectueux à l'arrivée
                                        </option>
                                    )}
                                </select>
                            </div>

                            <div>
                                <label>Motif</label>

                                <textarea
                                    value={repairData.issue}
                                    onChange={(e) =>
                                        setRepairData({
                                            ...repairData,
                                            issue: e.target.value,
                                        })
                                    }
                                    className="
                            w-full
                            border
                            rounded-2xl
                            p-3
                            resize-none
                        "
                                />
                            </div>

                            <div>
                                <label>Coût estimé</label>

                                <input
                                    type="number"
                                    value={repairData.price}
                                    onChange={(e) =>
                                        setRepairData({
                                            ...repairData,
                                            price: e.target.value,
                                        })
                                    }
                                    className="
                            w-full
                            border
                            rounded-2xl
                            p-3
                        "
                                />
                            </div>

                            <div
                                className="
                        flex
                        justify-end
                        gap-3
                    "
                            >
                                <button
                                    onClick={() => setShowRepair(false)}
                                    className="
                            bg-gray-200
                            px-4
                            py-2
                            rounded-2xl
                        "
                                >
                                    Annuler
                                </button>

                                <button
                                    onClick={() => {
                                        console.log("click");
                                        console.log(phone);
                                        console.log(repairData);
                                        console.log("status :", phone.status);
                                        console.log(
                                            "type envoyé :",
                                            repairData.type,
                                        );
                                        console.log("Status :", phone.status);
                                        console.log(
                                            "Type envoyé :",
                                            phone.status === "sold"
                                                ? "stock_repair"
                                                : "stock_defect",
                                        );

                                        // router.post(
                                        //     `/phones/${phone.id}/send-repair`,
                                        //     repairData,
                                        //     {
                                        //         onSuccess: () => {
                                        //             setShowRepair(false);
                                        //             setRepairData({
                                        //                 type:
                                        //                     phone.status ===
                                        //                     "sold"
                                        //                         ? "stock_repair"
                                        //                         : "stock_defect",
                                        //                 issue: "",
                                        //                 price: "",
                                        //             });
                                        //         },
                                        //         onError: (errors) => {
                                        //             console.log(errors);
                                        //         },
                                        //     },
                                        // );

                                        router.post(
                                            `/phones/${phone.id}/send-repair`,
                                            {
                                                ...repairData,
                                                type:
                                                    phone.status === "sold"
                                                        ? "stock_repair"
                                                        : "stock_defect",
                                            },
                                            {
                                                onSuccess: () => {
                                                    setShowRepair(false);

                                                    setRepairData({
                                                        type: "stock_repair",
                                                        issue: "",
                                                        price: 0,
                                                    });
                                                },
                                                onError: (errors) => {
                                                    console.log(errors);
                                                },
                                            },
                                        );
                                    }}
                                    className="
                            bg-blue-600
                            text-white
                            px-5
                            py-2
                            rounded-2xl
                        "
                                >
                                    Envoyer
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
