import DangerButton from "@/Components/Buttons/DangerButton";

export default function CartItem({
    item,
    index,
    onRemove,
    onUpdateQty,
}) {
    return (
        <div
            className="
                border
                border-gray-200
                dark:border-gray-700
                rounded-2xl
                p-4
            "
        >
            <div
                className="
                    flex
                    justify-between
                    gap-4
                "
            >
                {/* Infos */}
                <div className="flex-1">
                    <p
                        className="
                            font-semibold
                            text-gray-800
                            dark:text-white
                        "
                    >
                        {item.name}
                    </p>

                    {item.type === "phone" && (
                        <p
                            className="
                                mt-1
                                text-xs
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            IMEI : {item.imei}
                        </p>
                    )}

                    {item.type === "accessory" && (
                        <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) =>
                                onUpdateQty(
                                    index,
                                    Number(e.target.value)
                                )
                            }
                            className="
                                mt-3
                                w-24
                                border
                                border-gray-300
                                dark:border-gray-700
                                bg-white
                                dark:bg-gray-800
                                dark:text-white
                                rounded-xl
                                p-2
                            "
                        />
                    )}
                </div>

                {/* Prix */}
                <div className="text-right">
                    <p
                        className="
                            font-bold
                            text-gray-800
                            dark:text-white
                        "
                    >
                        {(
                            item.sale_price *
                            item.quantity
                        ).toLocaleString()}{" "}
                        FCFA
                    </p>

                    <DangerButton
                        className="mt-3"
                        onClick={() =>
                            onRemove(index)
                        }
                    >
                        Supprimer
                    </DangerButton>
                </div>
            </div>
        </div>
    );
}