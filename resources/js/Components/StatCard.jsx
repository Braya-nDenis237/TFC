import React from "react";

export default function StatCard({
    title,
    value,
    icon: Icon,
    color = "blue",
    formatValue,
}) {
    const colors = {
        green: {
            text: "text-green-600",
            bg: "bg-green-100 dark:bg-green-900/30",
        },
        yellow: {
            text: "text-yellow-500",
            bg: "bg-yellow-100 dark:bg-yellow-900/30",
        },
        red: {
            text: "text-red-500",
            bg: "bg-red-100 dark:bg-red-900/30",
        },
        blue: {
            text: "text-blue-600",
            bg: "bg-blue-100 dark:bg-blue-900/30",
        },
        orange: {
            text: "text-orange-600",
            bg: "bg-orange-100 dark:bg-orange-900/30",
        },
    };
    const currentColor = colors[color] || colors.blue;

    return (
        <div
            className="
                bg-white
                dark:bg-gray-900
                border
                border-gray-200
                dark:border-gray-800
                rounded-3xl
                p-6
                shadow-sm
                hover:shadow-xl
                hover:-translate-y-1
                transition-all
                duration-300
                hover:scale-[1.02]
            "
        >
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                        {title}
                    </p>

                    <h3
                        className={`text-4xl font-bold mt-2 ${currentColor.text}`}
                    >
                        {formatValue
                            ? formatValue(value)
                            : Number(value || 0).toLocaleString()}
                    </h3>
                </div>

                <div
                    className={`
                        w-16
                        h-16
                        rounded-2xl
                        flex
                        items-center
                        justify-center
                        ${currentColor.bg}
                    `}
                >
                    <Icon size={30} className={currentColor.text} />
                </div>
            </div>
        </div>
    );
}
