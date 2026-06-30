import { ShoppingBasket } from "lucide-react";

import CartItem from "./CartItem";
import CartSummary from "./CartSummary";

export default function PosCart({ cart = [], total, removeItem, updateQty }) {
    return (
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
            "
        >
            {/* Header */}
            <h3
                className="
                    flex
                    items-center
                    gap-2

                    text-xl
                    font-bold

                    text-gray-800
                    dark:text-white

                    mb-5
                "
            >
                <ShoppingBasket size={22} />
                Panier
            </h3>

            {/* Liste */}
            {cart.length === 0 ? (
                <div
                    className="
                        py-10
                        text-center
                        text-gray-500
                        dark:text-gray-400
                    "
                >
                    Aucun article dans le panier
                </div>
            ) : (
                <>
                    <div className="space-y-3">
                        {cart.map((item, index) => (
                            <CartItem
                                key={index}
                                item={item}
                                index={index}
                                onRemove={removeItem}
                                onUpdateQty={updateQty}
                            />
                        ))}
                    </div>

                    <CartSummary total={total()} />
                </>
            )}
        </div>
    );
}
