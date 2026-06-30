import { Search, X } from "lucide-react";

export default function SearchInput({ search, handleSearch, clearSearch }) {
    return (
        <div
            className="
                flex
                items-center
                gap-3

                h-14

                rounded-2xl

                border
                border-gray-200
                dark:border-gray-700

                bg-gray-50
                dark:bg-gray-800

                px-4

                transition-all
                duration-200

                focus-within:border-blue-500
                focus-within:ring-4
                focus-within:ring-blue-500/10
            "
        >
            {/* Icône */}

            <Search
                size={20}
                className="
                    shrink-0

                    text-gray-400

                    transition-colors

                    group-focus-within:text-blue-500
                "
            />

            {/* Champ */}

            <input
                autoFocus
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Rechercher un téléphone, une facture, un client..."
                className="
                    flex-1

                    bg-transparent

                    outline-none
                    border-none
                    ring-0
                    focus:outline-none
                    focus:ring-0
                    focus:border-transparent

                    text-[15px]
                    sm:text-base

                    placeholder:text-gray-400

                    dark:text-white
                "
            />

            {/* Effacer */}

            {search !== "" && (
                <button
                    type="button"
                    onClick={clearSearch}
                    className="
                        flex
                        items-center
                        justify-center

                        h-8
                        w-8

                        rounded-lg

                        hover:bg-gray-200
                        dark:hover:bg-gray-700

                        transition
                    "
                >
                    <X size={16} className="text-gray-500" />
                </button>
            )}
        </div>
    );
}
