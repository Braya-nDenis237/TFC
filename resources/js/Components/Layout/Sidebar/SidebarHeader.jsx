import { Link } from "@inertiajs/react";
import { X } from "lucide-react";

export default function SidebarHeader({ setSidebarOpen }) {
    return (
        <div
            className="
                h-20
                px-6

                flex
                items-center
                justify-between
                dark:border-gray-700
            "
        >
            <Link
                href="/"
                className="
                    flex
                    items-center
                    gap-3
                "
            >
                <img
                    src="/logo.png"
                    alt="TCF Logo"
                    className="
                        h-12
                        w-12
                        object-contain

                        transition-transform
                        hover:scale-105
                    "
                />

                <div>
                    <h1
                        className="
                            text-xl
                            font-bold

                            text-gray-800
                            dark:text-gray-200
                        "
                    >
                        TFC
                    </h1>

                    <p
                        className="
                            text-xs
                            text-gray-400
                            dark:text-gray-300
                        "
                    >
                        Smart Management
                    </p>
                </div>
            </Link>

            {/* Fermer uniquement sur mobile */}

            <button
                onClick={() => setSidebarOpen(false)}
                className="
                    lg:hidden

                    p-2

                    rounded-lg

                    hover:bg-gray-200
                    dark:hover:bg-gray-700

                    transition
                "
            >
                <X size={20} />
            </button>
        </div>
    );
}
