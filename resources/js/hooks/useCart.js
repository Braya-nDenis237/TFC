import { useState } from "react";

export default function useCart() {
    const [cart, setCart] = useState([]);

    /*
    |--------------------------------------------------------------------------
    | Ajouter téléphone
    |--------------------------------------------------------------------------
    */

    function addPhone(phone) {
        if (!phone) return false;

        if (cart.find((item) => item.imei === phone.imei)) {
            return false;
        }

        setCart((current) => [
            ...current,
            {
                type: "phone",
                id: phone.id,
                imei: phone.imei,
                name:
                    phone.variant.product.brand +
                    " " +
                    phone.variant.model,

                sale_price: phone.sale_price,
                purchase_price: phone.purchase_price,
                quantity: 1,
            },
        ]);

        return true;
    }

    /*
    |--------------------------------------------------------------------------
    | Ajouter accessoire
    |--------------------------------------------------------------------------
    */

    function addAccessory(variant, qty) {
        if (!variant) return false;

        qty = Number(qty);

        if (!qty || qty <= 0) return false;

        const stock = variant.stock?.quantity || 0;

        if (qty > stock) {
            return false;
        } const existing = cart.find(
            (item) => item.variant_id === variant.id
        );

        if (existing) {
            const newQty = existing.quantity + qty;

            if (newQty > stock) {
                return false;
            }

            setCart((current) =>
                current.map((item) =>
                    item.variant_id === variant.id
                        ? {
                            ...item,
                            quantity: newQty,
                        }
                        : item
                )
            );

            return true;
        }

        setCart((current) => [
            ...current,
            {
                type: "accessory",
                variant_id: variant.id,
                name:
                    variant.product.brand +
                    " " +
                    variant.model,

                sale_price: variant.sale_price,
                purchase_price: variant.purchase_price,
                quantity: qty,
                stock,
            },
        ]);

        return true;
    }

    /*
    |--------------------------------------------------------------------------
    | Supprimer
    |--------------------------------------------------------------------------
    */

    function removeItem(index) {
        setCart((current) =>
            current.filter((_, i) => i !== index)
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Modifier quantité
    |--------------------------------------------------------------------------
    */

    function updateQty(index, qty) {
        qty = Number(qty);

        if (!qty || qty <= 0) {
            return false;
        }

        const item = cart[index];

        if (!item) {
            return false;
        }

        if (item.type === "accessory") {
            if (qty > item.stock) {
                return false;
            }
        }

        setCart((current) =>
            current.map((cartItem, i) =>
                i === index
                    ? {
                        ...cartItem,
                        quantity: qty,
                    }
                    : cartItem
            )
        );

        return true;
    }    /*
    |--------------------------------------------------------------------------
    | Total
    |--------------------------------------------------------------------------
    */

    function total() {
        return cart.reduce(
            (sum, item) =>
                sum + Number(item.sale_price) * Number(item.quantity),
            0
        );
    }

    /*
    |--------------------------------------------------------------------------
    | Vider panier
    |--------------------------------------------------------------------------
    */

    function clearCart() {
        setCart([]);
    }

    return {
        cart,

        addPhone,
        addAccessory,

        removeItem,
        updateQty,

        total,

        clearCart,
    };
}