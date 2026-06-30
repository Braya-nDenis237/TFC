import { Link } from "@inertiajs/react";

export default function Button({
    href,
    onClick,
    children,
    icon: Icon,

    color = "blue",

    type = "button",

    className = "",

    compact = false,

    responsive = false,

    disabled = false,

    loading = false,
}) {
    const colors = {
        blue: `
            bg-blue-600
            hover:bg-blue-700
            text-white
        `,

        green: `
            bg-green-600
            hover:bg-green-700
            text-white
        `,

        red: `
            bg-red-600
            hover:bg-red-700
            text-white
        `,

        gray: `
            bg-gray-200
            hover:bg-gray-300

            dark:bg-gray-700
            dark:hover:bg-gray-600

            text-gray-800
            dark:text-white
        `,

        yellow: `
    bg-yellow-500
    hover:bg-yellow-600
    text-white
`,

        orange: `
    bg-orange-600
    hover:bg-orange-700
    text-white
`,
    };

    const classes = `
        inline-flex
        items-center
        justify-center
        gap-2

        rounded-xl

        ${compact ? "w-10 h-10" : "px-4 py-2.5"}

        text-sm
        font-medium

        shadow-sm
        hover:shadow-md

        transition-all
        duration-200

        hover:-translate-y-0.5

        disabled:opacity-50
        disabled:pointer-events-none

        ${colors[color]}

        ${className}
    `;

    const content = (
        <>
            {loading ? (
                <svg
                    className="w-4 h-4 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                >
                    <circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="3"
                        opacity=".25"
                    />

                    <path
                        d="M22 12a10 10 0 0 1-10 10"
                        stroke="currentColor"
                        strokeWidth="3"
                    />
                </svg>
            ) : (
                Icon && <Icon size={16} className="shrink-0" />
            )}

            {!compact && children && (
                <span
                    className={
                        responsive
                            ? "hidden xl:inline whitespace-nowrap"
                            : "whitespace-nowrap"
                    }
                >
                    {children}
                </span>
            )}
        </>
    );

    if (href) {
        return (
            <Link href={href} className={classes}>
                {content}
            </Link>
        );
    }

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={classes}
        >
            {content}
        </button>
    );
}
