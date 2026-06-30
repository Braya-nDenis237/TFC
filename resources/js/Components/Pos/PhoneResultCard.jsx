import SuccessButton from "@/Components/Buttons/SuccessButton";

export default function PhoneResultCard({ phone, onAdd }) {
    if (!phone?.variant?.product) {
        return null;
    }

    return (
        <div
            className="
                mt-6
                border
                border-green-200
                dark:border-green-800
                bg-green-50
                dark:bg-green-900/20
                rounded-3xl
                p-5
            "
        >
            <div
                className="
                    flex
                    flex-col
                    md:flex-row
                    justify-between
                    md:items-center
                    gap-4
                "
            >
                <div>
                    <h3
                        className="
                            text-lg
                            font-bold
                            text-gray-800
                            dark:text-white
                        "
                    >
                        {phone.variant.product.brand} {phone.variant.model}
                    </h3>

                    <p
                        className="
                            mt-1
                            text-sm
                            text-gray-500
                            dark:text-gray-400
                        "
                    >
                        IMEI : {phone.imei}
                    </p>

                    <p
                        className="
                            mt-2
                            text-lg
                            font-bold
                            text-green-600
                            dark:text-green-400
                        "
                    >
                        {Number(phone.sale_price).toLocaleString()} FCFA
                    </p>
                </div>

                <SuccessButton onClick={onAdd}>Ajouter</SuccessButton>
            </div>
        </div>
    );
}
