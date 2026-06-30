import { Link } from "@inertiajs/react";
import { Receipt, Smartphone, Package, Wrench, ArrowRight } from "lucide-react";

const actions = [
    {
        title: "Nouvelle vente",
        description: "Créer une facture rapidement",
        icon: Receipt,
        href: "/pos",
    },

    {
        title: "Nouveau téléphone",
        description: "Ajouter un téléphone",
        icon: Smartphone,
        href: "/phones/create",
    },

    {
        title: "Nouvel arrivage",
        description: "Enregistrer un arrivage",
        icon: Package,
        href: "/arrivals/create",
    },

    {
        title: "Nouvelle réparation",
        description: "Créer une réparation",
        icon: Wrench,
        href: "/repairs/create",
    },
];

export default function QuickActions({ closeSearch }) {
    return (
        <div className="p-5">
            <h2
                className="
                    mb-4

                    text-sm
                    font-semibold

                    uppercase
                    tracking-wide

                    text-gray-500
                "
            >
                Actions rapides
            </h2>

            <div
                className="
                    grid

                    grid-cols-1
                    sm:grid-cols-2

                    gap-4
                "
            >
                {actions.map((action) => {
                    const Icon = action.icon;

                    return (
                        <Link
                            key={action.title}
                            href={action.href}
                            onClick={closeSearch}
                            className="
                                group

                                rounded-2xl

                                border
                                border-gray-200

                                dark:border-gray-700

                                bg-white
                                dark:bg-gray-900

                                p-5

                                transition-all
                                duration-200

                                hover:-translate-y-1
                                hover:border-blue-500
                                hover:shadow-lg
                            "
                        >
                            <div
                                className="
                                    flex
                                    items-start
                                    justify-between
                                "
                            >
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
                                        size={22}
                                        className="
                                            text-blue-600
                                            dark:text-blue-400
                                        "
                                    />
                                </div>

                                <ArrowRight
                                    size={18}
                                    className="
                                        opacity-0

                                        transition

                                        group-hover:opacity-100
                                        group-hover:translate-x-1
                                    "
                                />
                            </div>

                            <div className="mt-4">
                                <h3
                                    className="
                                        font-semibold

                                        text-gray-800
                                        dark:text-white
                                    "
                                >
                                    {action.title}
                                </h3>

                                <p
                                    className="
                                        mt-1

                                        text-sm

                                        text-gray-500
                                    "
                                >
                                    {action.description}
                                </p>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
