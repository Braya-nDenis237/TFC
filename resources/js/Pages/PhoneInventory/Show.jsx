import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Link } from "@inertiajs/react";
import PageHeader from "@/Components/PageHeader";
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
    LockKeyholeIcon
    
} from "lucide-react";

export default function Show({
    variant,
    stock,
    sold,
    reserved,
    purchaseAverage,
    saleAverage,
    profit,
    phones,
}) {
    function statusBadge(status) {
        const styles = {
            in_stock:
                "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",

            sold: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",

            reserved:
                "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
        };

        return (
            <span
                className={`
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-semibold
                    transition-colors
                    ${styles[status] || "bg-gray-100"}
                `}
            >
                {status}
            </span>
        );
    }

    return (
        <AuthenticatedLayout>
            <div className="p-3"></div>
            <PageHeader
                title={`${variant.product.brand} ${variant.model} ${variant.storage}GB`}
                backUrl="/phone-inventory"
                breadcrumbs={[
                    {
                        label: "Inventaire",
                        href: "/phone-inventory",
                    },
                    {
                        label: "Détails",
                    },
                ]}
            />
            {/* <h1
                className="text-3xl font-bold mb-6 text-gray-800
                                dark:text-white"
            >
                {variant.product.brand} {variant.model} {variant.storage}GB
            </h1> */}
            <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div
                    className=" bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm text-gray-800
                                dark:text-white"
                >
                    <p><BadgeCheck /> En stock</p>
                    <h2 className="text-3xl font-bold">{stock}</h2>
                </div>

                <div className=" bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm">
                    <p
                        className="text-gray-800
                                dark:text-white"
                    >
                        <BadgeDollarSign /> Vendus
                    </p>
                    <h2 className="text-3xl font-bold text-green-600">
                        {sold}
                    </h2>
                </div>

                <div className=" bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm">
                    <p
                        className="text-gray-800
                                dark:text-white"
                    >
                        <LockKeyholeIcon /> Réservés
                    </p>
                    <h2 className="text-3xl font-bold text-yellow-500">
                        {reserved}
                    </h2>
                </div>
            </div>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div
                    className=" bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm text-gray-800
                                dark:text-white"
                >
                    <p>Prix achat moyen</p>

                    <h2 className="font-bold">
                        {purchaseAverage.toLocaleString()} FCFA
                    </h2>
                </div>

                <div
                    className=" bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm text-gray-800
                                dark:text-white"
                >
                    <p>Prix vente moyen</p>

                    <h2 className="font-bold">
                        {saleAverage.toLocaleString()} FCFA
                    </h2>
                </div>

                <div className="bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm">
                    <p
                        className="text-gray-800
                                dark:text-white"
                    >
                        Marge totale
                    </p>

                    <h2 className="font-bold text-green-600">
                        {profit.toLocaleString()} FCFA
                    </h2>
                </div>
            </div>
            <div className=" rounded-3xl p-6">
                <h2
                    className="text-xl font-bold mb-4 text-gray-800
                                dark:text-white"
                >
                    <Smartphone /> Téléphones
                </h2>

                <div className="space-y-2 ">
                    {phones.map((phone) => (
                        <div
                            key={phone.id}
                            className="
                    flex
                    justify-between
      bg-white dark:bg-gray-900 rounded-3xl p-5 shadow-sm
                    py-2
                "
                        >
                            <span className="text-blue-500 font-bold">
                                <Link href={`/phones/${phone.id}`}>
                                    {phone.imei}
                                </Link>
                            </span>
                            <span>{statusBadge(phone.status)}</span>
                        </div>
                    ))}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
