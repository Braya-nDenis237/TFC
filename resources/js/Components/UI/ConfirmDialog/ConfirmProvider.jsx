import { useState } from "react";

import ConfirmContext from "./ConfirmContext";
import ConfirmDialog from "./ConfirmDialog";
// console.log("📦 Fichier ConfirmProvider chargé");

export default function ConfirmProvider({ children }) {
    // console.log("✅ ConfirmProvider monté");
    const [options, setOptions] = useState(null);

    const confirm = (config = {}) => {
        return new Promise((resolve) => {
            setOptions({
                open: true,
                title: "Confirmation",
                message: "",
                confirmText: "Confirmer",
                cancelText: "Annuler",
                variant: "danger",
                loading: false,
                ...config,
                resolve,
            });
        });
    };

    function close(result) {
        if (options?.resolve) {
            options.resolve(result);
        }

        setOptions(null);
    }
    // console.log("Valeur envoyée au Provider :", confirm);
    return (
        <ConfirmContext.Provider value={confirm}>
            {children}

            {options && (
                <ConfirmDialog
                    open={options.open}
                    title={options.title}
                    message={options.message}
                    confirmText={options.confirmText}
                    cancelText={options.cancelText}
                    variant={options.variant}
                    loading={options.loading}
                    onConfirm={() => close(true)}
                    onClose={() => close(false)}
                />
            )}
        </ConfirmContext.Provider>
    );
}
