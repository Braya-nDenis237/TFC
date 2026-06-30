import { X } from "lucide-react";
import { useEffect } from "react";

import SearchInput from "./SearchInput";
import QuickActions from "./QuickActions";
import SearchResults from "./SearchResults";
import SearchFooter from "./SearchFooter";

export default function SearchModal({
    open,
    search,
    results,
    loading,
    closeSearch,
    handleSearch,
    selectedIndex,
    moveSelection,
    openSelected,
    clearSearch,
}) {
    if (!open) return null;

    useEffect(() => {
        function handleKeyDown(e) {
            if (!open) return;

            switch (e.key) {
                case "ArrowDown":
                    e.preventDefault();
                    moveSelection("down");
                    break;

                case "ArrowUp":
                    e.preventDefault();
                    moveSelection("up");
                    break;

                case "Enter":
                    if (selectedIndex >= 0) {
                        e.preventDefault();
                        openSelected();
                    }
                    break;

                case "Escape":
                    e.preventDefault();
                    closeSearch();
                    break;

                default:
                    break;
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [open, selectedIndex, moveSelection, openSelected, closeSearch]);

    return (
        <div
            onClick={(e) => {
                if (e.target === e.currentTarget) {
                    closeSearch();
                }
            }}
            className="
                fixed
                inset-0
                z-[9999]

                flex
                items-start
                justify-center

                bg-black/55
                backdrop-blur-md

                p-3
                sm:p-6

                pt-6
                sm:pt-12
                lg:pt-20
            "
        >
            <div
                className="
                    flex
                    flex-col

                    w-full

                    max-w-md
                    sm:max-w-2xl
                    lg:max-w-4xl

                    max-h-[90dvh]

                    overflow-hidden

                    rounded-3xl

                    border
                    border-gray-200
                    dark:border-gray-700

                    bg-white
                    dark:bg-gray-900

                    shadow-2xl
                "
            >
                {/* HEADER */}

                <div
                    className="
                        shrink-0

                        border-b
                        border-gray-200
                        dark:border-gray-800

                        bg-white
                        dark:bg-gray-900
                    "
                >
                    <div
                        className="
                            flex
                            items-center
                            sm:gap-2

                            p-4
                        "
                    >
                        <div className="flex-1">
                            <SearchInput
                                search={search}
                                handleSearch={handleSearch}
                                clearSearch={clearSearch}
                            />
                        </div>

                        <button
                            onClick={closeSearch}
                            className="
                                flex
                                items-center
                                gap-1

                                rounded-xl

                                px-3
                                py-2

                                text-sm

                                hover:bg-gray-100
                                dark:hover:bg-gray-800

                                transition
                            "
                        >
                            <kbd
                                className="
                                    rounded-md

                                    border

                                    px-2
                                    py-1

                                    text-xs
                                "
                            >
                                Esc
                            </kbd>

                            <X size={18} />
                        </button>
                    </div>
                </div>
                {/* BODY */}

                <div
                    className="
                        flex-1

                        overflow-y-auto

                        overscroll-contain

                        no-scrollbar
                    "
                >
                    {search.trim() === "" ? (
                        <QuickActions closeSearch={closeSearch} />
                    ) : (
                        <SearchResults
                            loading={loading}
                            search={search}
                            results={results}
                            selectedIndex={selectedIndex}
                            closeSearch={closeSearch}
                        />
                    )}
                </div>
                <SearchFooter />
            </div>
        </div>
    );
}
