import { Activity, Minus, Plus } from "lucide-react";
import { useState } from "react";
export default function StockMovementModal({
    open,
    type,
    variant,
    onClose,
    onSubmit,
}) {
    const [quantity, setQuantity] = useState("");

    if (!open || !variant) return null;

    function submit() {
        if (!quantity || quantity <= 0) {
            alert("Quantité invalide");
            return;
        }

        const currentStock = variant.stock?.quantity || 0;

        if (type === "remove" && Number(quantity) > currentStock) {
            alert("Stock insuffisant");
            return;
        }

        onSubmit(quantity);

        setQuantity("");
    }
    const titles = {
        add: "Ajouter du stock",
        remove: "Retirer du stock",
        adjust: "Inventaire",
    };

    const icons = {
        add: Plus,
        remove: Minus,
        adjust: Activity,
    };

    const Icon = icons[type];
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
                max-w-md

                rounded-3xl

                bg-white
                dark:bg-gray-900

                shadow-2xl

                p-6
            "
            >
                {" "}
                {/* HEADER */}
                <div className="flex items-center gap-3 mb-6">
                    <div
                        className="
                        h-12
                        w-12

                        rounded-xl

                        bg-blue-100
                        dark:bg-blue-900/30

                        flex
                        items-center
                        justify-center
                    "
                    >
                        <Icon
                            size={24}
                            className="text-blue-600 dark:text-blue-400"
                        />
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
                            {titles[type]}
                        </h2>

                        <p
                            className="
                            text-sm

                            text-gray-500
                            dark:text-gray-400
                        "
                        >
                            Mouvement de stock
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
                        Stock actuel :
                        <span className="font-bold ml-2">
                            {variant.stock?.quantity || 0}
                        </span>
                    </p>
                </div>
                {/* Quantité */}
                <div className="mt-6">
                    <label
                        className="
                        block
                        mb-2

                        text-sm
                        font-semibold

                        text-gray-700
                        dark:text-gray-300
                    "
                    >
                        Quantité
                    </label>

                    <input
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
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

                        outline-none

                        focus:ring-2
                        focus:ring-blue-500
                    "
                    />
                </div>
                {/* Boutons rapides */}
                <div className="flex gap-2 mt-4">
                    {[1, 5, 10, 20].map((n) => (
                        <button
                            key={n}
                            type="button"
                            onClick={() => setQuantity(n)}
                            className="
                            flex-1

                            rounded-xl

                            bg-gray-100
                            dark:bg-gray-800

                            hover:bg-gray-200
                            dark:hover:bg-gray-700

                            py-2

                            text-sm
                            font-medium

                            transition
                        "
                        >
                            {n}
                        </button>
                    ))}
                </div>{" "}
                {type === "adjust" && quantity && (
                    <div
                        className="
                        mt-5

                        rounded-2xl

                        bg-blue-50
                        dark:bg-blue-900/20

                        border
                        border-blue-200
                        dark:border-blue-800

                        p-4
                    "
                    >
                        <p
                            className="
                            text-sm

                            text-blue-700
                            dark:text-blue-300
                        "
                        >
                            Différence d'inventaire
                        </p>

                        <p className="mt-2 text-2xl font-bold">
                            {Number(quantity) - (variant.stock?.quantity || 0)}
                        </p>
                    </div>
                )}{" "}
                {/* Actions */}
                <div
                    className="
                    mt-8

                    flex
                    justify-end

                    gap-3
                "
                >
                    <button
                        type="button"
                        onClick={() => {
                            setQuantity("");
                            onClose();
                        }}
                        className="
                        rounded-2xl

                        bg-gray-200
                        dark:bg-gray-700

                        hover:bg-gray-300
                        dark:hover:bg-gray-600

                        px-5
                        py-3

                        text-gray-800
                        dark:text-white

                        transition
                    "
                    >
                        Annuler
                    </button>

                    <button
                        type="button"
                        onClick={submit}
                        className={`
                        rounded-2xl

                        px-5
                        py-3

                        text-white

                        transition-all

                        ${
                            type === "add"
                                ? `
                                    bg-green-600
                                    hover:bg-green-700
                                `
                                : type === "remove"
                                  ? `
                                    bg-red-600
                                    hover:bg-red-700
                                `
                                  : `
                                    bg-yellow-500
                                    hover:bg-yellow-600
                                `
                        }
                    `}
                    >
                        {type === "add" && "Ajouter"}

                        {type === "remove" && "Retirer"}

                        {type === "adjust" && "Valider"}
                    </button>
                </div>
            </div>
        </div>
    );
}
