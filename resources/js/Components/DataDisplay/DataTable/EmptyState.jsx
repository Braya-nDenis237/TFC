import { Link } from "@inertiajs/react";

export default function EmptyState({
    icon: Icon,
    title,
    description,
    actionText,
    actionHref,
}) {
    return (
        <div
            className="
                flex
                flex-col
                items-center
                justify-center

                text-center

                py-14
                px-6
            "
        >
            {/* Icon */}

            <div
                className="
                    flex
                    items-center
                    justify-center

                    h-20
                    w-20

                    rounded-full

                    bg-blue-50
                    dark:bg-blue-900/20

                    mb-6
                "
            >
                {Icon && (
                    <Icon
                        size={38}
                        className="
                            text-blue-600
                            dark:text-blue-400
                        "
                    />
                )}
            </div>

            {/* Title */}

            <h2
                className="
                    text-xl
                    font-bold

                    text-gray-800
                    dark:text-white
                "
            >
                {title}
            </h2>

            {/* Description */}

            {description && (
                <p
                    className="
                        mt-2

                        max-w-md

                        text-gray-500
                        dark:text-gray-400
                    "
                >
                    {description}
                </p>
            )}

            {/* Button */}

            {actionText && (
                <Link
                    href={actionHref}
                    className="
                        mt-8

                        inline-flex
                        items-center
                        justify-center

                        rounded-2xl

                        bg-blue-600
                        hover:bg-blue-700

                        px-6
                        py-3

                        font-medium
                        text-white

                        transition
                    "
                >
                    {actionText}
                </Link>
            )}
        </div>
    );
}
