import { Link } from "@inertiajs/react";
import { useEffect, useRef } from "react";
import {
    Smartphone,
    Wrench,
    Receipt,
    Package,
    ChevronRight,
} from "lucide-react";

const typeConfig = {
    Téléphone: {
        icon: Smartphone,
        color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    },

    Produit: {
        icon: Package,
        color: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
    },

    Réparation: {
        icon: Wrench,
        color: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
    },

    Facture: {
        icon: Receipt,
        color: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
    },
};

export default function SearchResultItem({ item, closeSearch, selected }) {
    const config = typeConfig[item.type] || typeConfig["Produit"];

    const Icon = config.icon;

    const ref = useRef(null);

    useEffect(() => {
        if (selected) {
            ref.current?.scrollIntoView({
                block: "nearest",
                behavior: "smooth",
            });
        }
    }, [selected]);

    return (
        <Link
            ref={ref}
            href={item.link}
            onClick={closeSearch}
            className={`
group

flex
items-center
gap-4

px-5
py-4

border-b
border-gray-100
dark:border-gray-800

transition-all
duration-200

${
    selected
        ? `
            bg-blue-50
            dark:bg-blue-900/20
        `
        : `
            hover:bg-blue-50
            dark:hover:bg-gray-800
        `
}
`}
        >
            {/* Icône */}

            <div
                className={`
                    h-11
                    w-11

                    rounded-xl

                    flex
                    items-center
                    justify-center

                    ${config.color}
                `}
            >
                <Icon size={20} />
            </div>

            {/* Texte */}

            <div className="flex-1 min-w-0">
                <h3
                    className="
                        truncate

                        font-semibold

                        text-gray-800
                        dark:text-white
                    "
                >
                    {item.title}
                </h3>

                <p
                    className="
                        mt-1

                        truncate

                        text-sm

                        text-gray-500
                    "
                >
                    {item.subtitle}
                </p>
            </div>

            {/* Badge */}

            <span
                className={`
                    hidden
                    sm:inline-flex

                    rounded-full

                    px-3
                    py-1

                    text-xs
                    font-medium

                    ${config.color}
                `}
            >
                {item.type}
            </span>

            {/* Flèche */}

            <ChevronRight
                size={18}
                className="
                    text-gray-400

                    transition-transform

                    group-hover:translate-x-1
                "
            />
        </Link>
    );
}
