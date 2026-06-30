import { router } from "@inertiajs/react";
import { Smartphone } from "lucide-react";

export default function ModelView({ models = [] }) {
    const max = Math.max(...models.map((m) => m.quantity), 1);

    return (
        <div
            className="
                bg-white
                dark:bg-gray-900

                rounded-3xl

                p-6

                shadow-sm

                space-y-4
            "
        >
            {models.length === 0 && (
                <div
                    className="
                        py-16

                        text-center

                        text-gray-500
                        dark:text-gray-400
                    "
                >
                    Aucun modèle trouvé.
                </div>
            )}

            {models.map((model, index) => {
                const percent = (model.quantity / max) * 100;

                return (
                    <div
                        key={index}
                        onClick={() =>
                            router.visit(
                                `/phone-inventory/model/${model.variant_id}`
                            )
                        }
                        className="
                            cursor-pointer

                            rounded-2xl

                            border
                            border-gray-200
                            dark:border-gray-800

                            p-5

                            transition-all

                            hover:shadow-lg
                            hover:-translate-y-1
                        "
                    >
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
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
                                    <Smartphone
                                        className="text-blue-600"
                                        size={22}
                                    />
                                </div>

                                <div>
                                    <h3
                                        className="
                                            font-semibold

                                            text-gray-900
                                            dark:text-white
                                        "
                                    >
                                        {model.label}
                                    </h3>

                                    <p
                                        className="
                                            text-sm

                                            text-gray-500
                                            dark:text-gray-400
                                        "
                                    >
                                        Variante produit
                                    </p>
                                </div>
                            </div>

                            <div
                                className="
                                    text-2xl
                                    font-bold

                                    text-blue-600
                                "
                            >
                                {model.quantity}
                            </div>
                        </div>

                        <div
                            className="
                                mt-5

                                h-2

                                rounded-full

                                bg-gray-200
                                dark:bg-gray-800
                            "
                        >
                            <div
                                className="
                                    h-full

                                    rounded-full

                                    bg-blue-600
                                "
                                style={{
                                    width: `${percent}%`,
                                }}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}