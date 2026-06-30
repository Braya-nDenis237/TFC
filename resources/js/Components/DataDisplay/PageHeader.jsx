import { Link } from "@inertiajs/react";

export default function PageHeader({
    icon: Icon,
    title,
    description,
    buttonText,
    buttonHref,
}) {
    return (
        <div
            className="
                flex
                flex-col
                sm:flex-row
                sm:items-center
                sm:justify-between

                gap-5
            "
        >
            <div>
                <h1
                    className="
                        flex
                        items-center
                        gap-3

                        text-2xl
                        sm:text-3xl

                        font-bold

                        text-gray-800
                        dark:text-white
                    "
                >
                    {Icon && <Icon size={30} />}

                    {title}
                </h1>

                {description && (
                    <p
                        className="
                            mt-2

                            text-gray-500
                            dark:text-gray-400
                        "
                    >
                        {description}
                    </p>
                )}
            </div>

            {buttonText && (
                <Link
                    href={buttonHref}
                    className="
                        inline-flex
                        items-center
                        justify-center

                        w-full
                        sm:w-auto

                        rounded-2xl

                        bg-blue-600
                        hover:bg-blue-700

                        px-5
                        py-3

                        text-white
                        font-medium

                        transition
                    "
                >
                    {buttonText}
                </Link>
            )}
        </div>
    );
}