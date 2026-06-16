import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import {
    Users,
    UserStar,
    Package,
    Package2,
    PackagePlus,
    Smartphone,
    Boxes,
    ShoppingCart,
    Wrench,
    Store,
    BarChart3,
    FileBarChart2Icon,
    ClipboardList,
    Shield,
    Settings,
    ChevronDown,
    Truck,
    Layers3,
    BoxesIcon,
    GitBranch,
    Camera,
    ScanLine,
    History,
    Award,
    Trophy,
    TriangleAlert,
    Bookmark,
    Building2,
    BadgeCheck,
    HardDrive,
    BadgeCentIcon,
    BadgeCent,
    Clock3,
    BadgeDollarSign,
    LockKeyholeIcon,
    PackageOpenIcon,
    Plus,
    Minus,
    Activity,
    Clock4,
    SquareArrowUpRightIcon,
    User,
    Headphones,
    RotateCcw,
    Banknote,
    TrophyIcon,
    Medal,
} from "lucide-react";

export default function Leaderboard({
    leaders = [],
}) {

    /*
    |--------------------------------------------------------------------------
    |  PROGRESSION COLOR
    |--------------------------------------------------------------------------
    */

    function progressColor(progress) {

        if (progress >= 100) {

            return {
                text: "text-green-600 dark:text-green-400",
                bar: "bg-green-500",
                badge: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
            };

        }

        if (progress >= 70) {

            return {
                text: "text-yellow-600 dark:text-yellow-400",
                bar: "bg-yellow-500",
                badge: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
            };

        }

        return {
            text: "text-red-600 dark:text-red-400",
            bar: "bg-red-500",
            badge: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
        };

    }

    /*
    |--------------------------------------------------------------------------
    |  TOP SELLER
    |--------------------------------------------------------------------------
    */

    const topSeller = leaders[0];

    /*
    |--------------------------------------------------------------------------
    |  TOTAL CA
    |--------------------------------------------------------------------------
    */

    const totalRevenue = leaders.reduce(
        (sum, l) =>
            sum + l.total,

        0,
    );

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
                            <TrophyIcon />  Leaderboard Vendeurs
                        </h1>

                        <p
                            className="
                                text-gray-500
                                dark:text-gray-400
                                mt-1
                            "
                        >
                            Classement des performances commerciales
                        </p>

                    </div>

                    {/* TOP SELLER */}
                    {topSeller && (

                        <div
                            className="
                                bg-gradient-to-r
                                from-yellow-400
                                to-orange-500
                                text-white
                                rounded-3xl
                                px-6
                                py-5
                                shadow-lg
                                min-w-[280px]
                            "
                        >

                            <p className="text-sm opacity-90">
                                <Medal /> Meilleur vendeur
                            </p>

                            <h2
                                className="
                                    text-2xl
                                    font-bold
                                    mt-2
                                "
                            >
                                {topSeller.user.name}
                            </h2>

                            <p className="mt-2 opacity-90">
                                {topSeller.total}
                                {" "}
                                FCFA
                            </p>

                        </div>

                    )}

                </div>

                {/* STATS */}
                <div
                    className="
                        grid
                        grid-cols-1
                        md:grid-cols-3
                        gap-4
                    "
                >

                    {/* TOTAL SELLERS */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-5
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
                            Nombre vendeurs
                        </p>

                        <h3
                            className="
                                text-3xl
                                font-bold
                                text-gray-800
                                dark:text-white
                                mt-2
                            "
                        >
                            {leaders.length}
                        </h3>

                    </div>

                    {/* TOTAL CA */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-5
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
                            Chiffre d’affaires
                        </p>

                        <h3
                            className="
                                text-3xl
                                font-bold
                                text-green-600
                                dark:text-green-400
                                mt-2
                            "
                        >
                            {totalRevenue}
                            {" "}
                            FCFA
                        </h3>

                    </div>

                    {/* TARGET */}
                    <div
                        className="
                            bg-white
                            dark:bg-gray-900
                            border
                            border-gray-200
                            dark:border-gray-800
                            rounded-3xl
                            p-5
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
                            Objectifs atteints
                        </p>

                        <h3
                            className="
                                text-3xl
                                font-bold
                                text-blue-600
                                dark:text-blue-400
                                mt-2
                            "
                        >
                            {
                                leaders.filter(
                                    (l) =>
                                        l.progress >= 100,
                                ).length
                            }
                        </h3>

                    </div>

                </div>

                {/* TABLE */}
                <div
                    className="
                        bg-white
                        dark:bg-gray-900
                        border
                        border-gray-200
                        dark:border-gray-800
                        rounded-3xl
                        shadow-sm
                        overflow-hidden
                    "
                >

                    <div className="overflow-x-auto">

                        <table className="w-full">

                            {/* HEADER */}
                            <thead
                                className="
                                    bg-gray-100
                                    dark:bg-gray-800
                                "
                            >

                                <tr
                                    className="
                                        text-left
                                        text-gray-700
                                        dark:text-gray-300
                                    "
                                >

                                    <th className="p-5">
                                        Rang
                                    </th>

                                    <th className="p-5">
                                        Vendeur
                                    </th>

                                    <th className="p-5">
                                        Ventes
                                    </th>

                                    <th className="p-5">
                                        CA
                                    </th>

                                    <th className="p-5">
                                        Objectif
                                    </th>

                                    <th className="p-5">
                                        Progression
                                    </th>

                                </tr>

                            </thead>

                            {/* BODY */}
                            <tbody>

                                {leaders.map((l, index) => {

                                    const colors =
                                        progressColor(
                                            l.progress,
                                        );

                                    return (

                                        <tr
                                            key={index}
                                            className="
                                                border-t
                                                border-gray-100
                                                dark:border-gray-800
                                                hover:bg-gray-50
                                                dark:hover:bg-gray-800/40
                                                transition-all
                                                duration-300
                                            "
                                        >

                                            {/* RANK */}
                                            <td className="p-5">

                                                <div
                                                    className="
                                                        font-bold
                                                        text-lg
                                                    "
                                                >

                                                    {index === 0 &&
                                                        "🥇"}

                                                    {index === 1 &&
                                                        "🥈"}

                                                    {index === 2 &&
                                                        "🥉"}

                                                    {index > 2 &&
                                                        (
                                                            <span
                                                                className="
                                                                    text-gray-700
                                                                    dark:text-gray-300
                                                                "
                                                            >
                                                                #
                                                                {index + 1}
                                                            </span>
                                                        )}

                                                </div>

                                            </td>

                                            {/* SELLER */}
                                            <td className="p-5">

                                                <div>

                                                    <p
                                                        className="
                                                            font-semibold
                                                            text-gray-800
                                                            dark:text-white
                                                        "
                                                    >
                                                        {
                                                            l.user
                                                                .name
                                                        }
                                                    </p>

                                                </div>

                                            </td>

                                            {/* SALES */}
                                            <td
                                                className="
                                                    p-5
                                                    text-gray-700
                                                    dark:text-gray-300
                                                    font-medium
                                                "
                                            >
                                                {l.count}
                                            </td>

                                            {/* REVENUE */}
                                            <td
                                                className="
                                                    p-5
                                                    font-bold
                                                    text-green-600
                                                    dark:text-green-400
                                                "
                                            >
                                                {l.total}
                                                {" "}
                                                FCFA
                                            </td>

                                            {/* TARGET */}
                                            <td
                                                className="
                                                    p-5
                                                    text-gray-700
                                                    dark:text-gray-300
                                                "
                                            >
                                                {l.target}
                                                {" "}
                                                FCFA
                                            </td>

                                            {/* PROGRESS */}
                                            <td className="p-5">

                                                <div className="space-y-2">

                                                    <div
                                                        className="
                                                            flex
                                                            justify-between
                                                            items-center
                                                        "
                                                    >

                                                        <span
                                                            className={`
                                                                px-3
                                                                py-1
                                                                rounded-full
                                                                text-xs
                                                                font-bold
                                                                ${colors.badge}
                                                            `}
                                                        >
                                                            {l.progress}
                                                            %
                                                        </span>

                                                    </div>

                                                    <div
                                                        className="
                                                            w-full
                                                            h-3
                                                            bg-gray-200
                                                            dark:bg-gray-700
                                                            rounded-full
                                                            overflow-hidden
                                                        "
                                                    >

                                                        <div
                                                            className={`
                                                                h-3
                                                                rounded-full
                                                                transition-all
                                                                duration-700
                                                                ${colors.bar}
                                                            `}
                                                            style={{
                                                                width: `${Math.min(
                                                                    l.progress,
                                                                    100,
                                                                )}%`,
                                                            }}
                                                        ></div>

                                                    </div>

                                                </div>

                                            </td>

                                        </tr>

                                    );

                                })}

                            </tbody>

                        </table>

                    </div>

                    {/* EMPTY */}
                    {leaders.length === 0 && (

                        <div
                            className="
                                p-12
                                text-center
                                text-gray-500
                                dark:text-gray-400
                            "
                        >

                            <div className="text-6xl mb-4">
                                📉
                            </div>

                            <h3 className="text-xl font-bold">
                                Aucun vendeur
                            </h3>

                            <p className="text-sm mt-2">
                                Les statistiques apparaîtront ici.
                            </p>

                        </div>

                    )}

                </div>

            </div>

        </AuthenticatedLayout>
    );
}