import BarcodeScanner from "./BarcodeScanner";
import PhoneResultCard from "./PhoneResultCard";

import ScanButton from "@/Components/Buttons/SuccessButton";

export default function PosPhoneSearch({
    search,
    setSearch,

    phone,
    clearPhone,

    scanning,
    setScanning,

    addPhone,
}) {
    function handleAddPhone() {
        const success = addPhone(phone);

        if (!success) {
            alert("Téléphone déjà ajouté.");
            return;
        }

        clearPhone();
    }

    return (
        <div
            className="
                bg-white
                dark:bg-gray-900
                border
                border-gray-200
                dark:border-gray-800
                rounded-3xl
                shadow-sm
                p-6
            "
        >
            <div
                className="
                    flex
                    flex-col
                    md:flex-row
                    gap-3
                "
            >
                <input
                    type="text"
                    placeholder=" Rechercher IMEI ou référence"

                    value={search}

                    onChange={(e) => {
                        setSearch(e.target.value);
                    }}

                    className="
                        flex-1
                        border
                        border-gray-300
                        dark:border-gray-700
                        bg-white
                        dark:bg-gray-800
                        dark:text-white
                        rounded-2xl
                        p-3
                        outline-none
                        focus:ring-2
                        focus:ring-blue-500
                    "
                />

                <ScanButton
                    onClick={() => setScanning(true)}
                >
                    Scanner
                </ScanButton>
            </div>

            <BarcodeScanner
                scanning={scanning}
                setScanning={setScanning}
                onScan={(code) => setSearch(code)}
            />

            <PhoneResultCard
                phone={phone}
                onAdd={handleAddPhone}
            />
        </div>
    );
}