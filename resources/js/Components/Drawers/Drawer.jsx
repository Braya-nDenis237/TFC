import { X } from "lucide-react";

export default function Drawer({
    open,
    title,
    onClose,
    children,
    width = "max-w-2xl",
}) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50">

            {/* Overlay */}

            <div
                onClick={onClose}
                className="absolute inset-0 bg-black/40"
            />

            {/* Drawer */}

            <div
                className={`
                    absolute
                    right-0
                    top-0
                    h-full
                    w-full
                    ${width}
                    bg-white
                    dark:bg-gray-900
                    shadow-2xl
                    flex
                    flex-col
                `}
            >

                {/* Header */}

                <div
                    className="
                        flex
                        justify-between
                        items-center
                        p-6
                        border-b
                        dark:border-gray-800
                    "
                >

                    <h2 className="text-2xl font-bold">
                        {title}
                    </h2>

                    <button onClick={onClose}>
                        <X />
                    </button>

                </div>

                {/* Body */}

                <div className="flex-1 overflow-y-auto p-6">

                    {children}

                </div>

            </div>

        </div>
    );
}