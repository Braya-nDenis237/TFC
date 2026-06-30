import { Search } from "lucide-react";

import useSearch from "./useSearch";
import SearchModal from "./SearchModal";

export default function SearchBar() {
    const {
        open,
        search,
        results,
        loading,
        openSearch,
        closeSearch,
        handleSearch,
        selectedIndex,
        moveSelection,
        openSelected,
        clearSearch,
    } = useSearch();

    return (
        <>
            {/* Bouton */}

            <button
                onClick={openSearch}
                className="
                    group

                    flex
                    items-center
                    justify-between

                    h-11
                    w-full
                    max-w-full

                    sm:max-w-sm
                    lg:max-w-md
                    xl:max-w-lg

                    rounded-2xl

                    border
                    border-gray-200
                    dark:border-gray-700

                    bg-white
                    dark:bg-gray-900

                    px-4

                    shadow-sm

                    transition-all
                    duration-200

                    hover:border-blue-500
                    hover:shadow-md
                "
            >
                {/* Gauche */}

                <div className="flex items-center gap-3 min-w-0">
                    <Search
                        size={18}
                        className="
                            text-gray-400
                            group-hover:text-blue-500
                            transition
                        "
                    />

                    <span
                        className="
                            truncate

                            text-sm
                            text-gray-500
                        "
                    >
                        Rechercher...
                    </span>
                </div>

                {/* Raccourci */}

                <kbd
                    className="
                        hidden
                        lg:flex

                        items-center

                        rounded-lg

                        bg-gray-100
                        dark:bg-gray-800

                        px-2
                        py-1

                        text-xs
                        text-gray-500
                    "
                >
                    Ctrl K
                </kbd>
            </button>

            {/* Modal */}

            <SearchModal
                open={open}
                search={search}
                results={results}
                loading={loading}
                closeSearch={closeSearch}
                handleSearch={handleSearch}
                selectedIndex={selectedIndex}
                moveSelection={moveSelection}
                openSelected={openSelected}
                clearSearch={clearSearch}
            />
        </>
    );
}
