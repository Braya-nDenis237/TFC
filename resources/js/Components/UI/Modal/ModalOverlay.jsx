export default function ModalOverlay({ onClose }) {
    return (
        <div
            onClick={onClose}
            className="
                fixed
                inset-0

                z-40

                bg-black/50
                backdrop-blur-sm
            "
        />
    );
}