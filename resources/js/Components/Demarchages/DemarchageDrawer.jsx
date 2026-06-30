import Drawer from "@/Components/Drawers/Drawer";

import PaymentHistory from "./PaymentHistory";

import ProgressBar from "@/Components/UI/ProgressBar";

export default function DemarchageDrawer({

    open,

    demarchage,

    onClose,

}) {

    if (!demarchage) return null;

    return (

        <Drawer
            open={open}
            title="Démarchage"
            onClose={onClose}
        >

            {/* téléphone */}

            {/* infos */}

            {/* progression */}

            {/* historique */}

            <PaymentHistory
                payments={demarchage.payments}
            />

        </Drawer>

    );

}