import StatusBadge from "@/Components/UI/StatusBadge";

import {
    Smartphone,
    User,
    Phone,
} from "lucide-react";

export default function DemarchageHeader({
    demarchage,
}) {
    return (
        <div>

            <div className="flex justify-between">

                <div>

                    <h2 className="flex items-center gap-2 text-2xl font-bold">

                        <Smartphone />

                        {demarchage.phoneDevice.variant.product.brand}

                        {" "}

                        {demarchage.phoneDevice.variant.model}

                    </h2>

                    <p className="text-gray-500 mt-2">

                        IMEI :

                        {demarchage.phoneDevice.imei}

                    </p>

                </div>

                <StatusBadge
                    status={demarchage.status}
                />

            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">

                <div>

                    <p className="text-gray-500">
                        Démarcheur
                    </p>

                    <p className="font-semibold flex gap-2">

                        <User size={18}/>

                        {demarchage.name}

                    </p>

                </div>

                <div>

                    <p className="text-gray-500">
                        Téléphone
                    </p>

                    <p className="font-semibold flex gap-2">

                        <Phone size={18}/>

                        {demarchage.phone}

                    </p>

                </div>

            </div>

        </div>
    );
}