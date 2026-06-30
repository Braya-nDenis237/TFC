import { usePage } from "@inertiajs/react";

export default function SidebarFooter() {
    const { auth } = usePage().props;

    const user = auth.user;

    return (
        <div
            className="
                border-t
                border-gray-200
                dark:border-gray-700

                p-4
            "
        >
            <div
                className="
                    flex
                    items-center
                    gap-3

                    rounded-xl

                    p-2

                    hover:bg-gray-200
                    dark:hover:bg-gray-700

                    transition
                "
            >
                <div
                    className="
                        h-11
                        w-11

                        rounded-full

                        bg-blue-600

                        flex
                        items-center
                        justify-center

                        text-white
                        font-bold
                    "
                >
                    {user.name.charAt(0).toUpperCase()}
                </div>

                <div className="flex-1 min-w-0">
                    <p
                        className="
                            font-semibold
                            text-sm

                            truncate

                            text-gray-800
                            dark:text-white
                        "
                    >
                        {user.name}
                    </p>

                    <p
                        className="
                            text-xs
                            truncate

                            text-gray-500
                            dark:text-gray-400
                        "
                    >
                        {user.email}
                    </p>
                </div>
            </div>
        </div>
    );
}
