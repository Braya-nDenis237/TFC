import { UserStar } from "lucide-react";

export default function AccessoryDemarchageModal({
    open,
    variant,
    data,
    setData,
    onSubmit,
    onClose,
    processing = false,
}) {
    if (!open || !variant) return null;

    return (
        <div
            className="
                fixed
                inset-0
                z-50

                bg-black/50

                backdrop-blur-sm

                flex
                items-center
                justify-center

                p-4
            "
        >
            <div
                className="
                    w-full
                    max-w-lg

                    rounded-3xl

                    bg-white
                    dark:bg-gray-900

                    shadow-2xl

                    p-8
                "
            >
                {/* Header */}

                <div className="flex items-center gap-3 mb-6">
                    <div
                        className="
                            h-12
                            w-12

                            rounded-xl

                            bg-orange-100
                            dark:bg-orange-900/30

                            flex
                            items-center
                            justify-center
                        "
                    >
                        <UserStar size={24} className="text-orange-600" />
                    </div>

                    <div>
                        <h2
                            className="
                                text-xl
                                font-bold

                                text-gray-900
                                dark:text-white
                            "
                        >
                            Sortie Démarcheur
                        </h2>

                        <p
                            className="
                                text-sm

                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            Confier des accessoires
                        </p>
                    </div>
                </div>

                {/* Produit */}

                <div
                    className="
                        rounded-2xl

                        bg-gray-50
                        dark:bg-gray-800

                        p-4

                        mb-6
                    "
                >
                    <p
                        className="
                            font-semibold

                            text-gray-900
                            dark:text-white
                        "
                    >
                        {variant.product.brand} {variant.model}
                    </p>

                    <p
                        className="
                            mt-1

                            text-sm

                            text-gray-500
                            dark:text-gray-400
                        "
                    >
                        Stock disponible :
                        <span className="font-bold ml-2">
                            {variant.stock?.quantity}
                        </span>
                    </p>
                </div>

                <form onSubmit={onSubmit} className="space-y-4">
                    {" "}
                    <input
                        placeholder="Nom du démarcheur"
                        value={data.name}
                        onChange={(e) => setData("name", e.target.value)}
                        className="
                            w-full

                            rounded-2xl

                            border
                            border-gray-300
                            dark:border-gray-700

                            bg-white
                            dark:bg-gray-800

                            dark:text-white

                            p-3
                        "
                    />
                    <input
                        placeholder="Téléphone"
                        value={data.phone}
                        onChange={(e) => setData("phone", e.target.value)}
                        className="
                            w-full

                            rounded-2xl

                            border
                            border-gray-300
                            dark:border-gray-700

                            bg-white
                            dark:bg-gray-800

                            dark:text-white

                            p-3
                        "
                    />
                    <input
                        type="number"
                        placeholder="Quantité"
                        value={data.quantity}
                        onChange={(e) => setData("quantity", e.target.value)}
                        className="
                            w-full

                            rounded-2xl

                            border
                            border-gray-300
                            dark:border-gray-700

                            bg-white
                            dark:bg-gray-800

                            dark:text-white

                            p-3
                        "
                    />
                    <input
                        type="number"
                        placeholder="Montant attendu"
                        value={data.expected_amount}
                        onChange={(e) =>
                            setData("expected_amount", e.target.value)
                        }
                        className="
                            w-full

                            rounded-2xl

                            border
                            border-gray-300
                            dark:border-gray-700

                            bg-white
                            dark:bg-gray-800

                            dark:text-white

                            p-3
                        "
                    />
                    <textarea
                        rows="4"
                        placeholder="Notes"
                        value={data.notes}
                        onChange={(e) => setData("notes", e.target.value)}
                        className="
                            w-full

                            rounded-2xl

                            border
                            border-gray-300
                            dark:border-gray-700

                            bg-white
                            dark:bg-gray-800

                            dark:text-white

                            resize-none

                            p-3
                        "
                    />{" "}
                    <div
                        className="
                            flex
                            justify-end

                            gap-3

                            pt-4
                        "
                    >
                        <button
                            type="button"
                            onClick={onClose}
                            className="
                                bg-gray-200
                                dark:bg-gray-700

                                hover:bg-gray-300
                                dark:hover:bg-gray-600

                                px-5
                                py-3

                                rounded-2xl

                                dark:text-white
                            "
                        >
                            Annuler
                        </button>

                        <button
                            type="submit"
                            disabled={processing}
                            className="
                                bg-orange-600
                                hover:bg-orange-700

                                disabled:bg-orange-400

                                text-white

                                px-5
                                py-3

                                rounded-2xl
                            "
                        >
                            Confirmer
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
