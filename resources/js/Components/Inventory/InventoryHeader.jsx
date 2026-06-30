import { Smartphone } from "lucide-react";

export default function InventoryHeader() {
    return (
        <div>
            <h1
                className="
                    flex
                    items-center
                    gap-3

                    text-3xl
                    font-bold

                    text-gray-800
                    dark:text-white
                "
            >
                <Smartphone size={34} />
                Inventaire Téléphones
            </h1>

            <p
                className="
                    mt-2

                    text-gray-500
                    dark:text-gray-400
                "
            >
                Tableau de bord de l'inventaire des téléphones sérialisés.
            </p>
        </div>
    );
}
