export default function MobileCard({
    icon: Icon,
    title,
    subtitle,
    badge,
    details = [],
    actions = [],
}) {
    return (
        <div
            className="
                rounded-2xl
                border
                border-gray-200
                dark:border-gray-800
                bg-white
                dark:bg-gray-900
                shadow-sm
                p-5
                transition
                hover:shadow-md
            "
        >
            {/* Header */}
            <div className="flex items-start gap-4">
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
                        shrink-0
                    "
                >
                    {Icon && (
                        <Icon
                            size={22}
                            className="text-blue-600 dark:text-blue-400"
                        />
                    )}
                </div>

                <div className="flex-1 min-w-0">
                    <h3
                        className="
                            font-semibold
                            text-lg
                            text-gray-900
                            dark:text-white
                            truncate
                        "
                    >
                        {title}
                    </h3>

                    {subtitle && (
                        <p
                            className="
                                mt-1
                                text-sm
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            {subtitle}
                        </p>
                    )}

                    {badge && <div className="mt-3">{badge}</div>}
                </div>
            </div>

            {/* Details */}
            {details.length > 0 && (
                <div className="mt-5 space-y-2">
                    {details.map((detail, index) => (
                        <div
                            key={index}
                            className="flex justify-between text-sm"
                        >
                            <span className="text-gray-500 dark:text-gray-400">
                                {detail.label}
                            </span>

                            <span className="font-medium text-gray-900 dark:text-white">
                                {detail.value}
                            </span>
                        </div>
                    ))}
                </div>
            )}

            {/* Actions */}
            {actions.length > 0 && (
                <div className="mt-6 space-y-3">
                    {actions.map((action, index) => (
                        <div key={index}>{action}</div>
                    ))}
                </div>
            )}
        </div>
    );
}
