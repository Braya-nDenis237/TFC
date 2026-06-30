import { CornerDownLeft, ArrowUp, ArrowDown, X } from "lucide-react";

export default function SearchFooter() {
    return (
        <div
            className="
                shrink-0

                border-t
                border-gray-200
                dark:border-gray-800

                bg-gray-50
                dark:bg-gray-900/80

                backdrop-blur

                px-4
                py-3
            "
        >
            <div
                className="
                    flex
                    flex-wrap
                    items-center
                    justify-center
                    gap-x-5
                    gap-y-2

                    text-xs
                    text-gray-500
                "
            >
                <div className="flex items-center gap-2">
                    <kbd
                        className="
                            rounded-md
                            border
                            border-gray-300
                            dark:border-gray-700

                            bg-white
                            dark:bg-gray-800

                            px-2
                            py-1
                        "
                    >
                        Esc
                    </kbd>

                    <span>Fermer</span>
                </div>

                <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                        <kbd
                            className="
                                rounded-md
                                border
                                border-gray-300
                                dark:border-gray-700

                                bg-white
                                dark:bg-gray-800

                                p-1
                            "
                        >
                            <ArrowUp size={12} />
                        </kbd>

                        <kbd
                            className="
                                rounded-md
                                border
                                border-gray-300
                                dark:border-gray-700

                                bg-white
                                dark:bg-gray-800

                                p-1
                            "
                        >
                            <ArrowDown size={12} />
                        </kbd>
                    </div>

                    <span>Naviguer</span>
                </div>

                <div className="flex items-center gap-2">
                    <kbd
                        className="
                            rounded-md
                            border
                            border-gray-300
                            dark:border-gray-700

                            bg-white
                            dark:bg-gray-800

                            p-1
                        "
                    >
                        <CornerDownLeft size={12} />
                    </kbd>

                    <span>Ouvrir</span>
                </div>

                <div className="hidden md:flex items-center gap-2">
                    <kbd
                        className="
                            rounded-md
                            border
                            border-gray-300
                            dark:border-gray-700

                            bg-white
                            dark:bg-gray-800

                            px-2
                            py-1
                        "
                    >
                        Ctrl K
                    </kbd>

                    <span>Recherche</span>
                </div>
            </div>
        </div>
    );
}
