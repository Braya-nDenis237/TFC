import { useState } from "react";

export default function useDemarchageActions() {
    /*
    |--------------------------------------------------------------------------
    | Demarchage sélectionné
    |--------------------------------------------------------------------------
    */

    const [selected, setSelected] = useState(null);

    /*
    |--------------------------------------------------------------------------
    | Drawer
    |--------------------------------------------------------------------------
    */

    const [showDrawer, setShowDrawer] = useState(false);

    /*
    |--------------------------------------------------------------------------
    | Modals
    |--------------------------------------------------------------------------
    */

    const [showPayment, setShowPayment] = useState(false);

    const [showReturn, setShowReturn] = useState(false);

    const [showSale, setShowSale] = useState(false);

    /*
    |--------------------------------------------------------------------------
    | Drawer
    |--------------------------------------------------------------------------
    */

    function openDrawer(demarchage) {
        setSelected(demarchage);

        setShowDrawer(true);
    }

    function closeDrawer() {
        setShowDrawer(false);

        setSelected(null);
    }

    /*
    |--------------------------------------------------------------------------
    | Paiement
    |--------------------------------------------------------------------------
    */

    function openPayment(demarchage = selected) {
        if (!demarchage) return;

        setSelected(demarchage);

        setShowPayment(true);
    }

    /*
    |--------------------------------------------------------------------------
    | Retour Stock
    |--------------------------------------------------------------------------
    */

    function openReturn(demarchage = selected) {
        if (!demarchage) return;

        setSelected(demarchage);

        setShowReturn(true);
    }

    /*
    |--------------------------------------------------------------------------
    | Vente
    |--------------------------------------------------------------------------
    */

    function openSale(demarchage = selected) {
        if (!demarchage) return;

        setSelected(demarchage);

        setShowSale(true);
    }

    /*
    |--------------------------------------------------------------------------
    | Fermeture
    |--------------------------------------------------------------------------
    */

    function closeAll() {
        setShowPayment(false);

        setShowReturn(false);

        setShowSale(false);
    }

    /*
    |--------------------------------------------------------------------------
    | Retour
    |--------------------------------------------------------------------------
    */

    return {
        selected,

        showDrawer,
        showPayment,
        showReturn,
        showSale,

        openDrawer,
        closeDrawer,

        openPayment,
        openReturn,
        openSale,

        closeAll,
    };
}