import { HardDrive } from "lucide-react";

export default function StorageView({ storages = [] }) {
    return (
        <div
            className="
                bg-white
                dark:bg-gray-900

                rounded-3xl

                p-6

                shadow-sm
            "
        >
            {storages.length === 0 ? (
                <div
                    className="
                        py-16

                        text-center

                        text-gray-500
                        dark:text-gray-400
                    "
                >
                    Aucune capacité trouvée.
                </div>
            ) : (
                <div
                    className="
                        flex
                        flex-wrap
                        gap-5
                    "
                >
                    {storages.map((storage, index) => (
                        <div
                            key={index}
                            className="
                                min-w-[160px]

                                rounded-2xl

                                border
                                border-gray-200
                                dark:border-gray-800

                                p-5

                                transition-all

                                hover:shadow-lg
                                hover:-translate-y-1
                            "
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className="
                                        h-12
                                        w-12

                                        rounded-xl

                                        bg-purple-100
                                        dark:bg-purple-900/30

                                        flex
                                        items-center
                                        justify-center
                                    "
                                >
                                    <HardDrive
                                        size={22}
                                        className="text-purple-600"
                                    />
                                </div>

                                <div>
                                    <p
                                        className="
                                            text-sm

                                            text-gray-500
                                            dark:text-gray-400
                                        "
                                    >
                                        Capacité
                                    </p>

                                    <h3
                                        className="
                                            text-xl
                                            font-bold

                                            text-gray-900
                                            dark:text-white
                                        "
                                    >
                                        {storage.storage} Go
                                    </h3>
                                </div>
                            </div>

                            <div className="mt-5">
                                <span
                                    className="
                                        inline-flex
                                        items-center

                                        rounded-full

                                        bg-purple-100
                                        dark:bg-purple-900/30

                                        px-4
                                        py-2

                                        text-lg
                                        font-bold

                                        text-purple-700
                                        dark:text-purple-400
                                    "
                                >
                                    {storage.quantity} téléphone(s)
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
