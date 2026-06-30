// import {
//     Users,
//     Package,
//     Package2,
//     PackagePlus,
//     Smartphone,
//     ShoppingCart,
//     Wrench,
//     Store,
//     BarChart3,
//     ClipboardList,
//     Layers3,
//     BoxesIcon,
//     PackageOpenIcon,
//     Activity,
//     Receipt,
//     UserStar,
// } from "lucide-react";

// export default function getSidebarGroups({
//     isAdmin,
//     isCaissiere,
//     isVendeur,
//     isMagasinier,
//     isTechnicien,
// }) {
//     return [
//         {
//             title: "Gestion Produits",
//             icon: <BoxesIcon size={22} />,
//             modules: [
//                 (isAdmin || isMagasinier) && {
//                     name: "Catégories",
//                     link: "/categories",
//                     activePatterns: [{ path: "/categories" }],
//                     icon: <Package size={20} />,
//                 },

//                 (isAdmin || isMagasinier) && {
//                     name: "Arrivages",
//                     link: "/arrivals",
//                     activePatterns: [{ path: "/arrivals" }],
//                     icon: <PackagePlus size={20} />,
//                 },

//                 {
//                     name: "Produits",
//                     link: "/products",
//                     activePatterns: [{ path: "/products" }],
//                     icon: <Package2 size={20} />,
//                 },

//                 {
//                     name: "Produits Variants",
//                     link: "/variants",
//                     activePatterns: [{ path: "/variants" }],
//                     icon: <Layers3 size={20} />,
//                 },

//                 {
//                     name: "Téléphones",
//                     link: "/phones",
//                     activePatterns: [{ path: "/phones" }],
//                     icon: <Smartphone size={20} />,
//                 },

//                 (isAdmin || isMagasinier) && {
//                     name: "Inventaire Téléphones",
//                     link: "/phone-inventory",
//                     activePatterns: [{ path: "/phone-inventory" }],
//                     icon: <ClipboardList size={20} />,
//                 },

//                 {
//                     name: "Historique Téléphones",
//                     link: "/phone-movements",
//                     activePatterns: [{ path: "/phone-movements" }],
//                     icon: <Activity size={20} />,
//                 },

//                 (isAdmin || isMagasinier) && {
//                     name: "Stock",
//                     link: "/stock",
//                     activePatterns: [{ path: "/stock" }],
//                     icon: <PackageOpenIcon size={20} />,
//                 },
//             ].filter(Boolean),
//         },

//         {
//             title: "Ventes & Caisse",
//             icon: <Receipt size={22} />,
//             modules: [
//                 (isAdmin || isCaissiere || isVendeur) && {
//                     name: "POS",
//                     link: "/pos",
//                     activePatterns: [{ path: "/pos" }],
//                     icon: <ShoppingCart size={20} />,
//                 },

//                 (isAdmin || isCaissiere || isVendeur) && {
//                     name: "Démarchages",
//                     link: "/demarchages",
//                     activePatterns: [{ path: "/demarchages" }],
//                     icon: <UserStar size={20} />,
//                 },

//                 isAdmin && {
//                     name: "Vendeurs",
//                     link: "/leaderboard",
//                     activePatterns: [{ path: "/leaderboard" }],
//                     icon: <ClipboardList size={20} />,
//                 },

//                 (isAdmin || isCaissiere) && {
//                     name: "Ventes",
//                     link: "/invoices",
//                     activePatterns: [{ path: "/invoices" }],
//                     icon: <ClipboardList size={20} />,
//                 },
//             ].filter(Boolean),
//         },

//         {
//             title: "Réparations",
//             icon: <Wrench size={22} />,
//             modules: [
//                 (isAdmin || isTechnicien) && {
//                     name: "Réparations",
//                     link: "/repairs",
//                     activePatterns: [{ path: "/repairs" }],
//                     icon: <Wrench size={20} />,
//                 },
//             ].filter(Boolean),
//         },

//         {
//             title: "Administration",
//             icon: <Store size={22} />,
//             modules: [
//                 isAdmin && {
//                     name: "Utilisateurs",
//                     link: "/users",
//                     activePatterns: [{ path: "/users" }],
//                     icon: <Users size={20} />,
//                 },

//                 isAdmin && {
//                     name: "Boutiques",
//                     link: "/shops",
//                     activePatterns: [{ path: "/shops" }],
//                     icon: <Store size={20} />,
//                 },

//                 isAdmin && {
//                     name: "Rapports",
//                     link: "/reports",
//                     activePatterns: [{ path: "/reports" }],
//                     icon: <BarChart3 size={20} />,
//                 },

//                 isAdmin && {
//                     name: "Statistiques",
//                     link: "/stats",
//                     activePatterns: [{ path: "/stats" }],
//                     icon: <BarChart3 size={20} />,
//                 },

//                 isAdmin && {
//                     name: "Logs",
//                     link: "/logs",
//                     activePatterns: [{ path: "/logs" }],
//                     icon: <ClipboardList size={20} />,
//                 },
//             ].filter(Boolean),
//         },
//     ].filter((group) => group.modules.length > 0);
// }

