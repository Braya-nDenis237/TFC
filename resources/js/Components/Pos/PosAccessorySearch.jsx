import { useMemo, useState } from "react";
import { Headphones } from "lucide-react";

import AccessoryCard from "./AccessoryCard";

export default function PosAccessorySearch({
    variants = [],
    addAccessory,
}) {
    const [search, setSearch] = useState("");

    const [quantities, setQuantities] = useState({});

    /*
    |--------------------------------------------------------------------------
    | Recherche
    |--------------------------------------------------------------------------
    */

    const filteredAccessories = useMemo(() => {
        if (search.length < 2) return [];

        return variants.filter((variant) =>
            `${variant.product?.brand ?? ""} ${variant.model ?? ""}`
                .toLowerCase()
                .includes(search.toLowerCase())
        );
    }, [search, variants]);

    /*
    |--------------------------------------------------------------------------
    | Quantité
    |--------------------------------------------------------------------------
    */

    function increase(id) {
        setQuantities((current) => ({
            ...current,
            [id]: (current[id] || 1) + 1,
        }));
    }

    function decrease(id) {
        setQuantities((current) => ({
            ...current,
            [id]: Math.max(1, (current[id] || 1) - 1),
        }));
    }

    /*
    |--------------------------------------------------------------------------
    | Ajouter
    |--------------------------------------------------------------------------
    */

    function handleAdd(variant) {
        const qty = quantities[variant.id] || 1;

        const success = addAccessory(
            variant,
            qty
        );

        if (!success) {
            alert("Stock insuffisant.");
        }
    }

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
            <h3
                className="
                    text-xl
                    font-bold
                    text-gray-800
                    dark:text-white
                    mb-5
                "
            >
                <Headphones className="inline mr-2" />
                Accessoires
            </h3>

            <input
                type="text"
                placeholder=" Rechercher un accessoire..."

                value={search}

                onChange={(e) =>
                    setSearch(e.target.value)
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
                    mb-5
                    outline-none
                    focus:ring-2
                    focus:ring-blue-500
                "
            />

            <div
                className="
                    space-y-3
                    max-h-96
                    overflow-y-auto
                "
            >
                {filteredAccessories.map((variant) => (
                    <AccessoryCard
                        key={variant.id}
                        variant={variant}
                        quantity={
                            quantities[variant.id] || 1
                        }
                        onIncrease={() =>
                            increase(variant.id)
                        }
                        onDecrease={() =>
                            decrease(variant.id)
                        }
                        onAdd={() =>
                            handleAdd(variant)
                        }
                    />
                ))}

                {search.length >= 2 &&
                    filteredAccessories.length === 0 && (
                        <div
                            className="
                                text-center
                                py-8
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            Aucun accessoire trouvé
                        </div>
                    )}
            </div>

            {search.length >= 2 && (
                <p
                    className="
                        mt-4
                        text-xs
                        text-gray-500
                    "
                >
                    {filteredAccessories.length} résultat(s)
                </p>
            )}
        </div>
    );
}