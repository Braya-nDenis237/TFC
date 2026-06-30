import { X } from "lucide-react";

export default function ModalHeader({
    title,
    onClose,
}) {
    return (
        <div
            className="
                flex
                items-center
                justify-between

                border-b
                border-gray-200
                dark:border-gray-800

                px-6
                py-4
            "
        >
            <h2
                className="
                    text-lg
                    font-semibold

                    text-gray-800
                    dark:text-white
                "
            >
                {title}
            </h2>

            <button
                onClick={onClose}
                className="
                    rounded-lg

                    p-2

                    hover:bg-gray-100
                    dark:hover:bg-gray-800
                "
            >
                <X size={18} />
            </button>
        </div>
    );
}