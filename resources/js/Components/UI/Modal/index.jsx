import ModalOverlay from "./ModalOverlay";
import ModalHeader from "./ModalHeader";
import ModalBody from "./ModalBody";
import ModalFooter from "./ModalFooter";

export default function Modal({
    open,
    title,
    onClose,
    children,
    footer,
}) {
    if (!open) return null;

    return (
        <>
            <ModalOverlay onClose={onClose} />

            <div
                className="
                    fixed
                    inset-0

                    z-50

                    flex
                    items-center
                    justify-center

                    p-4
                "
            >
                <div
                    className="
                        w-full
                        max-w-lg

                        rounded-3xl

                        bg-white
                        dark:bg-gray-900

                        shadow-2xl
                    "
                >
                    <ModalHeader
                        title={title}
                        onClose={onClose}
                    />

                    <ModalBody>
                        {children}
                    </ModalBody>

                    {footer && (
                        <ModalFooter>
                            {footer}
                        </ModalFooter>
                    )}
                </div>
            </div>
        </>
    );
}