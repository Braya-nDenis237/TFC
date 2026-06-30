import { User } from "lucide-react";

export default function PosClientCard({
    clients = [],

    selectedClient,
    setSelectedClient,

    clientName,
    setClientName,

    clientPhone,
    setClientPhone,
}) {
    function handleSelect(id) {
        const client = clients.find((c) => c.id == id);

        if (!client) return;

        setSelectedClient(client.id);

        setClientName(client.name);

        setClientPhone(client.phone);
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
            <h3
                className="
                    flex
                    items-center
                    gap-2

                    text-xl
                    font-bold

                    text-gray-800
                    dark:text-white

                    mb-5
                "
            >
                <User size={22} />
                Client
            </h3>

            <div className="space-y-4">

                {/* Client existant */}

                <select
                    value={selectedClient ?? ""}
                    onChange={(e) => handleSelect(e.target.value)}
                    className="
                        w-full
                        border
                        border-gray-300
                        dark:border-gray-700
                        bg-white
                        dark:bg-gray-800
                        dark:text-white
                        rounded-2xl
                        p-3
                    "
                >
                    <option value="">
                        Client existant
                    </option>

                    {clients.map((client) => (
                        <option
                            key={client.id}
                            value={client.id}
                        >
                            {client.name} ({client.phone})
                        </option>
                    ))}
                </select>

                {/* Nom */}

                <input
                    type="text"
                    placeholder="Nom du client"
                    value={clientName}
                    onChange={(e) => {
                        setSelectedClient(null);

                        setClientName(e.target.value);
                    }}
                    className="
                        w-full
                        border
                        border-gray-300
                        dark:border-gray-700
                        bg-white
                        dark:bg-gray-800
                        dark:text-white
                        rounded-2xl
                        p-3
                    "
                />

                {/* Téléphone */}

                <input
                    type="text"
                    placeholder="Téléphone"
                    value={clientPhone}
                    onChange={(e) => {
                        setSelectedClient(null);

                        setClientPhone(e.target.value);
                    }}
                    className="
                        w-full
                        border
                        border-gray-300
                        dark:border-gray-700
                        bg-white
                        dark:bg-gray-800
                        dark:text-white
                        rounded-2xl
                        p-3
                    "
                />
            </div>
        </div>
    );
}