import {
    Users,
    Package,
    Package2,
    PackagePlus,
    Smartphone,
    ShoppingCart,
    Wrench,
    Store,
    BarChart3,
    ClipboardList,
    Layers3,
    BoxesIcon,
    PackageOpenIcon,
    Activity,
    Receipt,
    UserStar,
} from "lucide-react";

export default function getSidebarGroups({
    isAdmin,
    isCaissiere,
    isVendeur,
    isMagasinier,
    isTechnicien,
}) {
    return [
        {
            id: "products",
            title: "Gestion Produits",
            icon: BoxesIcon,

            modules: [
                (isAdmin || isMagasinier) && {
                    id: "categories",
                    name: "Catégories",
                    permission: "categories.view",
                    link: "/categories",
                    activePatterns: ["/categories"],
                    icon: Package,
                },

                (isAdmin || isMagasinier) && {
                    id: "arrivals",
                    name: "Arrivages",
                    permission: "arrivals.view",
                    link: "/arrivals",
                    activePatterns: ["/arrivals"],
                    icon: PackagePlus,
                },

                {
                    id: "products_list",
                    name: "Produits",
                    permission: "products.view",
                    link: "/products",
                    activePatterns: ["/products"],
                    icon: Package2,
                },

                {
                    id: "variants",
                    name: "Produits Variants",
                    permission: "variants.view",
                    link: "/variants",
                    activePatterns: ["/variants"],
                    icon: Layers3,
                },

                {
                    id: "phones",
                    name: "Téléphones",
                    permission: "phones.view",
                    link: "/phones",
                    activePatterns: ["/phones"],
                    icon: Smartphone,
                },

                (isAdmin || isMagasinier) && {
                    id: "phone_inventory",
                    name: "Inventaire Téléphones",
                    permission: "phone_inventory.view",
                    link: "/phone-inventory",
                    activePatterns: ["/phone-inventory"],
                    icon: ClipboardList,
                },

                // {
                //     id: "phone_movements",
                //     name: "Historique Téléphones",
                //     permission: "phone_movements.view",
                //     link: "/phone-movements",
                //     activePatterns: ["/phone-movements"],
                //     icon: Activity,
                // },

                (isAdmin || isMagasinier) && {
                    id: "stock",
                    name: "Stock",
                    permission: "stock.view",
                    link: "/stock",
                    activePatterns: ["/stock"],
                    icon: PackageOpenIcon,
                },
            ].filter(Boolean),
        },

        {
            id: "sales",
            title: "Ventes & Caisse",
            icon: Receipt,

            modules: [
                (isAdmin || isCaissiere || isVendeur) && {
                    id: "pos",
                    name: "POS",
                    permission: "sales.create",
                    link: "/pos",
                    activePatterns: ["/pos"],
                    icon: ShoppingCart,
                },

                (isAdmin || isCaissiere || isVendeur) && {
                    id: "prospecting",
                    name: "Démarchages",
                    permission: "prospects.view",
                    link: "/demarchages",
                    activePatterns: ["/demarchages"],
                    icon: UserStar,
                },

                isAdmin && {
                    id: "leaderboard",
                    name: "Vendeurs",
                    permission: "leaderboard.view",
                    link: "/leaderboard",
                    activePatterns: ["/leaderboard"],
                    icon: ClipboardList,
                },

                (isAdmin || isCaissiere) && {
                    id: "sales_list",
                    name: "Ventes",
                    permission: "sales.view",
                    link: "/invoices",
                    activePatterns: ["/invoices"],
                    icon: ClipboardList,
                },
            ].filter(Boolean),
        },

        {
            id: "repairs",
            title: "Réparations",
            icon: Wrench,

            modules: [
                (isAdmin || isTechnicien) && {
                    id: "repairs_list",
                    name: "Réparations",
                    permission: "repairs.view",
                    link: "/repairs",
                    activePatterns: ["/repairs"],
                    icon: Wrench,
                },
            ].filter(Boolean),
        },

        {
            id: "administration",
            title: "Administration",
            icon: Store,

            modules: [
                isAdmin && {
                    id: "users",
                    name: "Utilisateurs",
                    permission: "users.view",
                    link: "/users",
                    activePatterns: ["/users"],
                    icon: Users,
                },

                isAdmin && {
                    id: "shops",
                    name: "Boutiques",
                    permission: "shops.view",
                    link: "/shops",
                    activePatterns: ["/shops"],
                    icon: Store,
                },

                isAdmin && {
                    id: "reports",
                    name: "Rapports",
                    permission: "reports.view",
                    link: "/reports",
                    activePatterns: ["/reports"],
                    icon: BarChart3,
                },

                isAdmin && {
                    id: "stats",
                    name: "Statistiques",
                    permission: "stats.view",
                    link: "/stats",
                    activePatterns: ["/stats"],
                    icon: BarChart3,
                },

                isAdmin && {
                    id: "logs",
                    name: "Logs",
                    permission: "logs.view",
                    link: "/logs",
                    activePatterns: ["/logs"],
                    icon: ClipboardList,
                },
            ].filter(Boolean),
        },
    ].filter((group) => group.modules.length > 0);
}