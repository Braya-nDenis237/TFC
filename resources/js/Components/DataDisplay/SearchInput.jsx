import { Search, X } from "lucide-react";

export default function SearchInput({
    value,
    onChange,
    placeholder = "Rechercher...",
    onClear,
}) {
    return (
        <div
            className="
                relative

                w-full
            "
        >
            <Search
                size={18}
                className="
                    absolute

                    left-4
                    top-1/2

                    -translate-y-1/2

                    text-gray-400
                "
            />

            <input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="
                    w-full

                    h-12

                    rounded-2xl

                    border
                    border-gray-300
                    dark:border-gray-700

                    bg-white
                    dark:bg-gray-900

                    pl-11
                    pr-12

                    text-gray-900
                    dark:text-white

                    placeholder:text-gray-400

                    outline-none

                    transition

                    focus:border-blue-500
                    focus:ring-2
                    focus:ring-blue-500/20
                "
            />

            {value && (
                <button
                    type="button"
                    onClick={onClear}
                    className="
                        absolute

                        right-3
                        top-1/2

                        -translate-y-1/2

                        rounded-lg

                        p-1.5

                        hover:bg-gray-100
                        dark:hover:bg-gray-800

                        transition
                    "
                >
                    <X size={16} className="text-gray-500" />
                </button>
            )}
        </div>
    );
}
