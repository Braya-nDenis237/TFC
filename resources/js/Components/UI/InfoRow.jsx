import React from "react";

export default function InfoRow({ icon: Icon, label, value, valueClass = "" }) {
    return (
        <div className="flex items-start gap-3">
            {Icon && (
                <Icon
                    size={18}
                    className="mt-0.5 text-gray-500 dark:text-gray-400"
                />
            )}

            <div className="flex-1">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                    {label}
                </p>

                <p
                    className={`font-semibold text-gray-800 dark:text-white ${valueClass}`}
                >
                    {value}
                </p>
            </div>
        </div>
    );
}
