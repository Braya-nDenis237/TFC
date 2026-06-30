export default function SearchSkeleton() {
    return (
        <div className="p-4 space-y-3">
            {[1, 2, 3, 4, 5].map((item) => (
                <div
                    key={item}
                    className="
                        flex
                        items-center
                        gap-4

                        rounded-2xl

                        p-3

                        animate-pulse
                    "
                >
                    <div
                        className="
                            h-12
                            w-12

                            rounded-xl

                            bg-gray-200
                            dark:bg-gray-700
                        "
                    />

                    <div className="flex-1 space-y-2">
                        <div
                            className="
                                h-4
                                w-2/3

                                rounded

                                bg-gray-200
                                dark:bg-gray-700
                            "
                        />

                        <div
                            className="
                                h-3
                                w-1/2

                                rounded

                                bg-gray-200
                                dark:bg-gray-700
                            "
                        />
                    </div>

                    <div
                        className="
                            h-6
                            w-16

                            rounded-full

                            bg-gray-200
                            dark:bg-gray-700
                        "
                    />
                </div>
            ))}
        </div>
    );
}
