import { Minus, Plus } from "lucide-react";

import PrimaryButton from "@/Components/Buttons/PrimaryButton";

export default function AccessoryCard({
    variant,
    quantity,
    onIncrease,
    onDecrease,
    onAdd,
}) {
    return (
        <div
            className="
                flex
                justify-between
                items-center
                border
                border-gray-200
                dark:border-gray-700
                rounded-2xl
                p-4
                transition
                hover:shadow-sm
            "
        >
            {/* Informations */}
            <div className="space-y-2">
                <h4
                    className="
                        font-semibold
                        text-gray-800
                        dark:text-white
                    "
                >
                    {variant.product.brand} {variant.model}
                </h4>

                <p
                    className="
                        text-sm
                        text-gray-500
                        dark:text-gray-400
                    "
                >
                    Stock : {variant.stock?.quantity || 0}
                </p>

                <p
                    className="
                        font-semibold
                        text-blue-600
                    "
                >
                    {Number(variant.sale_price).toLocaleString()} FCFA
                </p>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={onDecrease}
                        className="
                            h-8
                            w-8
                            rounded-lg
                            bg-gray-200
                            dark:bg-gray-700
                            flex
                            items-center
                            justify-center
                        "
                    >
                        <Minus size={16} />
                    </button>

                    <span
                        className="
                            w-8
                            text-center
                            font-semibold
                            dark:text-white
                        "
                    >
                        {quantity}
                    </span>

                    <button
                        type="button"
                        onClick={onIncrease}
                        className="
                            h-8
                            w-8
                            rounded-lg
                            bg-gray-200
                            dark:bg-gray-700
                            flex
                            items-center
                            justify-center
                        "
                    >
                        <Plus size={16} />
                    </button>
                </div>
            </div>

            {/* Action */}
            <PrimaryButton onClick={onAdd}>
                Ajouter
            </PrimaryButton>
        </div>
    );
}