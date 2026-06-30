import ProgressBar from "@/Components/UI/ProgressBar";

import {
    Wallet,
    TrendingUp,
    TrendingDown,
} from "lucide-react";

export default function DemarchageStats({
    demarchage,
}) {
    const expected = Number(
        demarchage.expected_amount
    );

    const received = Number(
        demarchage.received_amount
    );

    const remaining =
        expected - received;

    return (
        <div className="mt-8">

            <h3
                className="
                    text-lg
                    font-bold
                    mb-5
                "
            >
                Situation financière
            </h3>

            <div
                className="
                    grid
                    md:grid-cols-3
                    gap-4
                "
            >

                <div
                    className="
                        rounded-2xl
                        border
                        p-4
                        dark:border-gray-700
                    "
                >
                    <div className="flex gap-2 items-center mb-2">

                        <Wallet
                            size={18}
                            className="text-blue-600"
                        />

                        <span className="text-sm text-gray-500">
                            Attendu
                        </span>

                    </div>

                    <p className="text-xl font-bold">

                        {expected.toLocaleString()} FCFA

                    </p>

                </div>

                <div
                    className="
                        rounded-2xl
                        border
                        p-4
                        dark:border-gray-700
                    "
                >
                    <div className="flex gap-2 items-center mb-2">

                        <TrendingUp
                            size={18}
                            className="text-green-600"
                        />

                        <span className="text-sm text-gray-500">
                            Reçu
                        </span>

                    </div>

                    <p
                        className="
                            text-xl
                            font-bold
                            text-green-600
                        "
                    >
                        {received.toLocaleString()} FCFA
                    </p>

                </div>

                <div
                    className="
                        rounded-2xl
                        border
                        p-4
                        dark:border-gray-700
                    "
                >
                    <div className="flex gap-2 items-center mb-2">

                        <TrendingDown
                            size={18}
                            className="text-red-500"
                        />

                        <span className="text-sm text-gray-500">
                            Reste
                        </span>

                    </div>

                    <p
                        className="
                            text-xl
                            font-bold
                            text-red-500
                        "
                    >
                        {remaining.toLocaleString()} FCFA
                    </p>

                </div>

            </div>

            <ProgressBar
                current={received}
                total={expected}
            />

        </div>
    );
}