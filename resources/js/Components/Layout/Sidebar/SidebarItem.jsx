import { Link } from "@inertiajs/react";

export default function SidebarItem({ module, active, onClick }) {
    const Icon = module.icon;

    return (
        <Link
            href={module.link}
            onClick={onClick}
            className={`
                group
                flex
                items-center
                gap-3

                rounded-xl

                px-4
                py-3

                text-sm
                font-medium

                transition-all
                duration-200

                ${
                    active
                        ? `
                            bg-blue-600
                            text-white
                            shadow-md
                        `
                        : `
                            text-gray-600
                            hover:bg-blue-100
                            hover:text-blue-700

                            dark:text-gray-300
                            dark:hover:bg-gray-600
                            dark:hover:text-white
                        `
                }
            `}
        >
            <div
                className={`
                    transition-colors

                    ${
                        active
                            ? "text-white"
                            : "text-blue-500 dark:text-blue-400"
                    }
                `}
            >
                <Icon size={20} />
            </div>

            <span className="flex-1 truncate">{module.name}</span>
        </Link>
    );
}
