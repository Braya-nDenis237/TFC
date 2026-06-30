import Modal from "../Modal";

import SecondaryButton from "@/Components/Buttons/SecondaryButton";
import DangerButton from "@/Components/Buttons/DangerButton";

import {
    AlertTriangle,
    CheckCircle2,
    Info,
} from "lucide-react";

export default function ConfirmDialog({
    open,
    title = "Confirmation",
    message,
    confirmText = "Confirmer",
    cancelText = "Annuler",
    variant = "danger",
    loading = false,
    onConfirm,
    onClose,
}) {
    const icons = {
        danger: (
            <AlertTriangle
                size={55}
                className="text-red-500"
            />
        ),
        success: (
            <CheckCircle2
                size={55}
                className="text-green-500"
            />
        ),
        info: (
            <Info
                size={55}
                className="text-blue-500"
            />
        ),
    };

    return (
        <Modal
            open={open}
            title={title}
            onClose={onClose}
            footer={
                <>
                    <SecondaryButton onClick={onClose}>
                        {cancelText}
                    </SecondaryButton>

                    <DangerButton
                        onClick={onConfirm}
                        disabled={loading}
                    >
                        {loading
                            ? "Patientez..."
                            : confirmText}
                    </DangerButton>
                </>
            }
        >
            <div className="flex flex-col items-center text-center gap-5">
                {icons[variant]}

                <p className="text-gray-600 dark:text-gray-300">
                    {message}
                </p>
            </div>
        </Modal>
    );
}