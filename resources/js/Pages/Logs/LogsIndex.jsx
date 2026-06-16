// import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
// export default function Logs({ logs }) {
//     return (
//         <AuthenticatedLayout>
//             <div className="p-6">
//                 <h2 className="text-xl font-bold mb-4">Logs activité</h2>

//             {logs.map((log) => (
//                 <div key={log.id} className="border p-2 mb-2">
//                     <p>
//                         <b>{log.action}</b>
//                     </p>
//                     <p>{log.description}</p>
//                     <p>{log.created_at}</p>
//                 </div>
//             ))}
//             </div>
//         </AuthenticatedLayout>
//     );
// }
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { useMemo, useState } from "react";

export default function Logs({ logs = [] }) {
    /*
    |--------------------------------------------------------------------------
    | STATES
    |--------------------------------------------------------------------------
    */

    const [search, setSearch] = useState("");

    /*
    |--------------------------------------------------------------------------
    | FILTER LOGS
    |--------------------------------------------------------------------------
    */

    const filteredLogs = useMemo(() => {
        return logs.filter(
            (log) =>
                log.action?.toLowerCase().includes(search.toLowerCase()) ||
                log.description?.toLowerCase().includes(search.toLowerCase()),
        );
    }, [logs, search]);

    /*
    |--------------------------------------------------------------------------
    | ACTION BADGES
    |--------------------------------------------------------------------------
    */

    function actionBadge(action) {
        const styles = {
            create: `
                bg-green-100
                text-green-700
                dark:bg-green-900/30
                dark:text-green-400
            `,

            update: `
                bg-blue-100
                text-blue-700
                dark:bg-blue-900/30
                dark:text-blue-400
            `,

            delete: `
                bg-red-100
                text-red-700
                dark:bg-red-900/30
                dark:text-red-400
            `,

            login: `
                bg-purple-100
                text-purple-700
                dark:bg-purple-900/30
                dark:text-purple-400
            `,

            sale: `
                bg-yellow-100
                text-yellow-700
                dark:bg-yellow-900/30
                dark:text-yellow-400
            `,
        };

        const icons = {
            create: "➕",

            update: "✏️",

            delete: "🗑",

            login: "🔐",

            sale: "💰",
        };

        return (
            <span
                className={`
                    inline-flex
                    items-center
                    gap-2
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-semibold
                    ${
                        styles[action] ||
                        `
                        bg-gray-100
                        text-gray-700
                        dark:bg-gray-800
                        dark:text-gray-300
                    `
                    }
                `}
            >
                {icons[action]} {action}
            </span>
        );
    }

    /*
    |--------------------------------------------------------------------------
    | STATS
    |--------------------------------------------------------------------------
    */

    const totalLogs = logs.length;

    const todayLogs = logs.filter((log) => {
        const today = new Date().toDateString();

        return new Date(log.created_at).toDateString() === today;
    }).length;

    return (
        <AuthenticatedLayout>
            <div
                className="
                    transition-colors
                    duration-300
                    p-6
                    space-y-6
                "
            >
                {/* HEADER */}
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
                        <h1
                            className="
                                text-3xl
                                font-bold
                                text-gray-800
                                dark:text-white
                            "
                        >
                            📜 Logs activité
                        </h1>

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-1
                            "
                        >
                            Historique des actions du système
                        </p>
                    </div>

                    <div
                        className="
                            bg-gradient-to-r
                            from-blue-600
                            to-indigo-700
                            text-white
                            rounded-3xl
                            px-6
                            py-5
                            shadow-lg
                        "
                    >
                        <p className="opacity-90">📊 Activité totale</p>

                        <h2
                            className="
                                text-3xl
                                font-bold
                                mt-2
                            "
                        >
                            {totalLogs}
                        </h2>
                    </div>
                </div>

                {/* KPI */}
                <div
                    className="
                        grid
                        grid-cols-1
                        md:grid-cols-3
                        gap-5
                    "
                >
                    {/* TOTAL */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-6
                            shadow-sm
                        "
                    >
                        <p
                            className="
                                text-sm
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            📜 Total logs
                        </p>

                        <h2
                            className="
                                text-3xl
                                font-bold
                                text-blue-600
                                dark:text-blue-400
                                mt-3
                            "
                        >
                            {totalLogs}
                        </h2>
                    </div>

                    {/* TODAY */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-6
                            shadow-sm
                        "
                    >
                        <p
                            className="
                                text-sm
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            📅 Aujourd’hui
                        </p>

                        <h2
                            className="
                                text-3xl
                                font-bold
                                text-green-600
                                dark:text-green-400
                                mt-3
                            "
                        >
                            {todayLogs}
                        </h2>
                    </div>

                    {/* FILTERED */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-6
                            shadow-sm
                        "
                    >
                        <p
                            className="
                                text-sm
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            🔍 Résultats
                        </p>

                        <h2
                            className="
                                text-3xl
                                font-bold
                                text-purple-600
                                dark:text-purple-400
                                mt-3
                            "
                        >
                            {filteredLogs.length}
                        </h2>
                    </div>
                </div>

                {/* SEARCH */}
                <div
                    className="
                        bg-white
                        dark:bg-gray-900
                        border
                        border-gray-200
                        dark:border-gray-800
                        rounded-3xl
                        p-4
                        shadow-sm
                    "
                >
                    <div className="relative">
                        <span
                            className="
                                absolute
                                left-4
                                top-3.5
                                text-gray-400
                            "
                        >
                            🔍
                        </span>

                        <input
                            type="text"
                            placeholder="Rechercher action ou description..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="
                                w-full
                                pl-11
                                pr-4
                                py-3
                                rounded-2xl
                                border
                                border-gray-300
                                dark:border-gray-700
                                bg-white
                                dark:bg-gray-800
                                dark:text-white
                                outline-none
                                focus:ring-2
                                focus:ring-blue-500
                                transition-all
                            "
                        />
                    </div>
                </div>

                {/* LOGS */}
                <div
                    className="
                        space-y-4
                    "
                >
                    {filteredLogs.map((log) => (
                        <div
                            key={log.id}
                            className="
                                    bg-white
                                    dark:bg-gray-900
                                    border
                                    border-gray-200
                                    dark:border-gray-800
                                    rounded-3xl
                                    p-6
                                    shadow-sm
                                    hover:shadow-lg
                                    transition-all
                                    duration-300
                                    hover:-translate-y-1
                                "
                        >
                            <div
                                className="
                                        flex
                                        flex-col
                                        md:flex-row
                                        justify-between
                                        md:items-start
                                        gap-4
                                    "
                            >
                                {/* LEFT */}
                                <div
                                    className="
                                            flex
                                            gap-4
                                        "
                                >
                                    {/* ICON */}
                                    <div
                                        className="
                                                h-14
                                                w-14
                                                rounded-2xl
                                                bg-blue-100
                                                dark:bg-blue-900/30
                                                flex
                                                items-center
                                                justify-center
                                                text-2xl
                                            "
                                    >
                                        📜
                                    </div>

                                    {/* CONTENT */}
                                    <div>
                                        <div
                                            className="
                                                    flex
                                                    items-center
                                                    gap-3
                                                    flex-wrap
                                                "
                                        >
                                            <h2
                                                className="
                                                        text-lg
                                                        font-bold
                                                        text-gray-800
                                                        dark:text-white
                                                    "
                                            >
                                                {log.action}
                                            </h2>

                                            {actionBadge(log.action)}
                                        </div>

                                        <p
                                            className="
                                                    text-gray-600
                                                    dark:text-gray-400
                                                    mt-3
                                                    leading-relaxed
                                                "
                                        >
                                            {log.description}
                                        </p>
                                    </div>
                                </div>

                                {/* DATE */}
                                <div
                                    className="
                                            text-sm
                                            text-gray-500
                                            dark:text-gray-400
                                            bg-gray-100
                                            dark:bg-gray-800
                                            px-4
                                            py-2
                                            rounded-2xl
                                            whitespace-nowrap
                                        "
                                >
                                    🕒{" "}
                                    {new Date(log.created_at).toLocaleString()}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* EMPTY */}
                {filteredLogs.length === 0 && (
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-16
                            text-center
                            shadow-sm
                        "
                    >
                        <div className="text-7xl mb-5">📜</div>

                        <h2
                            className="
                                text-2xl
                                font-bold
                                text-gray-800
                                dark:text-white
                            "
                        >
                            Aucun log trouvé
                        </h2>

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-3
                            "
                        >
                            Aucun résultat correspond à votre recherche.
                        </p>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
