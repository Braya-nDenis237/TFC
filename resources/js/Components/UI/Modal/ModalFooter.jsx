export default function ModalFooter({
    children,
}) {
    return (
        <div
            className="
                flex
                justify-end

                gap-3

                border-t
                border-gray-200
                dark:border-gray-800

                px-6
                py-4
            "
        >
            {children}
        </div>
    );
}