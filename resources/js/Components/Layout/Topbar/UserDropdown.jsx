import Dropdown from "@/Components/Dropdown";
import { usePage } from "@inertiajs/react";

export default function UserDropdown() {
    const { auth } = usePage().props;

    const user = auth.user;

    return (
        <Dropdown>
            <Dropdown.Trigger>
                <button
                    className="
                        flex
                        items-center
                        gap-3

                        rounded-xl

                        px-3
                        py-2

                        hover:bg-gray-200
                        dark:hover:bg-gray-700

                        transition
                    "
                >
                    <div
                        className="
                            h-8
                            w-8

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

                    <div className="hidden lg:block text-left">
                        <p className="font-semibold text-sm dark:text-white">
                            {user.name}
                        </p>

                        <p className="text-xs text-gray-500">{user.email}</p>
                    </div>

                    <svg
                        className="hidden lg:block h-4 w-4"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                    >
                        <path
                            fillRule="evenodd"
                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                            clipRule="evenodd"
                        />
                    </svg>
                </button>
            </Dropdown.Trigger>

            <Dropdown.Content className="bg-white dark:bg-gray-700">
                <Dropdown.Link href={route("profile.edit")}>
                    Profil
                </Dropdown.Link>

                <Dropdown.Link href={route("logout")} method="post" as="button">
                    Déconnexion
                </Dropdown.Link>
            </Dropdown.Content>
        </Dropdown>
    );
}
