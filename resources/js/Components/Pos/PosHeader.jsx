import { ShoppingCart } from "lucide-react";

export default function PosHeader() {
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
                <ShoppingCart size={32} />

                POS Vente
            </h1>

            <p
                className="
                    mt-2
                    text-gray-500
                    dark:text-gray-400
                "
            >
                Gestion rapide des ventes de téléphones et accessoires
            </p>
        </div>
    );
}