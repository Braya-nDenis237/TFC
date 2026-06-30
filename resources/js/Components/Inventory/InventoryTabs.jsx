import {
    BadgeCheck,
    Smartphone,
    HardDrive,
    PackagePlus,
    Trophy,
    TriangleAlert,
    BarChart3,
} from "lucide-react";

export default function InventoryTabs({ view, setView }) {
    const tabs = [
        {
            key: "brands",
            label: "Marques",
            icon: BadgeCheck,
        },
        {
            key: "models",
            label: "Modèles",
            icon: Smartphone,
        },
        {
            key: "storages",
            label: "Capacités",
            icon: HardDrive,
        },
        {
            key: "arrivals",
            label: "Arrivages",
            icon: PackagePlus,
        },
        {
            key: "best",
            label: "Top ventes",
            icon: Trophy,
        },
        {
            key: "low",
            label: "Stock faible",
            icon: TriangleAlert,
        },
        {
            key: "analytics",
            label: "Analyse",
            icon: BarChart3,
        },
    ];

    return (
        <div
            className="
                flex
                flex-wrap
                gap-3
            "
        >
            {tabs.map((tab) => {
                const Icon = tab.icon;

                const active = view === tab.key;

                return (
                    <button
                        key={tab.key}
                        onClick={() => setView(tab.key)}
                        className={`
                            inline-flex
                            items-center
                            gap-2

                            px-4
                            py-2.5

                            rounded-2xl

                            transition-all

                            ${
                                active
                                    ? `
                                        bg-blue-600
                                        text-white
                                        shadow-lg
                                    `
                                    : `
                                        bg-white
                                        dark:bg-gray-900

                                        border
                                        border-gray-200
                                        dark:border-gray-800

                                        text-gray-700
                                        dark:text-gray-300

                                        hover:bg-gray-50
                                        dark:hover:bg-gray-800
                                    `
                            }
                        `}
                    >
                        <Icon size={18} />

                        <span>{tab.label}</span>
                    </button>
                );
            })}
        </div>
    );
}
